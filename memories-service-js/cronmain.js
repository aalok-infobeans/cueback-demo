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
  // cacheMemoryFeedCron cron runs every 15 minute
  logger.info(`Cron Started`);
  new CronJob(
    '00 */5 * * * *',
    function () {
      spawn(process.execPath, ['./crons/cacheMemoryFeedCron.js'], {
        stdio: 'inherit',
      });
    },
    null,
    true,
    null
  );

  // cacheMemoryFeedCron cron runs every 24 hour
  new CronJob(
    '00 00 */24 * * *',
    function () {
      spawn(
        process.execPath,
        ['./crons/cacheMemoryFeedForInactiveUserCron.js'],
        {
          stdio: 'inherit',
        }
      );
    },
    null,
    true,
    null
  );

  // update memory content with permanent urls every 10 Minute
  new CronJob(
    '00 */10 * * * *',
    function () {
      spawn(process.execPath, ['./crons/processMediaCron.js'], {
        stdio: 'inherit',
      });
    },
    null,
    true,
    null
  );

  // Delete memory permanently every 6 hours
  new CronJob(
    '00 00 */6 * * *',
    function () {
      spawn(process.execPath, ['./crons/deleteMemoryPermanentlyCron.js'], {
        stdio: 'inherit',
      });
    },
    null,
    true,
    null
  );
}

module.exports = { executeCron };
