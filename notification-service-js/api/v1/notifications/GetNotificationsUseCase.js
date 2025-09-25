/* eslint-disable guard-for-in */
/* eslint-disable no-restricted-syntax */
/* eslint-disable camelcase */
const HttpError = require('standard-http-error');
const BaseUseCase = require('../../BaseUseCase');
const Role = require('../../../common/enumerations/Role');
const NotificationFlagEnum = require('../../../common/enumerations/NotificationFlagEnum');
const NotificationTypeEnum = require('../../../common/enumerations/NotificationTypeEnum');
const AppType = require('../../../common/enumerations/AppType');
const Platform = require('../../../common/enumerations/PlatformType');
const {
  Notification,
  NotificationType,
  NotificationFlag,
} = require('../../../models');
const {
  mapGetNotificationsResponseData,
  fillCommentReplyData,
  fillFriendRequestData,
  getAllUserDetails,
  getAllMemoryPreviewImage,
  fillSharedMemoryData,
} = require('../../../core/notificationUtils');
const generalUtils = require('../../../core/generalUtils');
const { envData } = require('../../../config/config');

const { PAGE_SIZE_LIMIT, INTERNAL_CALL_USERNAME, INTERNAL_CALL_PASSWORD } =
  envData;

const headersObject = {
  username: INTERNAL_CALL_USERNAME,
  password: INTERNAL_CALL_PASSWORD,
  apptype: AppType.MicroService,
  platform: Platform.Other,
};
module.exports = class GetNotificationsUseCase extends BaseUseCase {
  constructor(
    request,
    response,
    notification,
    notificationType,
    notificationFlag
  ) {
    super(request, response);
    this.logger = this.logger.getContext('', {
      file: 'GetNotificationsUseCase.js',
    });
    this.notification = notification;
    this.notificationType = notificationType;
    this.notificationFlag = notificationFlag;
  }

  validate(pageSize) {
    if (pageSize) {
      if (+pageSize > PAGE_SIZE_LIMIT) {
        throw new HttpError(400, this.request.t('LIMIT_PAGESIZE'));
      }
    }
  }

  async execute() {
    try {
      const notificationPagingData = {};
      const { pageIndex, pageSize } = this.request.query;
      this.validate(pageSize);
      const { limit, offset } = generalUtils.getPagination(pageIndex, pageSize);
      this.logger.info('GetNotificationUseCase processing started');
      const { headers } = this.request;
      const loggedInUser = this.request.user;
      let notificationList = [];
      await this.authorize(
        [Role.Alumni, Role.Superadmin, Role.Supervisor],
        loggedInUser,
        headers
      );
      const toUserId = loggedInUser.sub;

      // STEP 1: fetch all notifications for this user.
      const notifications = await this.getNotificationsFromDb(
        toUserId,
        limit,
        offset
      );
      notificationPagingData.count = notifications.count;
      notificationPagingData.rows = notifications.rows;
      const pagingResult = generalUtils.getPagingData(
        notificationPagingData,
        pageIndex,
        limit
      );
      const allNotification = pagingResult.dataItems;
      if (allNotification && allNotification.length) {
        const responseList = [];
        // get all userIDs and memoryIDs from allNotification
        const userIDs = new Set();
        const memoryIDs = new Set();
        // we need to group reaction notifications, so before adding them
        const reactionNotificationList = [];
        allNotification.forEach((value, key) => {
          const { from_user_id, memory_id } = value;
          userIDs.add(from_user_id);
          if (memory_id) memoryIDs.add(memory_id);
        });

        // call user service for collected userIds to get the data.
        const userIDsArray = Array.from(userIDs);

        const userResponse = await getAllUserDetails(
          headersObject,
          userIDsArray
        );

        // make a map of userResponse with userID as key
        const userResponseMap = new Map();
        userResponse.forEach((user) => {
          userResponseMap.set(user.userID, user);
        });

        // call memory service for collected memoryIDs to get the previewImage.
        const memoryIDsArray = Array.from(memoryIDs);
        const memoryResponseMap = new Map();
        if (memoryIDsArray && memoryIDsArray.length) {
          const memoryResponse = await getAllMemoryPreviewImage(
            headersObject,
            memoryIDsArray
          );
          // make a map of userResponse with memoryID as key
          memoryResponse.data.forEach((memory) => {
            memoryResponseMap.set(memory.memoryID, memory);
          });
        }
        // STEP 2: for each notification, depending on notification type, fetch additional data
        const responseDataPromises = allNotification.map(
          async (notification) => {
            try {
              let notificationData = notification.dataValues;
              switch (notificationData.notification_type_id) {
                case NotificationTypeEnum.FriendRequestReceived:
                case NotificationTypeEnum.FriendRequestAccepted:
                case NotificationTypeEnum.FriendRequestReceivedAndApproved:
                case NotificationTypeEnum.FriendRequestReceivedAndDeclined:
                  notificationData = await fillFriendRequestData(
                    notificationData,
                    userResponseMap
                  );
                  break;

                // handle comment and reply related notifications
                case NotificationTypeEnum.CommentOnMemoryAuthor:
                case NotificationTypeEnum.ReplyOnCommentAuthor:
                case NotificationTypeEnum.ReplyOnCommentMemoryAuthor:
                  notificationData = await fillCommentReplyData(
                    notificationData,
                    memoryResponseMap,
                    userResponseMap
                  );
                  break;

                case NotificationTypeEnum.ReactionOnMemoryAuthor:
                  reactionNotificationList.push(notificationData);
                  break;

                case NotificationTypeEnum.MemorySharedWithUser:
                  notificationData = await fillSharedMemoryData(
                    notificationData,
                    userResponseMap,
                    memoryResponseMap
                  );
                  break;

                default:
                  throw new Error('Invalid notification type');
              }

              // STEP 3: Adding the notification to the response list
              // BUT if its of type reaction notification, dont add it in the response list right away
              // We need to group them and then add them in the notification response list
              if (
                notificationData.notification_type_id !==
                NotificationTypeEnum.ReactionOnMemoryAuthor
              ) {
                responseList.push(
                  await mapGetNotificationsResponseData(notificationData)
                );
              }

              // STEP 4: update notification flag to sent
              if (notificationData.flag_id == NotificationFlagEnum.Unsent) {
                await this.setNotificationFlagTosent(notificationData.id);
              }
            } catch (error) {
              this.logger.error(
                `Error processing notification ${notification.id}: ${error.message}`
              );
              // If an error occurs, mark this notification as FailedToSend
              // await this.setNotificationFlagToFailedToSend(notification.id);
            }
          }
        );

        await Promise.allSettled(responseDataPromises);

        // special handling for reaction notifications
        const reactionsNotifications =
          await this.generateReactionNotificationMessages(
            reactionNotificationList,
            userResponseMap,
            memoryResponseMap
          );

        responseList.push(...reactionsNotifications);

        this.logger.info('GetNotificationUseCase processing completed');

        notificationList = responseList.filter((item) => item !== null);

        // sorting the data to get the latest records on top
        notificationList.sort(function (a, b) {
          const d = new Date(b.createdAt);
          const c = new Date(a.createdAt);
          return d - c;
        });
      }
      return {
        data: notificationList,
        msgCode: 'DATA_SUCCESS',
        page: pagingResult.page,
        count: pagingResult.page.totalItems,
      };
    } catch (error) {
      this.logger.error(
        `Error occured in GetNotificationUseCase: ${error.message}`
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  async setNotificationFlagTosent(notificationId) {
    const updatedRows = await this.notification.update(
      { flag_id: NotificationFlagEnum.Sent },
      { where: { id: notificationId } }
    );

    if (updatedRows[0] === 0) {
      throw new Error(
        `Failed to update notification flag for id: ${notificationId}`
      );
    }
  }

  async setNotificationFlagToFailedToSend(notificationId) {
    const updatedRows = await this.notification.update(
      { flag_id: NotificationFlagEnum.FailedToSend },
      { where: { id: notificationId } }
    );

    if (updatedRows[0] === 0) {
      throw new Error(
        `Failed to update notification flag to FailedToSend for id: ${notificationId}`
      );
    }
  }

  async getNotificationsFromDb(toUserId, limit, offset) {
    const dbResponse = await this.notification.findAndCountAll({
      where: {
        to_user_id: toUserId,
        flag_id: [
          NotificationFlagEnum.Unsent,
          NotificationFlagEnum.Sent,
          NotificationFlagEnum.Read,
        ],
      },
      limit,
      offset,
      include: [
        {
          model: NotificationType,
          as: 'NotificationType',
        },
      ],
      order: [['created_at', 'DESC']],
      distinct: true,
    });
    return dbResponse;
  }

  async generateReactionNotificationMessages(
    reactionNotificationList,
    userResponseMap,
    memoryResponseMap
  ) {
    // Function to process notifications and generate structured messages
    const processNotifications = (notifications, notificationFlag) => {
      const memoryGroups = notifications.reduce((acc, notification) => {
        const {
          id,
          memory_id,
          from_user_id,
          data: { reactionEmoji },
          to_user_id,
          created_at,
        } = notification;
        if (!acc[memory_id]) {
          acc[memory_id] = {
            users: new Set(),
            latestCreatedAt: null,
            memoryTitle: notification.data.memoryTitle,
            notificationIDs: [],
          };
        }
        acc[memory_id].notificationIDs.push(id);
        acc[memory_id].users.add(from_user_id);
        if (
          !acc[memory_id].latestCreatedAt ||
          new Date(acc[memory_id].latestCreatedAt) < new Date(created_at)
        ) {
          acc[memory_id].latestCreatedAt = created_at;
        }
        if (!acc[memory_id][from_user_id]) {
          acc[memory_id][from_user_id] = {
            reactions: new Set(),
          };
        }
        acc[memory_id][from_user_id].reactions.add(reactionEmoji);
        return acc;
      }, {});

      const groupedNotifications = [];
      for (const memory_id in memoryGroups) {
        const { users, latestCreatedAt, memoryTitle, notificationIDs } =
          memoryGroups[memory_id];
        const allReactions = new Set();

        Object.values(memoryGroups[memory_id]).forEach((userGroup) => {
          if (userGroup.reactions) {
            userGroup.reactions.forEach((reaction) =>
              allReactions.add(reaction)
            );
          }
        });

        const reactionList = Array.from(allReactions);
        const baseMessage = `Left ${this.formatReactions(
          reactionList
        )} on your memory "${memoryTitle}"`;

        const memoryImage = memoryResponseMap.get(+memory_id);
        let previewImage = '';
        if (memoryImage && memoryImage.previewImage) {
          previewImage = memoryImage.previewImage;
        }

        const fromUsers = Array.from(users)
          .map((user_id) => {
            const fromUserData = userResponseMap.get(user_id);
            if (fromUserData) {
              const { bio, roleID, ...rest } = fromUserData;
              return rest;
            }
            return null;
          })
          .filter((user) => user !== null);

        groupedNotifications.push({
          id: notificationIDs,
          template: baseMessage,
          fromUser: fromUsers,
          notification_type_id: NotificationTypeEnum.ReactionOnMemoryAuthor,
          flag_id: notificationFlag,
          created_at: latestCreatedAt,
          updated_at: latestCreatedAt,
          memory_id,
          previewImage,
        });
      }
      return groupedNotifications;
    };

    // Split notifications into read+sent and unread based on flag_id
    const sentNotifications = reactionNotificationList.filter(
      (notification) => notification.flag_id === NotificationFlagEnum.Sent
    );

    const readNotifications = reactionNotificationList.filter(
      (notification) => notification.flag_id === NotificationFlagEnum.Read
    );

    const unsentNotifications = reactionNotificationList.filter(
      (notification) => notification.flag_id === NotificationFlagEnum.Unsent
    );

    // if sent notifications are none, we can process them separately
    // Process read and unread notifications separately
    const sentReactionNotifications = processNotifications(
      sentNotifications,
      NotificationFlagEnum.Sent
    );

    const readReactionNotifications = processNotifications(
      readNotifications,
      NotificationFlagEnum.Read
    );

    const unsentReactionNotifications = processNotifications(
      unsentNotifications,
      NotificationFlagEnum.Unsent
    );

    const allReactionNotifications = [
      ...sentReactionNotifications,
      ...unsentReactionNotifications,
      ...readReactionNotifications,
    ];

    const reactionNotificationMappedResponse = await Promise.all(
      allReactionNotifications.map(async (reaction) => {
        return mapGetNotificationsResponseData(reaction);
      })
    );

    return reactionNotificationMappedResponse;
  }

  formatReactions(reactionList) {
    if (reactionList.length === 1) {
      return `a ${reactionList[0]}`;
    }
    if (reactionList.length === 2) {
      return `${reactionList[0]} and ${reactionList[1]}`;
    }
    return `${reactionList[0]}, ${reactionList[1]} and more`;
  }

  static create(request, response) {
    return new GetNotificationsUseCase(
      request,
      response,
      Notification,
      NotificationType,
      NotificationFlag
    );
  }
};
