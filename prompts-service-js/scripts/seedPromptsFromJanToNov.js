/* eslint-disable no-await-in-loop */
/* eslint-disable no-restricted-syntax */
const fs = require('fs');
const csv = require('csv-parser');
const path = require('path');
const { Prompt, PromptCategory, Category } = require('../models');
const contextLogger = require('../core/logger');

const csvFilePath = path.join(
  __dirname,
  '../seeders/age_bound_prompts_current_system_from_jan_to_nov.csv'
);

const logger = contextLogger.getContext('', {
  file: 'ChangesToOnboardingPrompts.js',
});

class SeedPromptsFromJanToNov {
  constructor(prompt, promptCategory, category) {
    this.prompt = prompt;
    this.promptCategory = promptCategory;
    this.category = category;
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
    let totalPromptsInserted = 0;
    let totalCategoriesLinked = 0;
    const promptsData = await this.readCSV(csvFilePath);

    for (const prompt of promptsData) {
      try {
        // Insert data into the prompt table
        const newPrompt = await this.prompt.create({
          old_sequential_id: prompt.old_sequential_id,
          prompt_question: prompt.prompt_question,
          priority: prompt.priority,
          is_migrate: prompt.is_migrate === 'true',
          age_lower_bound: parseInt(prompt.age_lower_bound, 10),
          age_upper_bound: parseInt(prompt.age_upper_bound, 10),
          memory_title: prompt.default_memory_title || '',
          alternate_prompt_title: '',
          image: prompt.prompt_image || '',
          custom_keywords: '',
          prompt_of_the_week: 0,
          prompt_of_week_date: '2023-11-14 19:00:57',
        });

        logger.info(`Prompt inserted with ID: ${newPrompt.id}`);
        totalPromptsInserted += 1;

        // Handle categories
        const categories = [prompt.category1, prompt.category2];
        for (const categoryName of categories) {
          if (categoryName) {
            // Check if categoryName is not empty
            // Find or create category
            const [category, created] = await this.category.findOrCreate({
              where: { name: categoryName },
            });

            // Insert data into the prompt_category table
            await PromptCategory.create({
              prompt_id: newPrompt.id,
              category_id: category.id,
            });

            logger.info(
              `Linked Prompt ID ${newPrompt.id} with Category ID ${category.id}`
            );
            totalCategoriesLinked += 1;
          }
        }
      } catch (error) {
        logger.error('Error processing row:', prompt, error.message);
      }
    }

    logger.info(
      `Data seeding completed. Total prompts inserted: ${totalPromptsInserted}, Total categories linked: ${totalCategoriesLinked}`
    );
  }

  async execute() {
    await this.seedData();
  }

  static create() {
    return new SeedPromptsFromJanToNov(Prompt, PromptCategory, Category);
  }
}

const instance = SeedPromptsFromJanToNov.create();
instance.execute();
