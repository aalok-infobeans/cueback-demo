/* eslint-disable no-await-in-loop */
const { Friends } = require('../models');
const contextLogger = require('../core/logger');

const logger = contextLogger.getContext('', {
  file: 'CreateFriends.js',
});

const { mapDataToCreateFriend } = require('../core/usersUtils');

/*
 * Run once only
 * This Script will create friend.
 * The command to run this script is::  'node ./scripts/CreateFriends.js'
 */
class CreateFriends {
  constructor(friends) {
    this.friends = friends;
  }

  async createFriend() {
    const index = 0;
    let userID;
    let friendID;
    let result;
    try {
      const usersArr = [
        '7d26f366-7b2e-429a-9f18-fad6f0902166',
        '334c5dbf-c8ac-4fe1-923d-d8debb2075ad',
        '7ab690cb-2488-4a5a-9eeb-feef50ea6d37',
      ];

      while (index != usersArr.length - 1) {
        for (let i = 0; i < usersArr.length - 1; i += 1) {
          userID = usersArr.at(index);
          friendID = usersArr[i + 1];
          if (userID === friendID) {
            continue; // eslint-disable-line
          }
          const mappedResult = mapDataToCreateFriend(userID, friendID);
          result = await this.approveFriendRequest(mappedResult);
          logger.info(
            `Friends created and approved successfully :: ${JSON.stringify(
              result
            )}`
          );
        }
        usersArr.splice(0, 1);
      }
    } catch (error) {
      logger.error('Error occurred in createFriend');
      logger.error(error.stack);
      throw error;
    }
  }

  async approveFriendRequest(mappedResult) {
    try {
      const response = await this.friends.create(mappedResult);
      return response;
    } catch (error) {
      logger.error('Error occurred in approveFriendRequest');
      logger.error(error.stack);
      throw error;
    }
  }

  async execute() {
    try {
      await this.createFriend();
    } catch (error) {
      logger.error(' Error occurred in the execute ::');
      logger.error(error.stack);
      throw error;
    }
  }

  static create() {
    const service = new CreateFriends(Friends);
    return service;
  }
}
const instance = CreateFriends.create();
instance.execute();
