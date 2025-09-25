/* eslint-disable no-await-in-loop */
/* eslint-disable no-restricted-syntax */
const fs = require('fs');
const csv = require('csv-parser');
const path = require('path');
const { Prompt } = require('../models');
const contextLogger = require('../core/logger');

const csvFilePath = path.join(
  __dirname,
  '../seeders/age_bound_prompts_current_system_till_jan.csv'
);

const logger = contextLogger.getContext('', {
  file: 'ChangesToOnboardingPrompts.js',
});

class SeedAgesToCurrentSystemPrompts {
  constructor(prompt) {
    this.prompt = prompt;
  }

  async processCSV() {
    const promises = [];

    await new Promise((resolve, reject) => {
      fs.createReadStream(csvFilePath)
        .pipe(csv())
        .on('data', (row) => {
          const updatePromise = this.prompt
            .update(
              {
                age_lower_bound: row.age_lower_bound,
                age_upper_bound: row.age_upper_bound,
              },
              {
                where: { old_sequential_id: row.old_sequential_id },
              }
            )
            .then(() => {
              logger.info(
                `Update successful for old_sequential_id: ${row.old_sequential_id}`
              );
            })
            .catch((err) => {
              logger.error(
                `Update failed for old_sequential_id: ${row.old_sequential_id}, error: ${err}`
              );
            });

          promises.push(updatePromise);
        })
        .on('end', resolve)
        .on('error', reject);
    });

    await Promise.allSettled(promises);
    logger.log('CSV processing and database update complete.');
  }

  async execute() {
    logger.log('Starting to update age bound in prompts...');
    await this.processCSV();
    logger.log('Finished updating age bound in prompts.');
  }

  static create() {
    return new SeedAgesToCurrentSystemPrompts(Prompt);
  }
}

const instance = SeedAgesToCurrentSystemPrompts.create();
instance.execute();
