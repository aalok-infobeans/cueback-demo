const Sequelize = require('sequelize');
const { Prompt } = require('../models/promptsmodels');

const { Op } = Sequelize;

// Hardcoded lists
const promptCategoriesIds = [1, 2, 3, 6, 10, 13, 15, 17, 20, 22];
const promptsIds = [
  [3, 10, 13, 17, 18, 19],
  [27, 13], // padded
  [2, 20, 22],
  [15, 24, 3], // padded
  [17, 3, 10], // padded
  [3, 19, 22, 23],
  [3, 19, 22, 23], // padded
  [2, 13, 27],
  [15, 24, 3], // padded
  [18, 19, 22], // padded
];

const firstWritingReminders = [977, 224, 19, 18, 13];

const promptCategoryBannerUrls = [
  'https://mystoriesmatter-prod-public-media.s3.amazonaws.com/email-template-images/writing-reminder-assets/category-banners/reminisce%2Bgeneral.png',
  'https://mystoriesmatter-prod-public-media.s3.amazonaws.com/email-template-images/writing-reminder-assets/category-banners/inspire.png',
  'https://mystoriesmatter-prod-public-media.s3.amazonaws.com/email-template-images/writing-reminder-assets/category-banners/reflect.png',
  'https://mystoriesmatter-prod-public-media.s3.amazonaws.com/email-template-images/writing-reminder-assets/category-banners/create.png',
  'https://mystoriesmatter-prod-public-media.s3.amazonaws.com/email-template-images/writing-reminder-assets/category-banners/college.png',
  'https://mystoriesmatter-prod-public-media.s3.amazonaws.com/email-template-images/writing-reminder-assets/category-banners/reminisce%2Bgeneral.png',
  'https://mystoriesmatter-prod-public-media.s3.amazonaws.com/email-template-images/writing-reminder-assets/category-banners/historical-events.png',
  'https://mystoriesmatter-prod-public-media.s3.amazonaws.com/email-template-images/writing-reminder-assets/category-banners/life-reflection.png',
  'https://mystoriesmatter-prod-public-media.s3.amazonaws.com/email-template-images/writing-reminder-assets/category-banners/travel.png',
  'https://mystoriesmatter-prod-public-media.s3.amazonaws.com/email-template-images/writing-reminder-assets/category-banners/childhood.png',
];

const promptCategoryEmojiUrls = [
  'https://mystoriesmatter-prod-public-media.s3.amazonaws.com/email-template-images/writing-reminder-assets/category-emojis/reminisce%2Bgeneral-prompt-emoji.png',
  'https://mystoriesmatter-prod-public-media.s3.amazonaws.com/email-template-images/writing-reminder-assets/category-emojis/inspire-prompt-emoji.png',
  'https://mystoriesmatter-prod-public-media.s3.amazonaws.com/email-template-images/writing-reminder-assets/category-emojis/reflect-prompt-emoji.png',
  'https://mystoriesmatter-prod-public-media.s3.amazonaws.com/email-template-images/writing-reminder-assets/category-emojis/create-prompt-emoji.png',
  'https://mystoriesmatter-prod-public-media.s3.amazonaws.com/email-template-images/writing-reminder-assets/category-emojis/college-prompt-emoji.png',
  'https://mystoriesmatter-prod-public-media.s3.amazonaws.com/email-template-images/writing-reminder-assets/category-emojis/reminisce%2Bgeneral-prompt-emoji.png',
  'https://mystoriesmatter-prod-public-media.s3.amazonaws.com/email-template-images/writing-reminder-assets/category-emojis/historical-events-prompt-emoji.png',
  'https://mystoriesmatter-prod-public-media.s3.amazonaws.com/email-template-images/writing-reminder-assets/category-emojis/life-reflection-prompt-emoji.png',
  'https://mystoriesmatter-prod-public-media.s3.amazonaws.com/email-template-images/writing-reminder-assets/category-emojis/travel-prompt-emoji.png',
  'https://mystoriesmatter-prod-public-media.s3.amazonaws.com/email-template-images/writing-reminder-assets/category-emojis/childhood-prompt-emoji.png',
];

async function fetchRandomPromptsForWritingReminder(index, count) {
  try {
    let selectedPromptsIds;
    if (index === -1) {
      // Flatten the array and select any random prompts across all categories
      selectedPromptsIds = promptsIds.flat();
    } else {
      // Select prompts based on the index of the category
      selectedPromptsIds = promptsIds[index];
    }

    // Fetch random prompts based on selected IDs
    const randomPrompts = await Prompt.findAll({
      where: {
        id: {
          [Op.in]: selectedPromptsIds,
        },
      },
      order: Sequelize.literal('RAND()'),
      limit: count,
      attributes: ['id', 'prompt_question', 'image'],
    });

    return randomPrompts;
  } catch (error) {
    throw new Error(`Error occurred in fetchRandomPrompts: ${error.message}`);
  }
}

async function fetchPromptFromPromptID(id) {
  const prompt = await Prompt.findOne({
    where: {
      id,
    },
    attributes: ['id', 'prompt_question', 'image'],
  });
  return prompt;
}

module.exports = {
  fetchRandomPromptsForWritingReminder,
  promptCategoriesIds,
  promptCategoryBannerUrls,
  promptCategoryEmojiUrls,
  promptsIds,
  firstWritingReminders,
  fetchPromptFromPromptID,
};
