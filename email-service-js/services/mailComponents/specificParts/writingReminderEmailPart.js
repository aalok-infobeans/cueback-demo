const { Op } = require('sequelize');
const EmailPart = require('../emailPart');
const {
  fetchRandomPromptsForWritingReminder,
  promptCategoryBannerUrls,
  promptCategoryEmojiUrls,
  firstWritingReminders,
  fetchPromptFromPromptID,
} = require('../../../core/promptUtils');
const writingReminderHtmlSinglePromptV1 = require('./html/writingReminders/writingReminderSinglePromptV1HTML');
const writingReminderHtmlSinglePromptV2 = require('./html/writingReminders/writingReminderSinglePromptV2HTML');
const writingReminderHtmlMultiplePromptV1 = require('./html/writingReminders/writingReminderMultiplePromptV1HTML');
const writingReminderHtmlMultiplePromptV2 = require('./html/writingReminders/writingReminderMultiplePromptV2HTML');
const EmailPartType = require('../../../common/enumerations/EmailPartType');
const { envData } = require('../../../config/config');
const { encodeSequenceIDToHashID } = require('../../../core/hashidUtils');
const { SentEmailHistory } = require('../../../models/usermodels');

const { WEBAPP_BASE_URL } = envData;

class WritingReminderEmailPart extends EmailPart {
  constructor(user) {
    super();
    this.user = user;
  }

  async render() {
    const versions = [
      'singlePromptV1',
      'singlePromptV2',
      // switching off multiple prompts for now
      // 'multiplePromptV1',
      // 'multiplePromptV2',
    ];
    const versionType = versions[Math.floor(Math.random() * versions.length)];
    let promptOfTheDay;
    let promptUrl;
    let updatedHtml;
    let prompts = [];

    // check how many writing reminders has user received so far.
    const { cognitoUid } = this.user.userDetails;
    const totalWritingRemindersSent = await SentEmailHistory.count({
      where: {
        user_id: cognitoUid,
        sent_mail_type: {
          [Op.like]: '%WR%',
        },
      },
    });

    let promptId;
    if (
      totalWritingRemindersSent === 0 ||
      (totalWritingRemindersSent &&
        totalWritingRemindersSent < firstWritingReminders.length)
    ) {
      const promptOfTheDayID = firstWritingReminders[totalWritingRemindersSent];
      promptId = promptOfTheDayID;
      // For Robert user, will remove it
      promptOfTheDay = await fetchPromptFromPromptID(promptOfTheDayID);
    }
    switch (versionType) {
      case 'singlePromptV1': {
        if (!promptOfTheDay) {
          [promptOfTheDay] = await fetchRandomPromptsForWritingReminder(-1, 1);
        }
        promptId = promptOfTheDay.id;
        promptUrl = `${WEBAPP_BASE_URL}/memories/create?prompt=${encodeSequenceIDToHashID(
          promptOfTheDay.id
        )}`;
        updatedHtml = writingReminderHtmlSinglePromptV1
          .replace('{{promptQuestion}}', promptOfTheDay.prompt_question)
          .replace('{{promptUrl}}', promptUrl)
          .replace('{{promptImage}}', promptOfTheDay.image);
        break;
      }
      case 'singlePromptV2': {
        if (!promptOfTheDay) {
          [promptOfTheDay] = await fetchRandomPromptsForWritingReminder(-1, 1);
        }
        promptId = promptOfTheDay.id;
        promptUrl = `${WEBAPP_BASE_URL}/memories/create?prompt=${encodeSequenceIDToHashID(
          promptOfTheDay.id
        )}`;
        updatedHtml = writingReminderHtmlSinglePromptV2
          .replaceAll('{{promptImage}}', promptOfTheDay.image)
          .replaceAll('{{promptQuestion}}', promptOfTheDay.prompt_question)
          .replaceAll('{{promptUrl}}', promptUrl);
        break;
      }
      case 'multiplePromptV1': {
        const randomIndex1 = Math.floor(Math.random() * 10); // Assuming there are 6 categories
        prompts = await fetchRandomPromptsForWritingReminder(randomIndex1, 3);
        // const promptIds = prompts.map((prompt) => prompt.id);  // promt Id save in db change if need in future
        const categoryBannerImage = promptCategoryBannerUrls[randomIndex1];
        updatedHtml = writingReminderHtmlMultiplePromptV1;
        updatedHtml = updatedHtml.replace(
          `{{categoryBannerImage}}`,
          categoryBannerImage
        );
        prompts.forEach((prompt, idx) => {
          promptUrl = `${WEBAPP_BASE_URL}/memories/create?prompt=${encodeSequenceIDToHashID(
            prompt.id
          )}`;
          updatedHtml = updatedHtml
            .replace(`{{promptImage${idx + 1}}}`, prompt.image)
            .replace(`{{promptQuestion${idx + 1}}}`, prompt.prompt_question)
            .replace(`{{promptUrl${idx + 1}}}`, promptUrl);
        });
        break;
      }
      case 'multiplePromptV2': {
        const randomIndex1 = Math.floor(Math.random() * 10);

        // make sure the randomIndexes are different.
        let randomIndex2;
        do {
          randomIndex2 = Math.floor(Math.random() * 10);
        } while (randomIndex1 === randomIndex2);

        const categoryEmoji1 = promptCategoryEmojiUrls[randomIndex1];
        const categoryEmoji2 = promptCategoryEmojiUrls[randomIndex2];
        const [prompt1] = await fetchRandomPromptsForWritingReminder(
          randomIndex1,
          1
        );
        prompt1.promptUrl = `${WEBAPP_BASE_URL}/memories/create?prompt=${encodeSequenceIDToHashID(
          prompt1.id
        )}`;
        const [prompt2] = await fetchRandomPromptsForWritingReminder(
          randomIndex2,
          1
        );
        prompt2.promptUrl = `${WEBAPP_BASE_URL}/memories/create?prompt=${encodeSequenceIDToHashID(
          prompt2.id
        )}`;
        updatedHtml = writingReminderHtmlMultiplePromptV2;
        updatedHtml = updatedHtml.replace(`{{categoryEmoji1}}`, categoryEmoji1);
        updatedHtml = updatedHtml.replace(
          `{{promptQuestion1}}`,
          prompt1.prompt_question
        );
        updatedHtml = updatedHtml.replace(`{{promptUrl1}}`, prompt1.promptUrl);
        updatedHtml = updatedHtml.replace(`{{categoryEmoji2}}`, categoryEmoji2);
        updatedHtml = updatedHtml.replace(
          `{{promptQuestion2}}`,
          prompt2.prompt_question
        );
        updatedHtml = updatedHtml.replace(`{{promptUrl2}}`, prompt2.promptUrl);
        break;
      }
      default:
        throw new Error('Invalid version type');
    }

    const partDetails = {
      content: updatedHtml,
      type: EmailPartType.WRITING_REMINDER_PART,
      promptId,
    };
    return partDetails;
  }
}

module.exports = WritingReminderEmailPart;
