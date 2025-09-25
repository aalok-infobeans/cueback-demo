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

  // delete user data for all users marked for deletion in last 24 hours
  new CronJob(
    '00 07 * * *', // run at 07:00 UTC (midnight PDT)
    function () {
      spawn(process.execPath, ['./crons/deleteUserDataMarkedForDeletionCron'], {
        stdio: 'inherit',
      });
    },
    null,
    true,
    null
  );

  // sendFeedbackEmailCron - to migrated users who logged in recently after migration - cron runs daily every hour
  new CronJob(
    '00 00 * * * *', // run at every hour
    function () {
      spawn(process.execPath, ['./crons/sendFeedbackEmailCron'], {
        stdio: 'inherit',
      });
    },
    null,
    true,
    null
  );

  // // run this cron job every 5 minutes - resends activation mail reminders
  new CronJob(
    '*/5 * * * *', // run every 5 minutes
    function () {
      spawn(process.execPath, ['./crons/resendAccountActivationMail.js'], {
        stdio: 'inherit',
      });
    },
    null,
    true,
    null
  );

  // Daily mail cron runs at 7th minute of every hour
  // delaying it by some time to avoid overlap with other crons
  new CronJob(
    '00 07 * * * *', // run at every hour
    function () {
      spawn(process.execPath, ['./crons/dailyMailCron.js'], {
        stdio: 'inherit',
      });
    },
    null,
    true,
    null
  );

  // Cron to read mails sent to emailmemories@mystoriesmatter.com
  // runs every 15 mins
  new CronJob(
    '*/15 * * * *', // run every 15 minutes
    function () {
      spawn(process.execPath, ['./crons/memoryFromMailCron.js'], {
        stdio: 'inherit',
      });
    },
    null,
    true,
    null
  );

  // Summer update email cron
  // Runs at 30 min mark of every hour
  // new CronJob(
  //   '00 30 * * * *', // run at every hour
  //   function () {
  //     spawn(process.execPath, ['./crons/SummerUpdateEmailCron.js'], {
  //       stdio: 'inherit',
  //     });
  //   },
  //   null,
  //   true,
  //   null
  // );

  // writingReminderOnceAWeekCron cron runs every once a week
  // logger.info(`Cron Started`);
  // new CronJob(
  //   '0 0 16 * * 0', // run at 08:00 AM PST on every Sunday
  //   function () {
  //     spawn(process.execPath, ['./crons/writingReminderOnceAWeekCron.js'], {
  //       stdio: 'inherit',
  //     });
  //   },
  //   null,
  //   true,
  //   null
  // );

  // writingReminderBiWeeklyCron cron runs Bi-weekly
  // new CronJob(
  //   '0 0 16 * * 0,3', // run at 08:00 AM PST every Sunday and Wednesday
  //   function () {
  //     spawn(process.execPath, ['./crons/writingReminderBiWeeklyCron.js'], {
  //       stdio: 'inherit',
  //     });
  //   },
  //   null,
  //   true,
  //   null
  // );

  // writingReminderFourTimesAWeekCron cron runs four times a week
  // new CronJob(
  //   '0 0 16 * * 0,2,4,6', // run at 08:00 AM PST on Sundays, Tuesdays, Thursdays, and Saturdays
  //   function () {
  //     spawn(
  //       process.execPath,
  //       ['./crons/writingReminderFourTimesAWeekCron.js'],
  //       {
  //         stdio: 'inherit',
  //       }
  //     );
  //   },
  //   null,
  //   true,
  //   null
  // );

  // writingReminderDailyCron cron runs daily
  // new CronJob(
  //   '0 0 16 * * *', // run at 08:00 AM PST daily
  //   function () {
  //     spawn(process.execPath, ['./crons/writingReminderDailyCron.js'], {
  //       stdio: 'inherit',
  //     });
  //   },
  //   null,
  //   true,
  //   null
  // );

  // promptRecommendationCron cron once a week, monday 8 AM PST
  // new CronJob(
  //   '0 0 16 * * 1', // run at 16:00:00 UTC every Monday (8 AM PST)
  //   function () {
  //     spawn(process.execPath, ['./crons/promptRecommendationCron.js'], {
  //       stdio: 'inherit',
  //     });
  //   },
  //   null,
  //   true,
  //   null
  // );

  // writingReminderForStarterEmailCron cron runs daily every hour
  // new CronJob(
  //   '00 00 * * * *', // run at every hour
  //   function () {
  //     spawn(
  //       process.execPath,
  //       ['./crons/writingReminderForStarterEmailCron.js'],
  //       {
  //         stdio: 'inherit',
  //       }
  //     );
  //   },
  //   null,
  //   true,
  //   null
  // );

  // flexible schedule cron
  // new CronJob(
  //   '*/30 * * * *', // run every half hour
  //   function () {
  //     spawn(
  //       process.execPath,
  //       ['./crons/writingReminderFlexibleScheduleCron.js'],
  //       {
  //         stdio: 'inherit',
  //       }
  //     );
  //   },
  //   null,
  //   true,
  //   null
  // );

  //  getAndSetUnsubscribeUserConfig cron runs daily every hour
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

  // dailySummaryOfCommentAndReply cron runs daily every day
  // new CronJob(
  //   '00 */30 * * * *', // run at every hour
  //   function () {
  //     spawn(process.execPath, ['./crons/dailySummaryOfCommentAndReply'], {
  //       stdio: 'inherit',
  //     });
  //   },
  //   null,
  //   true,
  //   null
  // );

  // new user survey email cron should run every 5 minutes

  // new CronJob(
  //   '*/5 * * * *', // run every 5 minutes
  //   function () {
  //     spawn(process.execPath, ['./crons/newUserSurveyEmailCron.js'], {
  //       stdio: 'inherit',
  //     });
  //   },
  //   null,
  //   true,
  //   null
  // );

  // send2024KickOffEmailCron or recap email cron run every half hour
  // new CronJob(
  //   '*/30 * * * *', // run every half hour
  //   function () {
  //     spawn(process.execPath, ['./crons/send2024KickOffEmailCron.js'], {
  //       stdio: 'inherit',
  //     });
  //   },
  //   null,
  //   true,
  //   null
  // );
}

module.exports = { executeCron };
