/* eslint-disable camelcase */
/* eslint-disable no-await-in-loop */
const HttpError = require('standard-http-error');
const { Op } = require('sequelize');
const BaseUseCase = require('../../BaseUseCase');
const { Collection, CollectionShare } = require('../../../models');
const Role = require('../../../common/enumerations/Role');
const Visibility = require('../../../common/enumerations/CollectionVisibility');
const CollectionType = require('../../../common/enumerations/CollectionType');
const {
  mapCollectionTypeDataResponse,
} = require('../../../core/collectionUtils');

module.exports = class GetUserSharedCollectionList extends BaseUseCase {
  constructor(request, response, collection, collectionShare) {
    super(request, response);
    this.collection = collection;
    this.collectionShare = collectionShare;
    this.logger = this.logger.getContext('', {
      file: 'GetUserSharedCollectionList.js',
    });
  }

  validate(collectionType) {
    if (!CollectionType.getList().includes(collectionType)) {
      throw new HttpError(400, this.request.t('INVALID_COLLECTION_TYPE'));
    }
  }

  async findCollection(predicate) {
    const result = await this.collection.findAndCountAll({
      ...predicate,
      attributes: [
        'id',
        'name',
        'is_default',
        'is_system',
        'is_celebration_of_life',
        'visibility',
      ],
    });
    return result;
  }

  async execute() {
    const { collectionType } = this.request.query;
    const { headers } = this.request;
    const loggedInUser = this.request.user;
    const userID = loggedInUser.sub;
    if (collectionType) {
      this.validate(collectionType);
    }
    await this.authorize(
      [Role.Alumni, Role.Superadmin, Role.Supervisor],
      loggedInUser,
      headers
    );

    const predicate = {
      where: {
        visibility: Visibility.Shared,
        is_deleted: false,
        [Op.or]: [
          { '$Collection.user_id$': userID },
          { '$CollectionShares.user_id$': userID },
        ],
      },
      include: {
        model: CollectionShare,
        attributes: ['user_id'],
      },
    };

    try {
      const collectionResult = await this.findCollection(predicate);
      const mappedData = mapCollectionTypeDataResponse(collectionResult);
      let msgCode = 'NO_DATA_FOUND';
      if (collectionResult && collectionResult.count !== 0) {
        msgCode = 'DATA_SUCCESS';
      }
      return {
        data: mappedData,
        msgCode,
        count: collectionResult.count,
      };
    } catch (error) {
      this.logger.error('Error occurred in GetUserSharedCollectionList ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new GetUserSharedCollectionList(
      request,
      response,
      Collection,
      CollectionShare
    );
    return useCase;
  }
};
