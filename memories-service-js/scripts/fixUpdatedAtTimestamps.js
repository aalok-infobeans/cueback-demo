/* eslint-disable no-await-in-loop */
/* eslint-disable no-restricted-syntax */
const fs = require('fs');
const csv = require('csv-parser');
const path = require('path');
const contextLogger = require('../core/logger');
const { Memory, sequelize } = require('../models');

const csvFilePath = path.join(
  __dirname,
  '../seeders/fixed_updated_at_timestamps.csv'
);

const logger = contextLogger.getContext('', {
  file: 'FixUpdatedAtTimestamps.js',
});

class FixUpdatedAtTimestamps {
  constructor(memory) {
    this.memory = memory;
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
    let totalMemoriesUpdated = 0;
    const memoryData = await this.readCSV(csvFilePath);
    const memoriesFailedToUpdate = [];

    const query = `UPDATE memory
  SET updated_at = :updatedAt
  WHERE id = :memoryID`;
    for (const row of memoryData) {
      try {
        const updatedAt = row.updated_at;
        const memoryID = row.id;
        const [result] = await sequelize.query(query, {
          replacements: { updatedAt, memoryID },
        });

        if (result.affectedRows > 0) {
          logger.info(`Successfully updated timestamp for memory: ${row.id}.`);
          totalMemoriesUpdated += 1;
        }
      } catch (error) {
        logger.error(`Error updating date for memory: ${row.id}`);
        logger.error(error.message);
        memoriesFailedToUpdate.push(row.id);
      }
    }

    logger.info(`Total memories to be fixed : ${memoryData.length}`);
    logger.info(`Total successful memories updated: ${totalMemoriesUpdated}`);
    logger.info(`Failed to update memories: ${memoriesFailedToUpdate.length}`);
  }

  static create() {
    return new FixUpdatedAtTimestamps(Memory);
  }
}

const instance = FixUpdatedAtTimestamps.create();
instance.execute();
