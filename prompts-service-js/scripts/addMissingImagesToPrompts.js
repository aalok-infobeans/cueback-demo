/* eslint-disable no-await-in-loop */
/* eslint-disable no-restricted-syntax */
const fs = require('fs');
const csv = require('csv-parser');
const path = require('path');
const { Prompt } = require('../models');
const contextLogger = require('../core/logger');

const csvFilePath = path.join(
  __dirname,
  '../seeders/prompts_that_need_images.csv'
);

const logger = contextLogger.getContext('', {
  file: 'AddMissingImagesToPrompts.js',
});

class AddMissingImagesToPrompts {
  constructor(prompt) {
    this.prompt = prompt;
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

  async seedData() {
    let totalPromptsUpdated = 0;
    const promptsData = await this.readCSV(csvFilePath);
    const promptsFailedToUpdate = [];

    for (const prompt of promptsData) {
      try {
        const [affectedRows] = await this.prompt.update(
          {
            image: prompt.image,
          },
          {
            where: {
              prompt_question: prompt.Prompt,
            },
          }
        );

        if (affectedRows > 0) {
          logger.info(
            `Successfully updated image for prompt: ${prompt.Prompt}. Rows affected: ${affectedRows}`
          );
          totalPromptsUpdated += 1;
        } else {
          logger.error(
            `No rows updated for prompt: ${prompt.Prompt}. It may not exist.`
          );
          promptsFailedToUpdate.push(prompt.Prompt);
        }
      } catch (error) {
        logger.error(`Error updating image for prompt: ${prompt.Prompt}`);
        logger.error(error.message);
        promptsFailedToUpdate.push(prompt.Prompt);
      }
    }

    logger.info(`Total images to be inserted : ${promptsData.length}`);
    logger.info(`Total successful images update: ${totalPromptsUpdated}`);
    logger.info(`Failed prompts: `);
    promptsFailedToUpdate.forEach((prompt) => logger.info(prompt));
  }

  static create() {
    return new AddMissingImagesToPrompts(Prompt);
  }
}

const instance = AddMissingImagesToPrompts.create();
instance.seedData();
