/* eslint-disable no-restricted-syntax */
/* eslint-disable no-await-in-loop */
const { Op, Sequelize } = require('sequelize');
const { User } = require('../../models');
const contextLogger = require('../../core/logger');
const EmailTemplateEnum = require('../../common/enumerations/EmailTemplateEnum');
const EmailService = require('../email/SendgridEmailByDynamicTemplate');
const { mapUserConfigData } = require('../../core/usersUtils');
const { callPromptService } = require('../../core/serviceCallUtils');
const AppType = require('../../common/enumerations/AppType');
const Platform = require('../../common/enumerations/PlatformType');
const Notification = require('../../common/enumerations/Notification');
const { envData } = require('../../config/config');

const {
  INTERNAL_CALL_USERNAME,
  INTERNAL_CALL_PASSWORD,
  WEBAPP_BASE_URL,
  PROMPT_RECOMMENDATION_COUNT,
  PROMPT_RECOMMENDATION_UNSUBSCRIBE_GROUP_ID,
} = envData;

const logger = contextLogger.getContext('', {
  file: 'PromptRecommendationService.js',
});

module.exports = class PromptRecommendationService {
  constructor(user, emailService) {
    this.user = user;
    this.emailService = emailService;
  }

  async fetchUserWithNotificationFrequency() {
    try {
      const response = await this.user.findAll({
        where: {
          where: {
            [Op.and]: [
              Sequelize.literal(
                `JSON_EXTRACT(JSON_UNQUOTE(config), '$.promptRecommendation') = true`
              ),
            ],
          },
        },
        attributes: [
          'id',
          'first_name',
          'last_name',
          'primary_email',
          'config',
        ],
        raw: true,
      });
      return response;
    } catch (error) {
      logger.error(
        'Error occurred in the fetchUserWithNotificationFrequency ::'
      );
      logger.error(error.stack);
      throw error;
    }
  }

  async sendEmail(
    emailTemplate,
    templateID,
    groupID,
    name,
    primaryEmail,
    promptsObject
  ) {
    try {
      const emailTemplateInfo = {
        template: emailTemplate,
        firstName: name,
        email: primaryEmail,
        templateID,
        groupID,
        data: promptsObject,
      };
      await this.emailService.sendMailWithDynamicTemplate(
        name,
        primaryEmail,
        'Prompt Recommendation email', // instead of this subject line, sendgrid template subject line is in use.
        emailTemplateInfo
      );
      return true;
    } catch (error) {
      logger.error(
        'Error occurred in the sendEmail of PromptRecommendationService ::'
      );
      logger.error(error.stack);
      throw error;
    }
  }

  mapresponseDate(prompts) {
    const promptsObject = prompts.map((item) => ({
      promptID: item.promptID,
      promptQuestion: item.promptQuestion,
      image: item.image,
      url: `${WEBAPP_BASE_URL}/memories/create?prompt=${item.promptID}`,
    }));
    return promptsObject;
  }

  async execute() {
    try {
      let emailTemplate;
      let templateID;
      let groupID;
      const getPromptEndPoint = `/v1/prompts/recommended/${PROMPT_RECOMMENDATION_COUNT}`;
      const userResponseData = await this.fetchUserWithNotificationFrequency();
      if (userResponseData && userResponseData.length > 0) {
        for (const userData of userResponseData) {
          const userConfigData = mapUserConfigData(userData);
          const { firstName, email, id } = userConfigData;
          const userID = id;
          const promptResponse = await callPromptService({
            endPoint: getPromptEndPoint,
            headers: {
              username: INTERNAL_CALL_USERNAME,
              password: INTERNAL_CALL_PASSWORD,
              apptype: AppType.MicroService,
              platform: Platform.Other,
            },
            methodName: 'GET',
            requestBody: {
              userID,
            },
          });
          const promptsObject = this.mapresponseDate(promptResponse.data);
          emailTemplate = EmailTemplateEnum.PromptRecommendation;
          templateID = Notification.PromptRecommendation;
          groupID = +PROMPT_RECOMMENDATION_UNSUBSCRIBE_GROUP_ID;
          await this.sendEmail(
            emailTemplate,
            templateID,
            groupID,
            firstName,
            email,
            promptsObject
          );
        }
      }
    } catch (error) {
      logger.error(' Error occurred in the PromptRecommendationService ::');
      logger.error(error.stack);
      throw error;
    }
  }

  static create() {
    const service = new PromptRecommendationService(User, new EmailService());
    return service;
  }
};
