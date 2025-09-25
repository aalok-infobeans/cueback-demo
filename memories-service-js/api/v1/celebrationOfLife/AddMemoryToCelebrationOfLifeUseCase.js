const HttpError = require('http-errors');
const axios = require('axios');
const contextLogger = require('../../../core/logger');
const db = require('../../../models');
const { Memory, Collection, MemoryIntoCollection } = require('../../../models');
const { decodeHashIDToSequenceID } = require('../../../core/hashidUtils');
const { mapResponseData } = require('../../../core/memoryUtils');
const { envData } = require('../../../config/config');
const AppType = require('../../../common/enumerations/AppType');
const Platform = require('../../../common/enumerations/PlatformType');
const { callMediaService } = require('../../../core/serviceCallUtils');

const logger = contextLogger.getContext('', {
  file: 'AddMemoryToCelebrationOfLifeUseCase.js',
});
const { INTERNAL_CALL_USERNAME, INTERNAL_CALL_PASSWORD, RECAPTCHA_SECRET_KEY } =
  envData;
const headersObj = {
  username: INTERNAL_CALL_USERNAME,
  password: INTERNAL_CALL_PASSWORD,
  apptype: AppType.MicroService,
  platform: Platform.Other,
};

module.exports = class AddMemoryToCelebrationOfLifeUseCase {
  constructor(request, response, memoryIntoCollection, collection, memory) {
    this.request = request;
    this.response = response;
    this.memoryIntoCollection = memoryIntoCollection;
    this.collection = collection;
    this.memory = memory;
  }

  async validate(decodedCollectionID) {
    if (!+decodedCollectionID || typeof decodedCollectionID !== 'number') {
      throw new HttpError(400, this.request.t('COLLECTION_ID_REQUIRED'));
    }
  }

  buildMemoryData(authorID, title, content, occurred, publishedAt) {
    const mappedData = {
      subject: title,
      description: JSON.stringify(content),
      is_image: false,
      is_digital_archive: false,
      whocansee: 4,
      whoelsewasthere: 0,
      location: null,
      is_tag: false,
      is_collection: true,
      allow_comment: true,
      is_collaborator: false,
      prompt_type: null,
      prompt_id: null,
      date: occurred,
      owner_id: authorID,
      status: 1,
      published_at: publishedAt,
    };

    return mappedData;
  }

  async extractImageUrlsFromMemoryDescription(doc) {
    const images = [];

    function extractImagesFromContent(content) {
      content.forEach((item) => {
        if (item.type === 'image' && item.attrs && item.attrs.src) {
          images.push(item.attrs.src);
        }
        if (item.content) {
          extractImagesFromContent(item.content);
        }
      });
    }

    if (doc && doc.content) {
      extractImagesFromContent(doc.content);
    }

    return images;
  }

  async buildMediaDataAndCallMediaService(media, memoryID, memoryOwnerID) {
    const requestBody = {
      media: media.map((url) => {
        const key = url.split('/').pop();
        return {
          url,
          key,
        };
      }),
      memoryID,
      uploadedBy: memoryOwnerID,
    };
    try {
      headersObj.userid = memoryOwnerID;
      const headers = headersObj;
      await callMediaService({
        endPoint: '/v1/media/celebrationoflife/content',
        headers,
        methodName: 'POST',
        requestBody,
      });
    } catch (error) {
      this.logger.error('Error occurred in callMediaService ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async validateCaptcha(token) {
    try {
      const result = await axios({
        method: 'post',
        url: 'https://www.google.com/recaptcha/api/siteverify',
        params: {
          secret: RECAPTCHA_SECRET_KEY,
          response: token,
        },
      });
      const data = result.data || {};
      if (!data.success) {
        return false;
      }
    } catch (err) {
      return false;
    }
    return true;
  }

  async execute() {
    const { collectionID } = this.request.params;
    const { token } = this.request.body;

    const decodedCollectionIDArray = decodeHashIDToSequenceID(collectionID);
    const [decodedCollectionID] = decodedCollectionIDArray;

    try {
      const captchaResponse = await this.validateCaptcha(token);
      if (!captchaResponse) {
        throw new HttpError(400, 'Captcha validation failed.');
      }
      this.validate(decodedCollectionID);
      const collectionDbResult = await this.collection.findOne({
        where: {
          id: decodedCollectionID,
          is_deleted: false,
          is_system: false,
        },
        attributes: ['id', 'name', 'is_celebration_of_life', 'user_id'],
      });
      const collection = collectionDbResult.dataValues;
      if (!collection) {
        throw new HttpError(404, this.request.t('COLLECTION_NOT_FOUND'));
      }
      if (!collection.is_celebration_of_life) {
        throw new HttpError(404, this.request.t('COLLECTION_NOT_FOUND'));
      }

      // Step 1 - Gather everything from request body.
      const authorID = collection.user_id;
      const { title, content, occurred, published } = this.request.body;

      const mappedData = this.buildMemoryData(
        authorID,
        title,
        content,
        occurred,
        published
      );

      // Step 2 - create memory, memoryIntoCollection and media
      const result = await db.sequelize.transaction(async (t) => {
        const memoryData = await this.memory.create(mappedData, {
          transaction: t,
        });
        const memoryIntoCollectionData = await this.memoryIntoCollection.create(
          {
            memory_id: memoryData.id,
            collection_id: decodedCollectionID,
          },
          { transaction: t }
        );

        const imagesFromMemory =
          await this.extractImageUrlsFromMemoryDescription(content);

        const mediaResponse = await this.buildMediaDataAndCallMediaService(
          imagesFromMemory,
          memoryData.id,
          authorID
        );

        const memory = mapResponseData([memoryData]);
        return {
          memory,
          msgCode: 'MEMORY_CREATED',
          memoryDbID: memoryData.id,
          memoryIntoCollectionData,
          mediaResponse,
        };
      });

      // Step 3 - return response.
      this.response.send({
        data: result.memory,
        msgCode: this.request.t(result.msgCode),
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
    const useCase = new AddMemoryToCelebrationOfLifeUseCase(
      request,
      response,
      MemoryIntoCollection,
      Collection,
      Memory
    );
    return useCase;
  }
};
