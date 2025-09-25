/* eslint-disable no-await-in-loop */
const moment = require('moment');
const XLSX = require('xlsx');
const { Op } = require('sequelize');
const { User } = require('../models');
const contextLogger = require('../core/logger');
const UserStatusType = require('../common/enumerations/UserStatusType');
const MigratedUser = require('../common/enumerations/MigratedUser');
const { envData } = require('../config/config');

const { WEBAPP_BASE_URL } = envData;

const logger = contextLogger.getContext('', {
  file: 'GetUnverifiedUsers.js',
});

/*
 * This Script will fetches all the unverified users records.
 * The command to run this script is::  'node ./scripts/GetUnverifiedUsers.js'
 */
class GetUnverifiedUsers {
  constructor(user) {
    this.user = user;
  }

  // This will fetches all the unverified users records.
  async getAllUsers() {
    try {
      const users = await this.user.findAll({
        where: {
          [Op.and]: [
            { status: UserStatusType.InActive },
            { is_migrated: MigratedUser.OldAppUser },
          ],
        },
        attributes: ['cognito_uid', 'primary_email', 'first_name', 'last_name'],
        raw: true,
      });

      return users;
    } catch (error) {
      logger.error('Error occurred in getAllUsers during DB call ::');
      logger.error(error.stack);
      throw error;
    }
  }

  async exportUnverifiedUsers(users) {
    try {
      const originHost = WEBAPP_BASE_URL;
      const unverifiedUsersList = [];
      for (let i = 0; i < users.length; i += 1) {
        const userEmail = users[i].primary_email;
        const firstName = users[i].first_name;
        const lastName = users[i].last_name;
        const cognitoUid = users[i].cognito_uid;
        const linkExpirationTime = moment(Date.now()).add({ days: 7 }).unix();
        const encryptedToken = btoa(`${cognitoUid}:${linkExpirationTime}`);
        const userRecord = {
          mail: userEmail,
          name: `${firstName} ${lastName}`,
          activation_link: `${originHost}/auth/verify-account/${encryptedToken}`,
        };
        unverifiedUsersList.push(userRecord);
      }
      if (unverifiedUsersList && unverifiedUsersList.length > 0) {
        const workBook = XLSX.utils.book_new();
        const workSheet = XLSX.utils.json_to_sheet(unverifiedUsersList);
        XLSX.utils.book_append_sheet(workBook, workSheet, 'data');
        XLSX.writeFile(workBook, 'UnverfiedUsers.csv');
        logger.info(`File exported and converted to csv successfully`);
      } else {
        logger.info(`Record not found`);
      }
    } catch (error) {
      logger.error('Error occurred in exportUnverifiedUsers ::');
      logger.error(error.stack);
      throw error;
    }
  }

  async execute() {
    try {
      const unverifiedUsers = await this.getAllUsers();
      if (unverifiedUsers && unverifiedUsers.length) {
        await this.exportUnverifiedUsers(unverifiedUsers);
      }
    } catch (error) {
      logger.error(
        ' Error occurred in the execute function of GetUnverifiedUsers::'
      );
      logger.error(error.stack);
      throw error;
    }
  }

  static create() {
    const service = new GetUnverifiedUsers(User);
    return service;
  }
}

const instance = GetUnverifiedUsers.create();
instance.execute();
