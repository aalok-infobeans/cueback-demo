/* eslint-disable camelcase */
const HttpError = require('standard-http-error');
const { Op } = require('sequelize');
const BaseUseCase = require('../../../BaseUseCase');
const Role = require('../../../../common/enumerations/Role');
const FriendRequest = require('../../../../common/enumerations/FriendRequest');
const AppType = require('../../../../common/enumerations/AppType');
const Platform = require('../../../../common/enumerations/PlatformType');
const NotificationTypeEnum = require('../../../../common/enumerations/NotificationTypeEnum');
const NotificationFlagEnum = require('../../../../common/enumerations/NotificationFlagEnum');
const { Friends } = require('../../../../models');
const { mapData } = require('../../../../core/friendUtils');
const { envData } = require('../../../../config/config');

const { INTERNAL_CALL_USERNAME, INTERNAL_CALL_PASSWORD } = envData;
const {
  callNotificationService,
  callMemoryService,
} = require('../../../../core/serviceCallUtils');

const headersObj = {
  username: INTERNAL_CALL_USERNAME,
  password: INTERNAL_CALL_PASSWORD,
  apptype: AppType.MicroService,
  platform: Platform.Other,
};

module.exports = class ApproveDeclineFriendRequest extends BaseUseCase {
  constructor(request, response, friends) {
    super(request, response);
    this.friends = friends;
    this.logger = this.logger.getContext('', {
      file: 'ApproveDeclineFriendRequest.js',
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

  unShareMemory(unFriendUserID, userID) {
    try {
      const headers = headersObj;
      const patchRequestBody = {
        unFriendUserID,
      };
      headers.userid = userID;
      const patchRequestParams = {
        endPoint: `/v1/memories/unshare/${userID}`,
        headers,
        methodName: 'PATCH',
        requestBody: patchRequestBody,
      };
      callMemoryService(patchRequestParams)
        .then((response) => {
          this.logger.info(
            `Successfully patched memory unshare asynchronously, Response :: ${JSON.stringify(
              response
            )}`
          );
        })
        .catch((error) => {
          this.logger.error(`Failed to patch memory unshare asynchronously`);
          this.logger.error(error.stack);
        });
    } catch (error) {
      this.logger.error('Error occurred in unShareMemory::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  approveFriendRequestNotification(requesterID, requesteeID, notificationID) {
    // we are using requesteeID for fromUserId and requesterID for toUserId
    try {
      const headers = headersObj;
      const postRequestBody = {
        notificationType: NotificationTypeEnum.FriendRequestAccepted,
        fromUserId: requesteeID,
        toUserId: requesterID,
      };
      const postRequestParams = {
        endPoint: '/v1/notifications',
        headers,
        methodName: 'POST',
        requestBody: postRequestBody,
      };

      const patchRequestBody = {
        notificationType: NotificationTypeEnum.FriendRequestReceivedAndApproved,
        notificationFlagId: NotificationFlagEnum.Read,
      };
      headers.userid = requesteeID;
      const patchRequestParams = {
        endPoint: `/v1/notifications/${notificationID}`,
        headers,
        methodName: 'PATCH',
        requestBody: patchRequestBody,
      };

      // handle asynchronous post call.
      callNotificationService(postRequestParams)
        .then((response) => {
          this.logger.info(
            `Successfully created 'Friend requset APPROVED' notification asynchronously. Response :: ${JSON.stringify(
              response
            )}`
          );
        })
        .catch((error) => {
          this.logger.error(
            `Failed to create 'Friend requset APPROVED' notification asynchornously.`
          );
          this.logger.error(error.stack);
        });

      // handle asynchrounous patch call.
      callNotificationService(patchRequestParams)
        .then((response) => {
          this.logger.info(
            `Successfully patched 'FriendRequestRecieved' notification to 'FriendRequestReceivedAndAccepted asynchronously, Response :: ${JSON.stringify(
              response
            )}`
          );
        })
        .catch((error) => {
          this.logger.error(
            `Failed to patch 'FriendRequestRecieved' notification to 'FriendRequestReceivedAndAccepted asynchronously`
          );
          this.logger.error(error.stack);
        });
    } catch (error) {
      this.logger.error('Error occurred in approveFriendRequestNotification::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  declineFriendRequestNotification(requesteeID, notificationID) {
    try {
      const headers = headersObj;
      const patchRequestBody = {
        notificationType: NotificationTypeEnum.FriendRequestReceivedAndDeclined,
        notificationFlagId: NotificationFlagEnum.Read,
      };
      headers.userid = requesteeID;
      const patchRequestParams = {
        endPoint: `/v1/notifications/${notificationID}`,
        headers,
        methodName: 'PATCH',
        requestBody: patchRequestBody,
      };
      callNotificationService(patchRequestParams)
        .then((response) => {
          this.logger.info(
            `Successfully patched 'FriendRequestRecieved' notification to 'FriendRequestReceivedAndDeclined asynchronously, Response :: ${JSON.stringify(
              response
            )}`
          );
        })
        .catch((error) => {
          this.logger.error(
            `Failed to patch 'FriendRequestRecieved' notification to 'FriendRequestReceivedAndDeclined asynchronously`
          );
          this.logger.error(error.stack);
        });
    } catch (error) {
      this.logger.error('Error occurred in declineFriendRequestNotification::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async execute() {
    const { body } = this.request;
    const mappedData = mapData(body);
    const loggedInUser = this.request.user;
    const requesteeID = loggedInUser.sub;
    const { requesterID, isApproved, notificationID } = body;

    this.validate(requesterID, requesteeID);
    await this.authorize(
      [Role.Alumni, Role.Superadmin, Role.Supervisor],
      loggedInUser
    );

    try {
      let msgCode = '';
      if (+isApproved === FriendRequest.Approved) {
        const getFriendRequestStatus = await this.getFriendRequest(
          requesterID,
          requesteeID
        );

        if (getFriendRequestStatus && getFriendRequestStatus.length) {
          const [{ is_approved }] = getFriendRequestStatus;
          if (
            +isApproved === FriendRequest.Approved &&
            is_approved === FriendRequest.Decline
          ) {
            msgCode = 'FRIEND_REQUEST_IS_IN_DECLINED_STATE';
            return { msgCode };
          }
          const friendRequestStatus = await this.updateFriendRequest(
            mappedData,
            requesterID,
            requesteeID
          );
          this.logger.info(
            `Approve Decline Friend Request Db response :: ${JSON.stringify(
              friendRequestStatus
            )}`
          );
          if (
            +isApproved === FriendRequest.Approved &&
            friendRequestStatus[0] === 1 &&
            is_approved === FriendRequest.Pending
          ) {
            this.approveFriendRequestNotification(
              requesterID,
              requesteeID,
              notificationID
            );

            msgCode = 'APPROVE_FRIEND';
            return { msgCode };
          }
          if (
            +isApproved === FriendRequest.Approved &&
            friendRequestStatus[0] === 1 &&
            is_approved === FriendRequest.Approved
          ) {
            msgCode = 'FRIEND_REQUEST_ALREADY_APPROVED';
            return { msgCode };
          }
        } else {
          msgCode = 'RECORD_NOT_FOUND';
          return { msgCode };
        }
      }

      if (
        +isApproved === FriendRequest.Unfriend ||
        +isApproved === FriendRequest.Decline
      ) {
        const getFriendRequestStatus = await this.getFriendRequest(
          requesterID,
          requesteeID
        );
        this.logger.info(
          `Approve Decline Friend Request Db response :: ${JSON.stringify(
            getFriendRequestStatus
          )}`
        );

        if (getFriendRequestStatus && getFriendRequestStatus.length) {
          const [{ is_approved }] = getFriendRequestStatus;

          if (
            +isApproved === FriendRequest.Unfriend &&
            is_approved === FriendRequest.Approved
          ) {
            const deletedFriendRequestData = await this.deletedFriendRequest(
              requesterID,
              requesteeID
            );

            this.logger.info(
              `Approve Decline Friend Request Db response :: ${JSON.stringify(
                deletedFriendRequestData
              )}`
            );
            if (deletedFriendRequestData === 1) {
              msgCode = 'UNFRIEND';
              this.unShareMemory(requesterID, requesteeID);
              return { msgCode };
            }
          }
          if (
            +isApproved === FriendRequest.Unfriend &&
            is_approved !== FriendRequest.Approved
          ) {
            msgCode = 'PLEASE_APPROVED_FIRST';
            return { msgCode };
          }
          if (
            +isApproved === FriendRequest.Decline &&
            is_approved === FriendRequest.Approved
          ) {
            msgCode = 'DECLINE_STATUS_CANNOT_BE_FULLFILL';
            return { msgCode };
          }
          if (
            +isApproved === FriendRequest.Decline &&
            is_approved === FriendRequest.Decline
          ) {
            msgCode = 'ALREADY_DECLINE_FRIEND';
            return { msgCode };
          }
          if (
            +isApproved === FriendRequest.Decline &&
            is_approved === FriendRequest.Pending
          ) {
            const friendRequestStatus = await this.updateFriendRequest(
              mappedData,
              requesterID,
              requesteeID
            );
            this.logger.info(
              `Approve Decline Friend Request Db response :: ${JSON.stringify(
                friendRequestStatus
              )}`
            );
            if (
              +isApproved === FriendRequest.Decline &&
              friendRequestStatus[0] === 1
            ) {
              this.declineFriendRequestNotification(
                requesteeID,
                notificationID
              );

              msgCode = 'DECLINE_FRIEND';
              return { msgCode };
            }
          }
        } else {
          msgCode = 'RECORD_NOT_FOUND';
          return { msgCode };
        }
      }
    } catch (error) {
      this.logger.error('Error occurred in ApproveDeclineFriendRequest ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async getFriendRequest(requesterID, requesteeID) {
    try {
      const friendRequestList = await this.friends.findAll({
        where: {
          [Op.or]: [
            {
              [Op.and]: [
                { requester_id: requesterID },
                { requestee_id: requesteeID },
              ],
            },
            {
              [Op.and]: [
                { requester_id: requesteeID },
                { requestee_id: requesterID },
              ],
            },
          ],
        },
        raw: true,
      });
      return friendRequestList;
    } catch (error) {
      this.logger.error('Error occurred in getFriendRequest ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async updateFriendRequest(mappedData, requesterID, requesteeID) {
    try {
      const result = await this.friends.update(mappedData, {
        where: {
          requester_id: requesterID,
          requestee_id: requesteeID,
        },
      });
      return result;
    } catch (error) {
      this.logger.error('Error occurred in updateFriendRequest ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async deletedFriendRequest(requesterID, requesteeID) {
    try {
      const result = await this.friends.destroy({
        where: {
          [Op.or]: [
            {
              [Op.and]: [
                { requester_id: requesterID },
                { requestee_id: requesteeID },
              ],
            },
            {
              [Op.and]: [
                { requester_id: requesteeID },
                { requestee_id: requesterID },
              ],
            },
          ],
        },
      });
      return result;
    } catch (error) {
      this.logger.error('Error occurred in deletedFriendRequest ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new ApproveDeclineFriendRequest(request, response, Friends);
    return useCase;
  }
};
