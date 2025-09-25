/* eslint-disable no-await-in-loop */
const { User } = require('../models');
const contextLogger = require('../core/logger');

const logger = contextLogger.getContext('', {
  file: 'UpdateReferralCode.js',
});

/*
 * Run once only
 * This Script will update the referral code for the existing users.
 * The command to run this script is::  'node ./scripts/UpdateReferralCode.js'
 */
class UpdateReferralCode {
  constructor(user) {
    this.user = user;
  }

  // this fetches all the Users in the system.
  async getAllUsers() {
    try {
      const users = await this.user.findAll({
        attributes: ['id', 'cognito_uid', 'first_name', 'last_name'],
        raw: true,
      });

      return users;
    } catch (error) {
      logger.error('Error occurred in getAllUsers during DB call ::');
      logger.error(error.stack);
      throw error;
    }
  }

  getCommonUsersList(userLists, user, isWithoutLastName) {
    let commonNameUsers;
    if (isWithoutLastName) {
      commonNameUsers = userLists.filter(
        (commonUsers) => commonUsers.first_name === user.first_name
      );
    } else {
      commonNameUsers = userLists.filter(
        (commonUsers) =>
          commonUsers.first_name === user.first_name &&
          commonUsers.last_name.charAt(0) === user.last_name.charAt(0)
      );
    }

    return commonNameUsers;
  }

  async updateRefferalCode(referralCode, userID) {
    try {
      await this.user.update(
        {
          referral_code: referralCode,
        },
        {
          where: {
            cognito_uid: userID,
          },
        }
      );
    } catch (error) {
      logger.error('Error occurred in UpdateReferralCode');
      logger.error(error.stack);
      throw error;
    }
  }

  generateRefferalCode(user, suffix) {
    let refferalCode;
    if (!user.last_name || user.last_name == '') {
      refferalCode = `${user.first_name}${suffix}`;
    } else {
      refferalCode = `${user.first_name}${user.last_name.charAt(0)}${suffix}`;
    }

    return refferalCode;
  }

  async generateAndUpdatedReferralCode(users, isWithoutLastName) {
    try {
      const userLists = users;
      if (users && users.length) {
        for (let i = 0; i < users.length; i += 1) {
          const commonNameUsers = this.getCommonUsersList(
            userLists,
            users[i],
            isWithoutLastName
          );
          let suffix = '';
          if (commonNameUsers && commonNameUsers.length > 1) {
            for (let j = 0; j < commonNameUsers.length; j += 1) {
              if (j === 0) {
                suffix = '';
              } else {
                suffix = j;
              }
              const referralCode = this.generateRefferalCode(
                commonNameUsers[j],
                suffix
              );
              await this.updateRefferalCode(
                referralCode,
                commonNameUsers[j].cognito_uid
              );
            }
          }
          if (commonNameUsers && commonNameUsers.length === 1) {
            const referralCode = this.generateRefferalCode(
              commonNameUsers[0],
              suffix
            );
            await this.updateRefferalCode(
              referralCode,
              commonNameUsers[0].cognito_uid
            );
          }
        }
      }
    } catch (error) {
      logger.error('Error occurred in UpdateReferralCode');
      logger.error(error.stack);
      throw error;
    }
  }

  getuserWithFirstAndLastName(users) {
    const userWithFirstNameLastName = users.filter(
      (user) => user.first_name !== null && user.last_name !== null
    );
    const userWithoutLastName = users.filter((user) => user.last_name == null);
    return { userWithFirstNameLastName, userWithoutLastName };
  }

  async execute() {
    try {
      const users = await this.getAllUsers();
      const { userWithFirstNameLastName, userWithoutLastName } =
        this.getuserWithFirstAndLastName(users);
      await this.generateAndUpdatedReferralCode(
        userWithFirstNameLastName,
        false
      );
      await this.generateAndUpdatedReferralCode(userWithoutLastName, true);
    } catch (error) {
      logger.error(' Error occurred in the execute ::');
      logger.error(error.stack);
      throw error;
    }
  }

  static create() {
    const service = new UpdateReferralCode(User);
    return service;
  }
}

const instance = UpdateReferralCode.create();
instance.execute();
