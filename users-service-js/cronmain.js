/* eslint-disable no-new */
/* eslint-disable no-unused-vars */

const { CronJob } = require('cron');
// eslint-disable-next-line security/detect-child-process
const { spawn } = require('child_process');
const contextLogger = require('./core/logger');

const logger = contextLogger.getContext('', {
  file: 'cronmain.js',
});

function executeCron() {
  // Cron comes with Formula of 'Sec Min Hr Day-of-Month Month Day-of-Week'

  logger.info(`Cron Started`);

  // getAndSetUnsubscribeUserConfig cron runs daily every hour
  // new CronJob(
  //   '00 00 2 * * *', // run daily at 2AM
  //   function () {
  //     spawn(process.execPath, ['./crons/getAndSetUnsubscribeUserConfig.js'], {
  //       stdio: 'inherit',
  //     });
  //   },
  //   null,
  //   true,
  //   null
  // );

  // scan gifts for every hour and send emails to people not received the gift
  new CronJob(
    '0 * * * *', // every hour at minute 0
    function () {
      logger.info('Running gift email cron job...');
      spawn(process.execPath, ['./crons/sendEmailToGiftRecipientsCron.js'], {
        stdio: 'inherit',
      });
    },
    null,
    true,
    null
  );

  // Update writing reminder for book purchase user
  new CronJob(
    '0 0 * * *', // Runs evry day of 12 AM
    function () {
      logger.info('Running  UpdateWritingReminderForBookUserCron job...');
      spawn(
        process.execPath,
        ['./crons/UpdateWritingReminderForBookUserCron.js'],
        {
          stdio: 'inherit',
        }
      );
    },
    null,
    true,
    null
  );
}

module.exports = { executeCron };
