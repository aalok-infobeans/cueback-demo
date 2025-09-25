/* eslint-disable camelcase */
/* eslint-disable no-await-in-loop */
const axios = require('axios');
const contextLogger = require('../../core/logger');
const CueType = require('../../common/enumerations/CueType');
const { envData } = require('../../config/config');

const { CACHE_PREFIX } = envData;
const redisKeyForCues = `${CACHE_PREFIX}-Cues`;
const { setDataIntoCache, deleteCachedData } = require('../../core/redisUtils');

const logger = contextLogger.getContext('', {
  file: 'cacheCuesCron.js',
});

const callExternalService = async (config) => {
  try {
    const response = await axios(config);
    logger.info(`Response from external service ${response}`);
    return response;
  } catch (error) {
    logger.error('Error occurred in callExternalService :: ');
    logger.error(error);
  }
};

const callToFetchCues = async (cueType) => {
  const config = {
    method: 'GET',
    url: `https://admin.cueback.com/api/${cueType}`,
  };
  const response = await callExternalService(config);
  const result = response.data;
  return result;
};

module.exports = class CacheCuesService {
  async execute() {
    try {
      const books = await callToFetchCues(CueType.Books);
      const movies = await callToFetchCues(CueType.Movies);
      const news = await callToFetchCues(CueType.News);
      const tvShows = await callToFetchCues(CueType.TvShows);
      const songs = await callToFetchCues(CueType.Songs);
      const cues = {
        movies: movies.nodes,
        books: books.nodes,
        tvShows: tvShows.nodes,
        news: news.nodes,
        songs: songs.nodes,
      };

      await deleteCachedData(`${redisKeyForCues}`);
      await setDataIntoCache(`${redisKeyForCues}`, cues);
      logger.info(`Cache created for key ${redisKeyForCues}`);
    } catch (error) {
      logger.error(' Error occurred in the cacheCuesCron ::');
      logger.error(error.stack);
      throw error;
    }
  }

  static create() {
    const service = new CacheCuesService();
    return service;
  }
};
