/* eslint-disable no-await-in-loop */
/* eslint-disable no-restricted-syntax */
const readline = require('readline');
const { User } = require('../models');
const db = require('../models');
const contextLogger = require('../core/logger');
const WritingReminderType = require('../common/enumerations/WritingReminderType');

const logger = contextLogger.getContext('', {
  file: 'UpdateEmailPreferfencesFromMigratedData.js',
});

class UpdateEmailPreferfencesFromMigratedData {
  constructor(user) {
    this.user = user;
  }

  async promptUserForConfirmation(numUsers) {
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });

    return new Promise((resolve) => {
      rl.question(
        `Found ${numUsers} users to update. Do you want to proceed? (yes/no) `,
        (answer) => {
          rl.close();
          resolve(answer.toLowerCase() === 'yes');
        }
      );
    });
  }

  async getUsersWithSubscriptions() {
    try {
      const query = `
            SELECT 
            u.cognito_uid,
            u.config,
            u.primary_email,
            MAX(CASE WHEN s.name = 'system_email' AND ues.is_subscribed = 'yes' THEN true ELSE false END) AS memoryActivities,
            MAX(CASE WHEN (s.name = 'prompt_of_the_week' OR s.name = 're_engage') AND ues.is_subscribed = 'yes' THEN true ELSE false END) AS writingReminders
        FROM 
            user u
        LEFT JOIN 
            user_email_subscribe ues ON u.cognito_uid = ues.user_id
        LEFT JOIN 
            subscription s ON ues.subscription_id = s.id
        GROUP BY 
            u.cognito_uid, u.config
        HAVING
            COUNT(ues.id) > 0;
    `;

      const [results, metadata] = await db.sequelize.query(query, {
        type: db.sequelize.query.SELECT,
      });

      const formattedResults = results.map((result) => ({
        cognito_uid: result.cognito_uid,
        config: result.config,
        oldSubscriptions: {
          memoryActivities: !!result.memoryActivities,
          writingReminders: !!result.writingReminders,
        },
        primary_email: result.primary_email,
      }));

      return formattedResults;
    } catch (error) {
      logger.error('Error executing raw query:', error);
    }
  }

  async updateUserConfigs(users) {
    for (const user of users) {
      const { config, oldSubscriptions } = user;

      // remove the old writingRemider key if it was there before
      delete config.writingReminder;

      const emailPreferences = {
        ...config.emailPreferences,
        writingReminders: {
          frequency: oldSubscriptions.writingReminders
            ? WritingReminderType.OnceAWeek
            : WritingReminderType.None,
          startDate: new Date(),
        },
        memoryActivities: oldSubscriptions.memoryActivities,
        generalUpdates: true,
        newOffers: true,
      };

      config.emailPreferences = emailPreferences;

      await this.user.update(
        { config },
        { where: { cognito_uid: user.cognito_uid }, silent: true }
      );
      logger.info(`Updated config for user ${user.primary_email}`);
    }
  }

  async execute() {
    const migratedUserData = await this.getUsersWithSubscriptions();
    const numUsers = migratedUserData.length;
    const proceed = await this.promptUserForConfirmation(numUsers);

    if (proceed) {
      await this.updateUserConfigs(migratedUserData);
      logger.info('All relevant user configs have been updated successfully.');
    } else {
      logger.info('Operation aborted by the user.');
    }
  }

  static create() {
    return new UpdateEmailPreferfencesFromMigratedData(User);
  }
}

UpdateEmailPreferfencesFromMigratedData.create().execute();
