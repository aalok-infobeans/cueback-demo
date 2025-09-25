/* eslint-disable no-await-in-loop */
/* eslint-disable no-restricted-syntax */
/* eslint-disable no-case-declarations */
const readline = require('readline');
const fs = require('fs');
const csv = require('csv-parser');
const path = require('path');

const { User } = require('../models');
const contextLogger = require('../core/logger');
const EmailService = require('../services/email/SendgridEmailByDynamicTemplate');
const Notification = require('../common/enumerations/Notification');

const logger = contextLogger.getContext('', {
  file: 'WelcomeSeriesEmailBlast',
});

const usersWhoDidNotReceiveWelcomeSeriesYetCsvPath = path.join(
  __dirname,
  '../seeders/users_who_did_not_receive_welcome_email.csv'
);

class WelcomeSeriesEmailBlast {
  constructor(user) {
    this.user = user;
  }

  async sendEmail(userData, templateID) {
    try {
      const { email } = userData;

      const emailTemplateInfo = {
        data: {},
        templateID,
        groupID: undefined, // no group id needed. Internally managing subscriptions
        previewText: '', // would be used from tempalate in sendgrid.
      };
      const from = {
        emailId: 'arnold@mystoriesmatter.com',
        senderId: 'Arnie Papp',
      };
      const emailService = new EmailService();
      await emailService.sendMailWithDynamicTemplate(
        null,
        email,
        '',
        emailTemplateInfo,
        from
      );
    } catch (error) {
      throw new Error(error);
    }
  }

  async updateWelcomeSeriesFlag(user, welcomeSeriesDay) {
    const configData = await this.user.findOne({
      where: { primary_email: user.email },
      raw: true,
      attributes: ['config'],
    });

    const { config } = configData;

    switch (welcomeSeriesDay) {
      case 'first':
        config.welcomeSeries = {
          first: true,
          second: false,
          third: false,
        };
        break;

      case 'second':
        config.welcomeSeries = {
          first: true,
          second: true,
          third: false,
        };
        break;

      case 'third':
        config.welcomeSeries = {
          first: true,
          second: true,
          third: true,
        };
        break;

      default:
        throw new Error(`Unknown day of welcome series`);
    }

    const response = await this.user.update(
      {
        config,
      },
      {
        where: { primary_email: user.email },
        silent: true,
      }
    );

    logger.info(
      `Updated ${user.email} config with ${welcomeSeriesDay} day's mail sent successfully`
    );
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

  async execute(welcomeSeriesDay) {
    logger.info(
      `Reading all the users who have not received the welcome series email yet`
    );
    const usersWhoDidNotReceiveWelcomeSeriesYet = await this.readCSV(
      usersWhoDidNotReceiveWelcomeSeriesYetCsvPath
    );
    const proceed = await this.promptUserForConfirmation(
      usersWhoDidNotReceiveWelcomeSeriesYet.length
    );

    let templateID;
    switch (welcomeSeriesDay) {
      case 'first':
        templateID = Notification.WelcomeSeriesMail1;
        break;

      case 'second':
        const templates = [
          Notification.WelcomeSeriesMail2VersionA,
          Notification.WelcomeSeriesMail2VersionB,
        ];

        const randomIndex = Math.floor(Math.random() * templates.length);
        templateID = templates[randomIndex];
        break;

      case 'third':
        templateID = Notification.WelcomeSeriesMail3;
        break;

      default:
        throw new Error(`Unknown day of the welcome series`);
    }

    if (proceed) {
      for (const user of usersWhoDidNotReceiveWelcomeSeriesYet) {
        try {
          logger.info(
            `Sending ${welcomeSeriesDay} welcome series mail to ${user.email}`
          );
          await this.sendEmail({ email: user.email }, templateID);
          logger.info(
            `Sent ${welcomeSeriesDay} welcome series mail successfully to ${user.email}`
          );
          logger.info(
            `Updating ${user.email} config with ${welcomeSeriesDay} day's mail sent`
          );
          await this.updateWelcomeSeriesFlag(user, welcomeSeriesDay);
        } catch (error) {
          logger.info(
            `Error occured while sending the mail to ${user.email} : ${error.message}`
          );
        }
      }
    } else {
      logger.info('Operation aborted by the user');
    }
  }

  static create() {
    return new WelcomeSeriesEmailBlast(User);
  }
}

const welcomeSeriesDay = process.argv[2];
if (!welcomeSeriesDay) {
  logger.error(
    'Please provide the welcomeSeriesDay as a command-line argument (first/second/third).'
  );
  process.exit(1);
}
const instance = WelcomeSeriesEmailBlast.create();
instance.execute(welcomeSeriesDay);
