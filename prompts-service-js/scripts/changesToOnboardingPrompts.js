/* eslint-disable no-await-in-loop */
/* eslint-disable no-restricted-syntax */
const { Op } = require('sequelize');
const { Prompt, Subprompt } = require('../models');
const contextLogger = require('../core/logger');

const logger = contextLogger.getContext('', {
  file: 'ChangesToOnboardingPrompts.js',
});
const onboardingSeedData = {
  142127: {
    subPrompts: [
      `If you could give your younger self a roadmap for achieving success and happiness, what steps or suggestions would you include, and why?`,
      `Is there a challenge you avoided or an opportunity missed that you think differently about now? What would you tell your younger self about it?`,
      `Reflect on your friendships, family connections, and romantic relationships. What insights would you share with your younger self?`,
      `What is something that bothered you when you were young, but doesn't now; what has changed?`,
      `Share a financial decision that impacted your life, and, if applicable, what you would have done differently in hindsight.`,
    ],
    promptQuestion: `What advice would you give your younger self, and why?`,
    memoryTitle: `Advice I would give my younger self…`,
    age: 18,
  },
  148052: {
    subPrompts: [
      `Is there a specific person, place, or moment that a certain song takes you back to? Describe it and what it reminds you of.`,
      `Were there any artists or bands that were particularly influential during your youth? How did their music impact your musical tastes and memories?`,
      `Was there a song that you and your friends considered "your song"? What memories are attached to it?`,
      `Write about the ways you’ve enjoyed music, and how that has changed over the years- from radio, cassette tape, cartridges, CDs, Walkman, concerts, digital streaming, and more!`,
      `Reflect on how your musical tastes have changed. Are there any songs, artists, or music genres that you didn’t appreciate then, but do now. What changed your perception?`,
    ],
    promptQuestion: `What song(s) reminds you of your teenage years, and why?`,
    memoryTitle: `Songs that remind me of my teenage years`,
    age: 14,
  },
  8172: {
    subPrompts: [
      `Where and when did you go, and what made you choose that destination?`,
      `Describe the people, location, or objects captured in the photo, and what made the trip special.`,
      `Are there any local customs, traditions, people, or landmarks that stood out to you? If so, what did you think then, and how do you view them now?`,
      `Talk about any surprises or unexpected experiences that you remember from this trip.`,
      `Reflect on how travel has changed or reinforced your perspective about the world or yourself.`,
    ],
    promptQuestion: `What is a memory you have of a beautiful place you've visited?`,
    memoryTitle: `A memory of a beautiful place`,
    age: 20,
  },
  142130: {
    subPrompts: [
      `What is a goal you hope your future self will achieve, and why is it important to you?`,
      `When do you hope to achieve this goal, and what actions and steps do you plan to take? What milestones will you use to track your progress?`,
      `Reflect on the kind of person you aspire to become and the qualities you wish to develop as you work toward achieving your goal.`,
      `What challenges or obstacles might stand in your way, and how do you plan to overcome them?`,
      `What steps have you already taken toward achieving this goal?`,
    ],
    promptQuestion: `Write a letter to your future self about your hopes and dreams, and how you plan to achieve them.`,
    memoryTitle: `A letter to my future self`,
    age: 24,
  },
  2039: {
    subPrompts: [
      `If you remember a specific historical event, describe what it was, where you were when you first heard about it, and your immediate reaction.`,
      `If you choose to write about a significant cultural shift you have experienced, describe the societal changes it brought about, such as shifts in music, fashion, or people’s attitudes.`,
      `Reflect on your personal experiences during that time period. How was your life or worldview shaped by it?`,
      `What’s something the younger generation might not know about this event or time period and its impact on your generation?`,
      `Reflect on how your younger self felt during that event or time period and compare it to how your older self feels about it now.`,
    ],
    promptQuestion: `What historical event or cultural shifts do you think defined your generation, and why?`,
    memoryTitle: `A historical event that defined my generation`,
    age: 16,
  },
  3420: {
    subPrompts: [
      `Describe a special toy you had as a child. Who gave it to you and what made it special?`,
      `Were there any specific toys, fads, or crazes that you actively participated in when you were young?`,
      `Describe a fad that became a social phenomenon among your peers. Were there any fads or toys that seemed unusual to you?`,
      `Which activities, ranging from board games and indoor games like Charades to outdoor activities, do you continue to enjoy with your friends, children, or grandchildren? Why do you still enjoy those particular activities?`,
      `Reflect on how play has changed from your childhood to that of your children or grandchildren. Which games or fads are no longer popular? Did you play outside more than today’s kids, and how did that impact your childhood versus theirs?`,
    ],
    promptQuestion: `What were some memorable fads or toys from when you were young?`,
    memoryTitle: `Memorable fads and toys of my childhood`,
    age: 12,
  },
  3421: {
    subPrompts: [
      `What happened, where and when did it occur, who else was there, and what were their reactions?`,
      `Was this a situation where something went hilariously wrong? What were the unexpected outcomes?`,
      `Did this funny event happen at a particularly serious or inappropriate time? How did that add to the humor?`,
      `Did this funny incident lead to any inside jokes among you and your friends or family?`,
      `Reflect on why this story has remained funny to you over time.`,
    ],
    promptQuestion: `Share a funny story from your past that you still laugh about.`,
    memoryTitle: `A funny story I still laugh about`,
    age: 22,
  },
};

class ChangesToOnboardingPrompts {
  constructor(prompt, subprompt) {
    this.prompt = prompt;
    this.subprompt = subprompt;
  }

  async updatePromptsAndCreateSubprompts(seedData) {
    for (const [oldSequentialId, data] of Object.entries(seedData)) {
      try {
        // Find the prompt with the old_sequential_id
        const prompt = await this.prompt.findOne({
          where: { old_sequential_id: oldSequentialId },
        });

        if (prompt) {
          // Update the prompt with the new data
          await prompt.update({
            prompt_question: data.promptQuestion,
            memory_title: data.memoryTitle,
            is_onboarding_prompt: true,
            onboarding_prompt_age: data.age,
          });

          // Retrieve the updated prompt id
          const parentPromptId = prompt.id;

          // Create subprompt entries for each subprompt
          for (const question of data.subPrompts) {
            await this.subprompt.create({
              parent_prompt_id: parentPromptId,
              subprompt_question: question,
            });
          }

          logger.info(
            `Subprompts for prompt with old_sequential_id ${oldSequentialId} created.`
          );
        } else {
          logger.error(
            `Prompt with old_sequential_id ${oldSequentialId} not found.`
          );
        }
      } catch (error) {
        logger.error(
          `Error updating prompt or creating subprompts with old_sequential_id ${oldSequentialId}: ${error.message}`
        );
      }
    }
  }

  async execute() {
    try {
      logger.info('Starting to update onboarding prompts...');

      // need to apply copy changes to the prompts with old_sequential_ids
      // 142127, 148052, 8172, 142130, 2039, 3420, 3421
      await this.updatePromptsAndCreateSubprompts(onboardingSeedData);
      logger.info('Successfully updated onboarding prompts.');
    } catch (error) {
      logger.error('Error updating onboarding prompts.');
      logger.error(error);
    }
  }

  static create() {
    const service = new ChangesToOnboardingPrompts(Prompt, Subprompt);
    return service;
  }
}

const instance = ChangesToOnboardingPrompts.create();
instance.execute();
