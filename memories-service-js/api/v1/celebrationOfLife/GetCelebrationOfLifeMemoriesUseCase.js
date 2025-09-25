/* eslint-disable no-param-reassign */
/* eslint-disable no-await-in-loop */
const HttpError = require('standard-http-error');
const contextLogger = require('../../../core/logger');
const {
  Memory,
  Collection,
  MemoryIntoCollection,
  MemoryShare,
  MemoryCollaborator,
  MemoryWhoElseWasThere,
  MemoryTag,
} = require('../../../models');
const { decodeHashIDToSequenceID } = require('../../../core/hashidUtils');

const logger = contextLogger.getContext('', {
  file: 'GetCelebrationOfLifeMemoriesUseCase.js',
});
const { buildMemoryData } = require('../../../core/memoryResource');
const { mapResponseData } = require('../../../core/memoryUtils');
const { envData } = require('../../../config/config');
const generalUtils = require('../../../core/generalUtils');

const { PAGE_SIZE_LIMIT } = envData;
module.exports = class GetCelebrationOfLifeMemoriesUseCase {
  constructor(request, response, memoryIntoCollection, collection, memory) {
    this.request = request;
    this.response = response;
    this.memoryIntoCollection = memoryIntoCollection;
    this.collection = collection;
    this.memory = memory;
  }

  // takes in json
  async getImageUrlsFromMemoryContent(doc) {
    const imagesUrls = [];

    function extractImagesFromContent(content) {
      content.forEach((item) => {
        if (item.type === 'image' && item.attrs && item.attrs.src) {
          imagesUrls.push(item.attrs.src);
        }
        if (item.content) {
          extractImagesFromContent(item.content);
        }
      });
    }

    if (doc && doc.content) {
      extractImagesFromContent(doc.content);
    }
    return imagesUrls;
  }

  async addPreviewImageToMemories(memory) {
    for (let i = 0; i < memory.length; i += 1) {
      const { content } = memory[i].body;
      const imagesUrls = await this.getImageUrlsFromMemoryContent(content);
      [memory[i].previewImage] = imagesUrls;
      memory[i].imageCount = imagesUrls.length;
    }
    return memory;
  }

  validate(decodedCollectionID) {
    const { pageSize } = this.request.query;
    if (pageSize) {
      if (+pageSize > PAGE_SIZE_LIMIT) {
        throw new HttpError(400, this.request.t('LIMIT_PAGESIZE'));
      }
    }
    if (!+decodedCollectionID || typeof decodedCollectionID !== 'number') {
      throw new HttpError(400, this.request.t('COLLECTION_ID_REQUIRED'));
    }
  }

  async execute() {
    const { collectionID } = this.request.params;
    const decodedCollectionIDArray = decodeHashIDToSequenceID(collectionID);
    const [decodedCollectionID] = decodedCollectionIDArray;
    const { pageIndex, pageSize } = this.request.query;

    try {
      this.validate(decodedCollectionID);
      const dbResult = await this.collection.findOne({
        where: {
          id: decodedCollectionID,
          is_deleted: false,
          is_system: false,
        },
        attributes: [
          'id',
          'name',
          'is_deleted',
          'is_celebration_of_life',
          'user_id',
        ],
      });

      if (!dbResult) {
        throw new HttpError(404, 'Collection not found');
      }
      const collection = dbResult.dataValues;
      if (!collection) {
        throw new HttpError(404, 'Collection not found');
      }
      if (!collection.is_celebration_of_life) {
        throw new HttpError(
          400,
          'Collection is not the type Celebration Of Life'
        );
      }

      const userID = collection.user_id;

      const { limit, offset } = generalUtils.getPagination(pageIndex, pageSize);

      const include = [
        {
          model: MemoryShare,
          attributes: ['user_id'],
        },
        {
          model: MemoryWhoElseWasThere,
          attributes: ['user_id'],
        },
        {
          model: MemoryCollaborator,
          attributes: ['user_id'],
        },
        {
          model: MemoryIntoCollection,
          attributes: ['collection_id', 'memory_id'],
          include: Collection,
          where: {
            is_deleted: false,
            collection_id: decodedCollectionID,
          },
          required: true,
        },
        {
          model: MemoryTag,
          attributes: ['tag'],
        },
      ];

      const response = await this.memory.findAndCountAll({
        limit,
        offset,
        include,
        distinct: true,
        attributes: { exclude: [] },
        order: [[`created_at`, `DESC`]],
      });

      const memories = generalUtils.getPagingData(response, pageIndex, limit);

      await buildMemoryData(memories.dataItems, userID);
      const memoryList = mapResponseData(memories.dataItems);
      await this.addPreviewImageToMemories(memoryList);
      this.response.send({
        data: memoryList,
        page: memories.page,
        msgCode: this.request.t('DATA_SUCCESS'),
      });
    } catch (error) {
      logger.error(error.stack);
      const message = error.message || error.statusMessage;
      const code =
        error.code || error.statusCode ? error.code || error.statusCode : 400;
      const data = { code, message };
      this.response.status(code >= 100 && code < 600 ? code : 500).json(data);
    }
  }

  static create(request, response) {
    const useCase = new GetCelebrationOfLifeMemoriesUseCase(
      request,
      response,
      MemoryIntoCollection,
      Collection,
      Memory
    );
    return useCase;
  }
};
