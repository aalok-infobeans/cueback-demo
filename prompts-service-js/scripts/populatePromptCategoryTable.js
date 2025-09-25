/* eslint-disable no-restricted-syntax */
const { Prompt, Category, PromptCategory } = require('../models');
const contextLogger = require('../core/logger');

const logger = contextLogger.getContext('', {
  file: 'PopulatePromptCategoryTable.js',
});

/*
 * The command to run this script is
 *  'node ./scripts/PopulatePromptCategoryTable.js'
 */
class PopulatePromptCategoryTable {
  constructor(prompt, category, promptCategory) {
    this.prompt = prompt;
    this.category = category;
    this.promptCategory = promptCategory;
  }

  async execute() {
    try {
      logger.info('Starting to populate prompt_category table...');

      // get all prompts and all categories.
      const prompts = await this.prompt.findAll({ raw: true });
      const categories = await this.category.findAll({ raw: true });

      logger.info(
        `Found ${prompts.length} prompts and ${categories.length} categories.`
      );

      const promptCategoryData = [];

      for (const prompt of prompts) {
        const categoryId = prompt.category_id;
        const oldCategoryName = prompt.old_category;

        // Find the oldCategory object from categories array
        const oldCategory = categories.find(
          (category) => category.name === oldCategoryName
        );

        // If categoryId exists, add an entry to promptCategoryData
        if (categoryId) {
          promptCategoryData.push({
            prompt_id: prompt.id,
            category_id: categoryId,
          });
        }

        // If oldCategory exists and its id is different from categoryId, add an entry to promptCategoryData
        if (oldCategory && oldCategory.id !== categoryId) {
          promptCategoryData.push({
            prompt_id: prompt.id,
            category_id: oldCategory.id,
          });
        }
      }

      await this.promptCategory.bulkCreate(promptCategoryData);

      logger.info(
        `Successfully inserted ${promptCategoryData.length} entries into the prompt_category table.`
      );
    } catch (error) {
      logger.error('Error populating prompt_category table:', error.message);
    }
  }

  static create() {
    const service = new PopulatePromptCategoryTable(
      Prompt,
      Category,
      PromptCategory
    );
    return service;
  }
}

const instance = PopulatePromptCategoryTable.create();
instance.execute();
