const HttpError = require('standard-http-error');
const BaseUseCase = require('../../../BaseUseCase');
const { Collection } = require('../../../../models');
const Role = require('../../../../common/enumerations/Role');
const SystemCollections = require('../../../../common/enumerations/SystemCollections');
const {
  mapData,
  mapResponseData,
} = require('../../../../core/collectionUtils');
const { decodeHashIDToSequenceID } = require('../../../../core/hashidUtils');

module.exports = class UpdateCollectionUseCase extends BaseUseCase {
  constructor(request, response, collection) {
    super(request, response);
    this.collection = collection;
    this.logger = this.logger.getContext('', {
      file: 'UpdateCollectionUseCase.js',
    });
  }

  validate(decodedCollectionID) {
    if (SystemCollections.getList().includes(decodedCollectionID)) {
      throw new HttpError(
        400,
        this.request.t('SYSTEM_COLLECTION_CANNOT_UPDATE')
      );
    }
  }

  async execute() {
    const { body, headers } = this.request;
    const mappedData = mapData(body);
    const { collectionID } = this.request.params;
    const loggedInUser = this.request.user;
    let collectionData;
    let msgCode;
    let mappedDataObject = {};
    await this.authorize(
      [Role.Superadmin, Role.Supervisor],
      loggedInUser,
      headers
    );
    const decodeCollectionID = decodeHashIDToSequenceID(collectionID);
    const [decodedCollectionID] = decodeCollectionID;
    this.validate(decodedCollectionID);
    try {
      const isUpdate = await this.collection.update(mappedData, {
        where: { id: +decodedCollectionID },
      });
      if (isUpdate && isUpdate[0] === 1) {
        msgCode = 'COLLECTION_UPDATED';
        collectionData = await this.collection.findByPk(+decodedCollectionID);
        mappedDataObject = mapResponseData(collectionData);
      } else {
        msgCode = 'RECORD_NOT_FOUND';
      }
      this.logger.info(
        `Update Collection :: ${JSON.stringify(collectionData)}`
      );

      return { data: mappedDataObject, msgCode };
    } catch (error) {
      this.logger.error('Error occurred in UpdateCollectionUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new UpdateCollectionUseCase(request, response, Collection);
    return useCase;
  }
};
