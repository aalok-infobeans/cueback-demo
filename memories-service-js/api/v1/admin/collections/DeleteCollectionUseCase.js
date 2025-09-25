const HttpError = require('standard-http-error');
const BaseUseCase = require('../../../BaseUseCase');
const { Collection, MemoryIntoCollection } = require('../../../../models');
const Role = require('../../../../common/enumerations/Role');
const SystemCollections = require('../../../../common/enumerations/SystemCollections');
const db = require('../../../../models');
const { decodeHashIDToSequenceID } = require('../../../../core/hashidUtils');

module.exports = class DeleteCollectionUseCase extends BaseUseCase {
  constructor(request, response, collection, memoryIntoCollection) {
    super(request, response);
    this.collection = collection;
    this.memoryIntoCollection = memoryIntoCollection;
    this.logger = this.logger.getContext('', {
      file: 'DeleteCollectionUseCase.js',
    });
  }

  validate(decodedCollectionID) {
    if (!+decodedCollectionID) {
      throw new HttpError(400, this.request.t('COLLECTION_ID_REQUIRED'));
    }
    if (SystemCollections.getList().includes(decodedCollectionID)) {
      throw new HttpError(
        400,
        this.request.t('SYSTEM_COLLECTION_CANNOT_DELETE')
      );
    }
  }

  async execute() {
    let msgCode;
    const loggedInUser = this.request.user;
    const { collectionID } = this.request.params;
    const { headers } = this.request;
    await this.authorize(
      [Role.Superadmin, Role.Supervisor],
      loggedInUser,
      headers
    );
    const decodeCollectionID = decodeHashIDToSequenceID(collectionID);
    const [decodedCollectionID] = decodeCollectionID;
    this.validate(decodedCollectionID);
    try {
      const result = await db.sequelize.transaction(async (t) => {
        const isCollection = await this.findCollection(t, +decodedCollectionID);
        const isUpdateCollection = await this.updateCollection(
          t,
          +decodedCollectionID
        );
        const isUpdateMemoryIntoCollection =
          await this.updateMemoryIntoCollection(t, +decodedCollectionID);
        msgCode = this.updateMessageCode(
          isUpdateCollection,
          isUpdateMemoryIntoCollection,
          isCollection
        );
        return { msgCode };
      });
      return { data: {}, msgCode: result.msgCode };
    } catch (error) {
      this.logger.error('Error occurred in DeleteCollectionUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  // eslint-disable-next-line consistent-return
  async findCollection(t, collectionID) {
    try {
      const isCollection = await this.collection.findOne({
        where: { id: +collectionID },
        transaction: t,
      });
      return isCollection;
    } catch (error) {
      this.logger.error(
        'Error occurred in findCollection of DeleteCollectionUseCase::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  async updateCollection(t, collectionID) {
    try {
      const isUpdateCollection = await this.collection.update(
        { is_deleted: true },
        {
          where: { id: +collectionID },
          transaction: t,
        }
      );
      return isUpdateCollection;
    } catch (error) {
      this.logger.error(
        'Error occurred in updateCollection of DeleteCollectionUseCase::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  async updateMemoryIntoCollection(t, collectionID) {
    try {
      const isUpdateMemoryIntoCollection =
        await this.memoryIntoCollection.update(
          { is_deleted: true },
          {
            where: { collection_id: +collectionID },
            transaction: t,
          }
        );
      return isUpdateMemoryIntoCollection;
    } catch (error) {
      this.logger.error(
        'Error occurred in updateMemoryIntoCollection of DeleteCollectionUseCase::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  updateMessageCode(
    isUpdateCollection,
    isUpdateMemoryIntoCollection,
    isCollection
  ) {
    let msgCode;
    if (!isCollection || (isCollection && isCollection.is_deleted === true)) {
      msgCode = 'RECORD_NOT_FOUND';
    } else if (isUpdateCollection && isUpdateMemoryIntoCollection) {
      msgCode = 'COLLECTION_DELETED';
    } else {
      msgCode = 'RECORD_NOT_FOUND';
    }
    this.logger.info(
      `Delete collection data :: ${JSON.stringify(
        isUpdateCollection,
        isUpdateMemoryIntoCollection
      )}`
    );
    return msgCode;
  }

  static create(request, response) {
    const useCase = new DeleteCollectionUseCase(
      request,
      response,
      Collection,
      MemoryIntoCollection
    );
    return useCase;
  }
};
