const HttpError = require('standard-http-error');
const BaseUseCase = require('../../BaseUseCase');
const { decodeHashIDToSequenceID } = require('../../../core/hashidUtils');
const SystemCollections = require('../../../common/enumerations/SystemCollections');
const TypesenseCollection = require('../../../common/enumerations/TypesenseCollection');

const db = require('../../../models');
const { Collection, MemoryIntoCollection } = require('../../../models');
const {
  createIndex,
  mapCollectionData,
} = require('../../../core/typesenseUtils');
const { mapResponseData } = require('../../../core/collectionUtils');
const { envData } = require('../../../config/config');

const { ENABLE_GLOBAL_SEARCH = 0 } = envData;

module.exports = class RecoverSoftDeletedCollection extends BaseUseCase {
  constructor(request, response, collection, memoryIntoCollection) {
    super(request, response);
    this.collection = collection;
    this.memoryIntoCollection = memoryIntoCollection;
    this.logger = this.logger.getContext('', {
      file: 'RecoverSoftDeletedCollection.js',
    });
  }

  validate(decodedCollectionID) {
    if (!+decodedCollectionID) {
      throw new HttpError(400, this.request.t('COLLECTION_ID_REQUIRED'));
    }
    if (SystemCollections.getList().includes(decodedCollectionID)) {
      throw new HttpError(
        400,
        this.request.t('CANNOT_UPDATE_SYSTEM_COLLECTION')
      );
    }
  }

  async isDeletedCollection(decodedCollectionID, userID) {
    try {
      const userCollectionData = await this.collection.findOne({
        where: {
          id: +decodedCollectionID,
          user_id: userID,
          is_deleted: true,
        },
        raw: true,
      });

      if (!userCollectionData) {
        throw new HttpError(400, this.request.t('RECORD_NOT_FOUND'));
      }
    } catch (error) {
      this.logger.error('Error occurred in isDeletedCollection ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async recoverMemoryIntoCollection(t, collectionID) {
    try {
      const recoverMemoryIntoCollection =
        await this.memoryIntoCollection.update(
          { is_deleted: false },
          {
            where: { collection_id: +collectionID },
            transaction: t,
          }
        );
      return recoverMemoryIntoCollection;
    } catch (error) {
      this.logger.error(
        'Error occurred in recoverMemoryIntoCollection of RecoverSoftDeletedCollection'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  async recoverCollection(t, collectionID, userID) {
    try {
      const recoverCollection = await this.collection.update(
        { is_deleted: false },
        {
          where: { id: +collectionID, user_id: userID },
          transaction: t,
        }
      );
      return recoverCollection;
    } catch (error) {
      this.logger.error(
        'Error occurred in recoverCollection of RecoverSoftDeletedCollection'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  async findCollection(t, collectionID, userID) {
    try {
      const isCollection = await this.collection.findOne({
        where: { id: +collectionID, user_id: userID, is_deleted: true },
        transaction: t,
        raw: true,
      });
      return isCollection;
    } catch (error) {
      this.logger.error(
        'Error occurred in findCollection of RecoverSoftDeletedCollection'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  async execute() {
    const { collectionID } = this.request.params;
    const loggedInUser = this.request.user;
    const userID = loggedInUser.sub;
    const decodeCollectionID = decodeHashIDToSequenceID(collectionID);
    const [decodedCollectionID] = decodeCollectionID;
    this.validate(decodedCollectionID);
    await this.isDeletedCollection(decodedCollectionID, userID);
    try {
      const result = await db.sequelize.transaction(async (t) => {
        const collectionData = await this.findCollection(
          t,
          +decodedCollectionID,
          userID
        );
        await this.recoverMemoryIntoCollection(t, +decodedCollectionID);
        await this.recoverCollection(t, +decodedCollectionID, userID);
        return { msgCode: 'COLLECTION_RECOVERED', collectionData };
      });

      if (result.msgCode == 'COLLECTION_RECOVERED' && +ENABLE_GLOBAL_SEARCH) {
        // Index collection in typesense for search
        const collection = mapResponseData(result.collectionData);
        const documentData = await mapCollectionData([collection]);
        await createIndex({
          collectionName: TypesenseCollection.Collection,
          document: documentData[0],
        });
      }
      return { data: {}, msgCode: result.msgCode };
    } catch (error) {
      this.logger.error('Error occurred in RecoverSoftDeletedCollection ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new RecoverSoftDeletedCollection(
      request,
      response,
      Collection,
      MemoryIntoCollection
    );
    return useCase;
  }
};
