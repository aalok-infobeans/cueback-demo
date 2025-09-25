/* eslint-disable no-await-in-loop */
const { User } = require('../models');
const contextLogger = require('../core/logger');

const logger = contextLogger.getContext('', {
  file: 'UpdateIdentityProviderUserId.js',
});

/*
 * Run once only
 * This Script will update the value of identity_provider_user_id field.
 * The command to run this script is::  'node ./scripts/UpdateIdentityProviderUserId.js'
 */
class UpdateIdentityProviderUserId {
  constructor(user) {
    this.user = user;
  }

  async getAllUsers() {
    try {
      const users = await this.user.findAll({
        where: {
          id: [
            180, 186, 192, 241, 267, 282, 288, 306, 311, 326, 327, 334, 336,
            339, 341, 353, 369, 406, 408, 414, 432, 453, 460, 471, 478, 512,
            541, 591, 594, 606, 609, 625, 647, 664, 666, 691, 703, 704, 737,
            747, 752, 769, 774, 807, 836, 837, 879, 926, 931, 945, 955, 956,
            964, 1004, 1074, 1082, 1098, 1106, 1108, 1133, 1172, 1176, 1198,
            1202, 1220, 1237, 1282, 1292, 1316, 1322, 1331, 1401, 1410, 1429,
            1457, 1461, 1471, 1480, 1482, 1490, 1492, 1529, 1546, 1561, 1564,
            1567, 1569, 1572, 1574, 1577, 1588, 1608, 1614, 1629, 1712,
          ],
        },
        attributes: ['id', 'cognito_uid', 'cognito_meta_data', 'provider_name'],
        raw: true,
      });
      return users;
    } catch (error) {
      logger.error('Error occurred in getAllUsers during DB call ::');
      logger.error(error.stack);
      throw error;
    }
  }

  async updateProviderUserId(identityProviderUserId, sub) {
    try {
      const result = await this.user.update(
        {
          identity_provider_user_id: identityProviderUserId,
        },
        { where: { cognito_uid: sub } }
      );
      logger.info(
        `Data updated for cognitoID: ${sub} success result: ${result}`
      );
      return result;
    } catch (error) {
      logger.error('Error occurred in updateProviderUserId ::');
      logger.error(error.stack);
      throw error;
    }
  }

  async updateUserData(users) {
    try {
      for (let i = 0; i < users.length; i += 1) {
        const metaData = users[i].cognito_meta_data;
        const parseData = JSON.parse(metaData);
        if (
          parseData &&
          parseData != null &&
          parseData.identities &&
          parseData.sub
        ) {
          const { identities, sub } = parseData;
          const [{ userId }] = identities;
          await this.updateProviderUserId(userId, sub);
        }
      }
    } catch (error) {
      logger.error('Error occurred in updateUserData ::');
      logger.error(error.stack);
      throw error;
    }
  }

  async execute() {
    try {
      const users = await this.getAllUsers();
      if (users && users.length) {
        // updating the value of identity_provider_user_id for apple/google users
        await this.updateUserData(users);
      }
    } catch (error) {
      logger.error(' Error occurred in the execute ::');
      logger.error(error.stack);
      throw error;
    }
  }

  static create() {
    const service = new UpdateIdentityProviderUserId(User);
    return service;
  }
}

const instance = UpdateIdentityProviderUserId.create();
instance.execute();
