/* eslint-disable camelcase */
const HttpError = require('standard-http-error');
const BaseUseCase = require('../../../BaseUseCase');
const Role = require('../../../../common/enumerations/Role');
const AppType = require('../../../../common/enumerations/AppType');
const Platform = require('../../../../common/enumerations/PlatformType');
const NotificationTypeEnum = require('../../../../common/enumerations/NotificationTypeEnum');
const { mapCreateFriend } = require('../../../../core/friendUtils');
const { Friends, User } = require('../../../../models');
const { envData } = require('../../../../config/config');

const { INTERNAL_CALL_USERNAME, INTERNAL_CALL_PASSWORD } = envData;
const {
  callNotificationService,
} = require('../../../../core/serviceCallUtils');

const headersObj = {
  username: INTERNAL_CALL_USERNAME,
  password: INTERNAL_CALL_PASSWORD,
  apptype: AppType.MicroService,
  platform: Platform.Other,
};
module.exports = class CreateFriendsUseCase extends BaseUseCase {
  constructor(request, response, friends, user) {
    super(request, response);
    this.friends = friends;
    this.user = user;
    this.logger = this.logger.getContext('', {
      file: 'CreateFriendsUseCase.js',
    });
  }

  validate(requesterID, requesteeID) {
    if (requesterID === requesteeID) {
      throw new HttpError(
        400,
        this.request.t('REQUESTER_AND_REQUESTEE_SHOULD_BE_DIFFERENT')
      );
    }
  }

  async findOrCreateFriend(requesterID, requesteeID, mappedData) {
    try {
      const data = {};
      const [createFriendsData, isNewEntry] = await this.friends.findOrCreate({
        where: { requester_id: requesterID, requestee_id: requesteeID },
        defaults: mappedData,
        raw: true,
      });
      let msgCode = 'FRIEND_REQUEST_ALREADY_EXIST';
      if (isNewEntry) {
        msgCode = 'FRIEND_REQUEST_SENT';
        this.sendFriendRequestNotification(requesterID, requesteeID);
      }
      this.logger.info(
        `Create Friends :: ${JSON.stringify(createFriendsData)}`
      );
      return { data, msgCode };
    } catch (error) {
      this.logger.error('Error occurred in findOrCreateFriend::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async findUser(requesterID, requesteeID) {
    const checkUser = await this.user.findAll({
      where: { cognito_uid: [requesterID, requesteeID] },
      raw: true,
    });
    return checkUser;
  }

  sendFriendRequestNotification(requesterID, requesteeID) {
    const headers = headersObj;
    const requestBody = {
      notificationType: NotificationTypeEnum.FriendRequestReceived,
      fromUserId: requesterID,
      toUserId: requesteeID,
    };
    const requestParams = {
      endPoint: '/v1/notifications',
      headers,
      methodName: 'POST',
      requestBody,
    };

    // if we want to keep this call async, we have to handle the response and error asynchornously
    callNotificationService(requestParams)
      .then((response) => {
        this.logger.info(
          `Successfully created 'Friend requset SENT' notification asynchronously.`
        );
        this.logger.info(
          `For requesterId : ${requesterID} and requesteeId : ${requesteeID}, Response :: ${JSON.stringify(
            response
          )}`
        );
      })
      .catch((error) => {
        this.logger.error(
          `Failed to create 'Friend requset SENT' notification asynchornously.`
        );
        this.logger.error(
          `For requesterId : ${requesterID} and requesteeId : ${requesteeID}`
        );
        this.logger.error(error.stack);
      });
  }

  async execute() {
    const loggedInUser = this.request.user;
    const userID = loggedInUser.sub;
    await this.authorize(
      [Role.Alumni, Role.Superadmin, Role.Supervisor],
      loggedInUser
    );
    const { body } = this.request;
    const mappedData = mapCreateFriend(body);
    const requesterID = userID;
    const requesteeID = mappedData.requestee_id;
    this.validate(requesterID, requesteeID);
    const data = {};

    try {
      const checkUserExist = await this.findUser(requesterID, requesteeID);
      const msgCode = 'REQUESTER_OR_REQUESTEE_NOT_EXIST';
      if (checkUserExist.length == 2) {
        const result = await this.findOrCreateFriend(
          requesterID,
          requesteeID,
          mappedData
        );
        return { data: result.data, msgCode: result.msgCode };
      }
      return { data, msgCode };
    } catch (error) {
      this.logger.error('Error occurred in CreateFriendsUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new CreateFriendsUseCase(request, response, Friends, User);
    return useCase;
  }
};
