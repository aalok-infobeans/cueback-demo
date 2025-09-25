/* eslint-disable no-param-reassign */
/* eslint-disable no-restricted-syntax */
/* eslint-disable no-await-in-loop */
const path = require('path');
const fs = require('fs');
const { User } = require('../models');
const contextLogger = require('../core/logger');
const { envData } = require('../config/config');
const { getMigratedUsers } = require('../query/rawQuery');

const { S3_PROFILE_PICS_BUCKET, S3_MIGRATED_BUCKET } = envData;
const {
  copyObjectInS3,
  deleteObjectInS3,
  verifyInS3,
} = require('../services/S3/s3');

const logger = contextLogger.getContext('', {
  file: 'UpdateProfilePictureUrlsForMigration.js',
});

/*
 * Run once only
 * This script will update the profile pic urls for migrated users.
 * The command to run this script is::  'node ./scripts/UpdateProfilePictureUrlsForMigration.js'
 */

class UpdateProfilePictureUrlsForMigration {
  constructor(user) {
    this.user = user;
    this.report = [];
  }

  async execute() {
    try {
      // get all migrated users data by using the migrate_user_map table.
      let users = await getMigratedUsers();
      users = users.filter((user) => {
        return user.profile_picture.upload.includes(
          'storage.googleapis.com/calpoly/profile'
        );
      });

      users = users.map((user) => {
        const parts = user.profile_picture.upload.split('/');
        user.profilePicKey = parts[parts.length - 1];
        return user;
      });
      logger.info(`Total users to be updated: ${users.length}`);

      if (users.length === 0) {
        logger.info('No users to update');
        return;
      }

      for (const user of users) {
        logger.info(`Process started for user : ${user.cognito_uid}`);
        // STEP 1: verify if the profile pic with user's id is present in S3
        const resultS3 = await verifyInS3(
          `calpoly/profile/${user.profilePicKey}`,
          S3_MIGRATED_BUCKET
        );
        if (resultS3.result) {
          // STEP 2: Copy the profile pic to a new key made of cognito id and current timestamp to match the profile pic name format of new app
          const { key } = resultS3;
          const fileExtension = path.extname(key);
          const newKey = `${user.cognito_uid}-${Date.now()}${fileExtension}`;
          const copySuccess = await copyObjectInS3(
            key,
            newKey,
            S3_MIGRATED_BUCKET,
            S3_PROFILE_PICS_BUCKET // copy from and to the same bucket
          );

          // STEP 3: Delete the original profile pic which had the user's id as the key due to migration
          if (copySuccess) {
            // UNCOMMENT AFTER SUCCSUSSFULL TESTING START
            // const deleteSuccess = await deleteObjectInS3(
            //   key,
            //   S3_MIGRATED_BUCKET
            // );
            // if (deleteSuccess) {
            // UNCOMMENT AFTER SUCCSUSSFULL TESTING END

            // STEP 4: Update the profile pic url in the user table
            const newUrl = `https://${S3_PROFILE_PICS_BUCKET}.s3.amazonaws.com/${newKey}`;
            const updatedProfilePicture = {
              upload: newUrl,
              google: '',
              apple: '',
            };
            await User.update(
              { profile_picture: updatedProfilePicture },
              { where: { id: user.new_uid } }
            );
            logger.info(`Profile pic updated for user: ${user.cognito_uid}`);
            this.report.push({
              id: user.new_uid,
              cognito_uid: user.cognito_uid,
              status: 'Update successful',
            });
            // UNCOMMENT AFTER SUCCSUSSFULL TESTING START
            // } else {
            //   logger.error(
            //     `Error deleting original profile pic in S3 for user: ${user.cognito_uid}`
            //   );
            //   this.report.push({
            //     id: user.new_uid,
            //     cognito_uid: user.cognito_uid,
            //     status: 'Update failed',
            //     error: 'Error deleting original profile pic in S3',
            //   });
            // }
            // UNCOMMENT AFTER SUCCSUSSFULL TESTING END
          } else {
            logger.error(
              `Error copying profile pic in S3 for user: ${user.cognito_uid}`
            );
            this.report.push({
              id: user.new_uid,
              cognito_uid: user.cognito_uid,
              status: 'Update failed',
              error: 'Error copying profile pic in S3',
            });
          }
        } else {
          logger.error(
            `Failed to update profile pic for user: ${user.cognito_uid} - Profile pic not found in S3`
          );
          this.report.push({
            id: user.id,
            cognito_uid: user.cognito_uid,
            status: 'Update failed',
            error: 'Profile pic not found in S3',
          });
        }
        logger.info(`Process completed for user : ${user.cognito_uid}`);
        logger.info(`--------------------------------------------`);
      }
      const successfulUpdatesCount = this.report.filter(
        (item) => item.status === 'Update successful'
      ).length;
      logger.info(`Total users to be updated: ${users.length}`);
      logger.info(`Total successful updates : ${successfulUpdatesCount}`);

      const reportString = JSON.stringify(this.report, null, 2);
      const directoryPath = path.join(__dirname, 'reports');
      const logFilePath = path.join(
        directoryPath,
        'UpdateProfilePictureUrlsForMigration_log.txt'
      );
      if (!fs.existsSync(directoryPath)) {
        fs.mkdirSync(directoryPath, { recursive: true });
      }
      fs.writeFile(logFilePath, reportString, (err) => {
        if (err) {
          logger.error('Error writing to log file:', err);
          return;
        }
        logger.info(`Report successfully written to ${logFilePath}`);
      });
    } catch (error) {
      logger.error('Error occurred in UpdateProfilePictureUrlsForMigration ::');
      logger.error(error.message || error.stack);
    }
  }

  static create() {
    const script = new UpdateProfilePictureUrlsForMigration(User);
    return script;
  }
}

const script = UpdateProfilePictureUrlsForMigration.create();
script.execute();
