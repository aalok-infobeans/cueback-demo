const HttpError = require('standard-http-error');
const BaseUseCase = require('../../../BaseUseCase');
const Role = require('../../../../common/enumerations/Role');
const AppType = require('../../../../common/enumerations/AppType');
const Platform = require('../../../../common/enumerations/PlatformType');
const { Collection, CollectionShare } = require('../../../../models');
const {
  mapAdminCollectionData,
  mapResponseData,
  mapSharedCollectionData,
} = require('../../../../core/collectionUtils');
const { callUserService } = require('../../../../core/serviceCallUtils');
const db = require('../../../../models');
const { envData } = require('../../../../config/config');

const { INTERNAL_CALL_USERNAME, INTERNAL_CALL_PASSWORD } = envData;
const headersObj = {
  username: INTERNAL_CALL_USERNAME,
  password: INTERNAL_CALL_PASSWORD,
  apptype: AppType.MicroService,
  platform: Platform.Other,
};
module.exports = class AddCollectionUseCase extends BaseUseCase {
  constructor(request, response, collection, collectionShare) {
    super(request, response);
    this.collection = collection;
    this.collectionShare = collectionShare;
    this.logger = this.logger.getContext('', {
      file: 'AddCollectionUseCase.js',
    });
  }

  validate(isShared, sharedUsers) {
    if (isShared === true && sharedUsers.length === 0) {
      throw new HttpError(400, this.request.t('PROVIDE_SHARED_USERS'));
    }
    if (isShared === false && sharedUsers.length) {
      throw new HttpError(400, this.request.t('IS_SHARED_MUST_BE_TRUE'));
    }
  }

  async createCollection(mappedData, t) {
    try {
      const mapDataResult = await this.collection.create(mappedData, {
        transaction: t,
      });
      return mapDataResult;
    } catch (error) {
      this.logger.error('Error occurred in mapping the data ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async addSharedCollections(sharedMappedData, t) {
    try {
      const result = await this.collectionShare.create(sharedMappedData, {
        transaction: t,
      });
      return result;
    } catch (error) {
      this.logger.error('Error occurred in addSharedCollections ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async getUserDetailsByEmail(headers, userEmails) {
    try {
      const result = await callUserService({
        endPoint: `/v1/users/authentication/user-detail-by-email/${userEmails}`,
        headers,
        methodName: 'GET',
      });
      return result;
    } catch (error) {
      this.logger.error('Error occurred in getUserDetailsByEmail ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async updateUserDetailsInDb(headers, userIDList) {
    try {
      const result = await callUserService({
        endPoint: `/v1/users/authentication/update_collection_details`,
        headers,
        methodName: 'PATCH',
        requestBody: { cognitoID: userIDList },
      });
      return result;
    } catch (error) {
      this.logger.error('Error occurred in getUserDetailsByEmail ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async execute() {
    const { body, headers } = this.request;
    const { isShared, sharedUsers } = body;
    const userEmails = sharedUsers.join(',');
    this.validate(isShared, sharedUsers);
    const mappedData = mapAdminCollectionData(body);
    const loggedInUser = this.request.user;
    await this.authorize(
      [Role.Superadmin, Role.Supervisor],
      loggedInUser,
      headers
    );
    const userID = loggedInUser.sub;
    mappedData.user_id = userID;
    try {
      const userIDList = [];
      let userRecord;
      headersObj.user_id = userID;
      if (isShared === true) {
        userRecord = await this.getUserDetailsByEmail(headersObj, userEmails);
        const emailIdArr = userRecord.data.map(function (user) {
          return user.primary_email;
        });
        const missingData = sharedUsers.filter(
          (data) => !emailIdArr.includes(data)
        );
        if (missingData && missingData.length) {
          return { data: missingData, msgCode: 'MISSING_SHARED_USER' };
        }
      }
      const result = await db.sequelize.transaction(async (t) => {
        const collectionData = await this.createCollection(mappedData, t);
        const { id } = collectionData;
        this.logger.info(
          `Collection created :: ${JSON.stringify(collectionData.id)}`
        );
        const collection = mapResponseData(collectionData);
        if (id && isShared === true && sharedUsers.length) {
          headersObj.user_id = userID;
          for (let i = 0; i < userRecord.data.length; i += 1) {
            const cognitoID = userRecord.data[i].cognito_uid;
            const sharedMappedData = mapSharedCollectionData(id, cognitoID);
            // eslint-disable-next-line no-await-in-loop
            await this.addSharedCollections(sharedMappedData, t);
            userIDList.push(cognitoID);
          }
          const userDetailsUpdated = await this.updateUserDetailsInDb(
            headersObj,
            userIDList
          );
          this.logger.info(
            `User service is shared collection updated :: ${JSON.stringify(
              userDetailsUpdated
            )}`
          );
        } else {
          return { data: collection, msgCode: 'COLLECTION_ADDED' };
        }
        return { data: collection, msgCode: 'COLLECTION_ADDED' };
      });
      return { data: result.data, msgCode: result.msgCode };
    } catch (error) {
      this.logger.error('Error occurred in AddCollectionUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new AddCollectionUseCase(
      request,
      response,
      Collection,
      CollectionShare
    );
    return useCase;
  }
};
