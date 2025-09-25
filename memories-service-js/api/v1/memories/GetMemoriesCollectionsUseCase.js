/* eslint-disable camelcase */
const HttpError = require('standard-http-error');
const BaseUseCase = require('../../BaseUseCase');
const { Memory, Collection, MemoryIntoCollection } = require('../../../models');
const Role = require('../../../common/enumerations/Role');
const {
  mapCollectionMemoriesResData,
} = require('../../../core/collectionUtils');
const generalUtils = require('../../../core/generalUtils');

const { envData } = require('../../../config/config');

const { PAGE_SIZE_LIMIT } = envData;
const { decodeHashIDToSequenceID } = require('../../../core/hashidUtils');

module.exports = class GetMemoriesCollectionsUseCase extends BaseUseCase {
  constructor(request, response, memoryIntoCollection) {
    super(request, response);
    this.memoryIntoCollection = memoryIntoCollection;
    this.logger = this.logger.getContext('', {
      file: 'GetMemoriesCollectionsUseCase.js',
    });
  }

  validate() {
    const { pageSize } = this.request.query;
    if (pageSize) {
      if (+pageSize > PAGE_SIZE_LIMIT) {
        throw new HttpError(400, this.request.t('LIMIT_PAGESIZE'));
      }
    }
  }

  async execute() {
    let collectionMemories;
    const { pageIndex, pageSize } = this.request.query;
    const { memoryID } = this.request.params;
    const loggedInUser = this.request.user;
    const { headers } = this.request;
    const decodedMemoryID = decodeHashIDToSequenceID(memoryID);
    this.validate();
    let mappedDataObject = {};
    let msgCode;
    await this.authorize(
      [Role.Alumni, Role.Superadmin, Role.Supervisor],
      loggedInUser,
      headers
    );
    const predicate = {
      where: {
        memory_id: decodedMemoryID,
        is_deleted: false,
      },
    };

    const include = [
      {
        model: Memory,
        attributes: [
          'id',
          'subject',
          'date',
          'location',
          'latitude',
          'longitude',
          'status',
          'created_at',
          'updated_at',
          'published_at',
          'owner_id',
        ],
      },
      {
        model: Collection,
        attributes: ['name'],
      },
    ];
    try {
      const { limit, offset } = generalUtils.getPagination(pageIndex, pageSize);

      const response = await this.memoryIntoCollection.findAndCountAll({
        limit,
        offset,
        ...predicate,
        include,
        distinct: true,
        attributes: { exclude: ['id', 'created_at', 'updated_at'] },
        order: [['id', 'DESC']],
      });
      collectionMemories = generalUtils.getPagingData(
        response,
        pageIndex,
        limit
      );
      mappedDataObject = mapCollectionMemoriesResData(
        collectionMemories.dataItems
      );
      if (mappedDataObject && mappedDataObject.length) {
        msgCode = 'DATA_SUCCESS';
      } else {
        msgCode = 'RECORD_NOT_FOUND';
      }
      this.logger.info(`Get Collection :: ${JSON.stringify(mappedDataObject)}`);
      return {
        data: mappedDataObject,
        page: collectionMemories.page,
        msgCode,
      };
    } catch (error) {
      this.logger.error('Error occurred in GetMemoriesCollectionsUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new GetMemoriesCollectionsUseCase(
      request,
      response,
      MemoryIntoCollection
    );
    return useCase;
  }
};
