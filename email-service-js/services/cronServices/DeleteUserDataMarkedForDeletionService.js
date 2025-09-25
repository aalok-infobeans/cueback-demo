/* eslint-disable no-await-in-loop */
/* eslint-disable no-restricted-syntax */
const { Op } = require('sequelize');
const { User, DeletedUsers } = require('../../models/usermodels');
const contextLogger = require('../../core/logger');
const Cognito = require('../cognito/CognitoAuthControls');
const {
  deletDataFromUserDB,
  deletDataFromMemoryDB,
  deletDataFromMediaDB,
  deletDataFromNotificationDB,
  deletDataFromPromptDB,
} = require('../../query/deleteUserAndItsContentQuery');

const logger = contextLogger.getContext('', {
  file: 'DeleteUserDataMarkedForDeletionService.js',
});

module.exports = class DeleteUserDataMarkedForDeletionService {
  constructor(user, deletedusers, cognito) {
    this.user = user;
    this.deletedusers = deletedusers;
    this.cognito = cognito;
  }

  async getUsersMarkedForDeletion() {
    const oneWeekAgoStart = new Date();
    oneWeekAgoStart.setDate(oneWeekAgoStart.getDate() - 7);
    oneWeekAgoStart.setHours(0, 0, 0, 0);

    const oneWeekAgoEnd = new Date();
    oneWeekAgoEnd.setDate(oneWeekAgoEnd.getDate() - 7);
    oneWeekAgoEnd.setHours(23, 59, 59, 999);

    const deletedUsers = await this.deletedusers.findAll({
      where: {
        is_data_deleted: 0,
        created_at: {
          [Op.between]: [oneWeekAgoStart, oneWeekAgoEnd],
        },
      },
    });
    return deletedUsers;
  }

  async markDataAsDeleted(userID) {
    await this.deletedusers.update(
      {
        is_data_deleted: 1,
      },
      {
        where: {
          user_id: userID,
        },
      }
    );
  }

  async execute() {
    logger.info(
      `Fetching all the users from deleted users table whose data is not yet deleted`
    );
    const usersMarkedForDeletion = await this.getUsersMarkedForDeletion();
    if (usersMarkedForDeletion.length == 0) {
      logger.info(`No users marked for deletion in the last 24 hours`);
      return;
    }

    const userIdsMarkedForDeletion = usersMarkedForDeletion.map(
      (user) => user.user_id
    );

    logger.info(
      `Total users marked for deletion in last 24 hours : ${usersMarkedForDeletion.length}`
    );
    let succesfulDeletions = 0;
    for (const userID of userIdsMarkedForDeletion) {
      try {
        logger.info(`Data deletion started for ${userID}`);
        await this.cognito.deleteUserFromCognito(userID);
        logger.info(`Succesfully deleted user from cognito`);
        await deletDataFromUserDB(userID);
        logger.info(`Succesfully deleted data from userDB`);
        await deletDataFromMemoryDB(userID);
        logger.info(`Succesfully deleted data from memoryDB`);
        await deletDataFromMediaDB(userID);
        logger.info(`Succesfully deleted data from mediaDB`);
        await deletDataFromNotificationDB(userID);
        logger.info(`Succesfully deleted data from notificationDB`);
        await deletDataFromPromptDB(userID);
        logger.info(`Succesfully deleted data from promptDB`);
        logger.info(`Data deletion finished for ${userID}`);
        await this.markDataAsDeleted(userID);
        succesfulDeletions += 1;
      } catch (error) {
        logger.error(
          `Error occured in deleting ${userID} data : ${error.message}`
        );
      }
    }

    logger.info(
      `Total users' data succesfully deleted in this cron cycle: ${succesfulDeletions}`
    );
  }

  static create() {
    const service = new DeleteUserDataMarkedForDeletionService(
      User,
      DeletedUsers,
      Cognito
    );
    return service;
  }
};
