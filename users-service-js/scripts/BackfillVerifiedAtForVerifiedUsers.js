const sequelize = require('sequelize');
const contextLogger = require('../core/logger');
const { User } = require('../models');
const UserStatusType = require('../common/enumerations/UserStatusType');

const logger = contextLogger.getContext('', {
  file: 'BackfillVerifiedAtForVerifiedUsers.js',
});

class BackfillVerifiedAtForVerifiedUsers {
  constructor(user) {
    this.user = user;
  }

  async execute() {
    try {
      const usersToUpdate = await this.user.count({
        where: {
          status: UserStatusType.Active,
          verified_at: null,
        },
      });

      logger.info(`Total number of users to be updated: ${usersToUpdate}`);

      const [updatedCount] = await this.user.update(
        { verified_at: sequelize.literal('created_at') },
        {
          where: {
            status: UserStatusType.Active,
            verified_at: null,
          },
        }
      );

      logger.info(`Number of users updated: ${updatedCount}`);
    } catch (error) {
      logger.error('Error updating verified_at timestamp for users:', error);
    }
  }

  static create() {
    const service = new BackfillVerifiedAtForVerifiedUsers(User);
    return service;
  }
}

const instance = BackfillVerifiedAtForVerifiedUsers.create();
instance.execute();
