/* eslint-disable camelcase */
const HttpError = require('standard-http-error');
const BaseUseCase = require('../../../BaseUseCase');
const { FriendCircle } = require('../../../../models');
const generalUtils = require('../../../../core/generalUtils');
const Role = require('../../../../common/enumerations/Role');
const { envData } = require('../../../../config/config');
const AppType = require('../../../../common/enumerations/AppType');

const { PAGE_SIZE_LIMIT } = envData;

module.exports = class GetFriendCircleUseCase extends BaseUseCase {
  constructor(request, response, friendCircle) {
    super(request, response);
    this.friendCircle = friendCircle;
    this.logger = this.logger.getContext('', {
      file: 'GetFriendCircleUseCase.js',
    });
  }

  validate(pageSize) {
    if (pageSize) {
      if (+pageSize > PAGE_SIZE_LIMIT) {
        throw new HttpError(400, this.request.t('LIMIT_PAGESIZE'));
      }
    }
  }

  async execute() {
    let usersData;
    let userID;
    const { pageIndex, pageSize } = this.request.query;
    const { headers } = this.request;
    this.validate(pageSize);
    if (headers.apptype != AppType.MicroService) {
      const loggedInUser = this.request.user;
      userID = loggedInUser.sub;
      await this.authorize(
        [Role.Alumni, Role.Superadmin, Role.Supervisor],
        loggedInUser
      );
    } else {
      // For the internal service call, userid should pass in the request headers
      userID = headers.userid;
    }
    try {
      const { limit, offset } = generalUtils.getPagination(pageIndex, pageSize);
      let msgCode;
      const predicate = { where: { creator: userID } };
      const getFriendCircleData = await this.findFriendCircle(
        predicate,
        limit,
        offset
      );
      usersData = generalUtils.getPagingData(
        getFriendCircleData,
        pageIndex,
        limit
      );
      const mappedDataObject = usersData.dataItems;
      this.logger.info(
        `Get Friend Circle :: ${JSON.stringify(mappedDataObject)}`
      );
      if (mappedDataObject && mappedDataObject.length) {
        msgCode = 'DATA_SUCCESS';
      } else {
        msgCode = 'NO_DATA_FOUND';
      }
      return {
        data: mappedDataObject,
        page: usersData.page,
        msgCode,
      };
    } catch (error) {
      this.logger.error('Error occurred in GetFriendCircleUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async findFriendCircle(predicate, limit, offset) {
    try {
      const response = await this.friendCircle.findAndCountAll({
        limit,
        offset,
        distinct: true,
        ...predicate,
      });
      return response;
    } catch (error) {
      this.logger.error('Error occurred in findFriendCircle ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new GetFriendCircleUseCase(request, response, FriendCircle);
    return useCase;
  }
};
