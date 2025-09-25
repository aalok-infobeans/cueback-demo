const { Op } = require('sequelize');
const BaseUseCase = require('../../../BaseUseCase');
const { Collection } = require('../../../../models');
const Role = require('../../../../common/enumerations/Role');
const {
  mapGetCollectionResponseData,
} = require('../../../../core/collectionUtils');
const { decodeHashIDToSequenceID } = require('../../../../core/hashidUtils');

module.exports = class GetCollectionUseCase extends BaseUseCase {
  constructor(request, response, collection) {
    super(request, response);
    this.collection = collection;
    this.logger = this.logger.getContext('', {
      file: 'GetCollectionUseCase.js',
    });
  }

  async findAll(reqArguments) {
    const { predicate, orderCollectionBy } = reqArguments;
    try {
      let msgCode;
      let mappedDataObject;
      const collectionData = await this.collection.findAll({
        ...predicate,
        attributes: { exclude: [] },
        order: [[`${orderCollectionBy}`, 'DESC']],
      });
      if (collectionData && collectionData.length) {
        msgCode = 'DATA_SUCCESS';
        mappedDataObject = mapGetCollectionResponseData(collectionData);
      } else {
        msgCode = 'RECORD_NOT_FOUND';
      }
      this.logger.info(`Get Collection :: ${JSON.stringify(collectionData)}`);

      return { mappedDataObject, msgCode };
    } catch (error) {
      this.logger.error('Error occurred in findAll GetCollectionUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async execute() {
    const { orderBy = 'id', searchTerm } = this.request.query;
    const { collectionID } = this.request.params;
    const loggedInUser = this.request.user;
    const { headers } = this.request;
    const decodeCollectionID = decodeHashIDToSequenceID(collectionID);
    const [decodedCollectionID] = decodeCollectionID;
    await this.authorize(
      [Role.Superadmin, Role.Supervisor],
      loggedInUser,
      headers
    );
    const userID = loggedInUser.sub;
    const predicate = {
      where: {
        [Op.or]: [{ user_id: userID }, { is_default: true }],
        is_deleted: false,
      },
    };
    if (searchTerm) {
      predicate.where.name = { [Op.like]: `%${searchTerm}%` };
    }
    let orderCollectionBy = orderBy;
    if (orderBy === 'recent') {
      orderCollectionBy = 'created_at';
    }
    if (orderBy === 'title') {
      orderCollectionBy = 'name';
    }
    if (orderBy === 'recent') {
      orderCollectionBy = 'updated_at';
    }
    if (decodedCollectionID) {
      predicate.where.id = decodedCollectionID;
    }

    try {
      const result = await this.findAll({
        predicate,
        orderCollectionBy,
        decodedCollectionID,
      });
      return { data: result.mappedDataObject, msgCode: result.msgCode };
    } catch (error) {
      this.logger.error('Error occurred in GetCollectionUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new GetCollectionUseCase(request, response, Collection);
    return useCase;
  }
};
