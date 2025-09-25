/* eslint-disable no-await-in-loop */
/* eslint-disable no-restricted-syntax */
const fs = require('fs');
const csv = require('csv-parser');
const path = require('path');
const WritingReminderType = require('../common/enumerations/WritingReminderType');

const { User } = require('../models');
const contextLogger = require('../core/logger');

const logger = contextLogger.getContext('', {
  file: 'UpdateEmailPreferencesFromSendgridUnsubscriptions.js',
});

const surveyCsvPath = path.join(
  __dirname,
  '../seeders/surveys_unsubscribes.csv'
);

const writingReminderCsvPath = path.join(
  __dirname,
  '../seeders/writingReminders_unsubscribes.csv'
);
const promptRecommendationCsvPath = path.join(
  __dirname,
  '../seeders/promptRecc_unsubscribes.csv'
);
const promotionsCsvPath = path.join(
  __dirname,
  '../seeders/promotions_unsubscribe.csv'
);

class UpdateEmailPreferencesFromSendgridUnsubscriptions {
  constructor(user) {
    this.user = user;
  }

  async readCSV(filePath) {
    const results = [];
    return new Promise((resolve, reject) => {
      fs.createReadStream(filePath)
        .pipe(csv())
        .on('data', (data) => results.push(data))
        .on('end', () => resolve(results))
        .on('error', (error) => reject(error));
    });
  }

  async execute() {
    // read the writing reminder csv first and set the writing reminder as none.
    logger.info(`Updating unsubscribers from CSVs to config object`);
    const writingReminderUnsubscribes = await this.readCSV(
      writingReminderCsvPath
    );
    logger.info(
      `Updating writing reminder unsubs -> map to writingRemiders in config, num users ${writingReminderUnsubscribes.length}`
    );
    for (const unsub of writingReminderUnsubscribes) {
      const user = await this.user.findOne({
        where: {
          primary_email: unsub.primary_email,
        },
      });

      if (user) {
        logger.info(
          `Updating writing reminder unsub config for user ${unsub.primary_email}`
        );
        const { config } = user;
        if (!config.emailPreferences) {
          config.emailPreferences = {};
        }
        if (!config.emailPreferences.writingReminders) {
          config.emailPreferences.writingReminders = {};
        }
        config.emailPreferences.writingReminders.frequency =
          WritingReminderType.None;
        config.emailPreferences.writingReminders.startDate = new Date();
        await this.user.update(
          { config },
          { where: { primary_email: unsub.primary_email }, silent: true }
        );
      } else {
        logger.info(
          `No user found in the database with email : ${unsub.primary_email}`
        );
      }
    }

    // read the prompt recc csv next and update the emailPreferences
    const promptReccUnsubs = await this.readCSV(promptRecommendationCsvPath);
    logger.info(
      `Updating prompt recc unsubs -> map to writingRemiders in config, num users ${promptReccUnsubs.length}`
    );
    for (const unsub of promptReccUnsubs) {
      const user = await this.user.findOne({
        where: {
          primary_email: unsub.primary_email,
        },
      });
      if (user) {
        logger.info(
          `Updating prompt recc unsub config for user ${unsub.primary_email}`
        );
        const { config } = user;
        if (!config.emailPreferences) {
          config.emailPreferences = {};
        }
        if (!config.emailPreferences.writingReminders) {
          config.emailPreferences.writingReminders = {};
        }
        config.emailPreferences.writingReminders.frequency =
          WritingReminderType.None;
        config.emailPreferences.writingReminders.startDate = new Date();
        await this.user.update(
          { config },
          { where: { primary_email: unsub.primary_email }, silent: true }
        );
      } else {
        logger.info(
          `No user found in the database with email : ${unsub.primary_email}`
        );
      }
    }

    // read the surveys csv and map it to general updates config
    const surveysUnsubs = await this.readCSV(surveyCsvPath);
    logger.info(
      `Updating surveys unsubs -> map to generalUpdates in config, num users ${surveysUnsubs.length}`
    );
    for (const unsub of surveysUnsubs) {
      const user = await this.user.findOne({
        where: {
          primary_email: unsub.primary_email,
        },
      });
      if (user) {
        logger.info(
          `Updating surveys unsub config for user ${unsub.primary_email}`
        );
        const { config } = user;
        if (!config.emailPreferences) {
          config.emailPreferences = {};
        }
        config.emailPreferences.generalUpdates = false;
        await this.user.update(
          { config },
          { where: { primary_email: unsub.primary_email }, silent: true }
        );
      } else {
        logger.info(
          `No user found in the database with email : ${unsub.primary_email}`
        );
      }
    }

    // read the promotions csv and map it to new offers
    const promotionsUnsubs = await this.readCSV(promotionsCsvPath);
    logger.info(
      `Updating promotion unsubs -> map to newOffers in config, num users ${promotionsUnsubs.length}`
    );
    for (const unsub of promotionsUnsubs) {
      const user = await this.user.findOne({
        where: {
          primary_email: unsub.primary_email,
        },
      });

      if (user) {
        logger.info(
          `Updating promotion unsub config for user ${unsub.primary_email}`
        );
        const { config } = user;
        if (!config.emailPreferences) {
          config.emailPreferences = {};
        }
        config.emailPreferences.newOffers = false;
        await this.user.update(
          { config },
          { where: { primary_email: unsub.primary_email }, silent: true }
        );
      } else {
        logger.info(
          `No user found in the database with email : ${unsub.primary_email}`
        );
      }
    }
  }

  static create() {
    return new UpdateEmailPreferencesFromSendgridUnsubscriptions(User);
  }
}

const instance = UpdateEmailPreferencesFromSendgridUnsubscriptions.create();
instance.execute();
