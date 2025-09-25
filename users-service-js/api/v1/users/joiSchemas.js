const Joi = require('joi');
const joiEnglishMessages = require('../../../services/locales/en/joi');
const joiSpanishMessages = require('../../../services/locales/es/joi');
const joiJapaneseMessages = require('../../../services/locales/ja/joi');
const WritingRemindersFrequency = require('../../../common/enumerations/WritingRemindersFrequency');
const NotificationType = require('../../../common/enumerations/NotificationType');
const EmailPartType = require('../../../common/enumerations/EmailPartType');

const customJoi = Joi.defaults((schema) =>
  schema.options({
    messages: {
      es: joiSpanishMessages,
      en: joiEnglishMessages,
      ja: joiJapaneseMessages,
    },
  })
);
const schemas = {
  EditUserProfileSchema: customJoi.object().keys({
    email: customJoi.string().trim().email().required(),
    firstName: customJoi
      .string()
      .trim()
      .regex(
        /^[^±!@£$%^&*_+§¡€#¢§¶•ªº«\\/<>?:;|=.,\d]{1,50}$/,
        'Numbers, empty spaces and special characters are not allowed'
      )
      .max(50),
    lastName: customJoi
      .string()
      .trim()
      .regex(
        /^[^±!@£$%^&*_+§¡€#¢§¶•ªº«\\/<>?:;|=.,\d]{1,50}$/,
        'Numbers, empty spaces and special characters are not allowed'
      )
      .max(50),
    birthYear: customJoi
      .number()
      .integer()
      .min(1900)
      .max(new Date().getFullYear()),
    profilePictureProviderName: customJoi
      .string()
      .trim()
      .valid('apple', 'google', 'upload'),
    profilePicturePath: customJoi
      .string()
      .trim()
      .empty('')
      .when('profilePictureProviderName', {
        is: customJoi.exist(),
        then: customJoi.when(customJoi.ref('profilePictureProviderName'), {
          is: customJoi.valid('google', 'apple'),
          then: customJoi.required(),
          otherwise: customJoi.allow(null),
        }),
        otherwise: customJoi.allow(null),
      }),
    identityProviderName: customJoi.string().trim().valid('apple').optional(),
  }),

  UpdateUserConfigSchema: customJoi.object().keys({
    emailNotification: Joi.boolean().optional(),
    introductoryData: Joi.boolean().optional(),
    onboardingSeries: Joi.boolean().optional(),
    promptRecommendation: Joi.boolean().optional(),
    welcomePopup: Joi.boolean().optional(),
    writingReminder: customJoi.object().keys({
      frequency: customJoi
        .number()
        .integer()
        .optional()
        .valid(
          WritingRemindersFrequency.OnceAweek,
          WritingRemindersFrequency.BiWeekly,
          WritingRemindersFrequency.FourTimesAWeek,
          WritingRemindersFrequency.Daily
        ),
      startDate: customJoi.date().iso().optional(),
      starterEmailSent: customJoi.boolean().optional(),
      reminderDays: customJoi
        .array()
        .items(customJoi.number().integer().min(0).max(6))
        .optional(),
      reminderTime: customJoi.string().optional(),
    }),
    firstTimeMemoryDelete: Joi.boolean().optional(),
  }),

  InviteBackgroundImageSchema: customJoi.object().keys({
    backgroundImageUrl: customJoi.string().trim().empty('').allow(null),
  }),
  RemoveUserFromUnsubscribeGroupSchema: customJoi.object().keys({
    emailID: customJoi.string().trim().email().required(),
    notificationName: customJoi
      .string()
      .trim()
      .required()
      .valid(
        NotificationType.WritingReminder,
        NotificationType.PromptRecommendation
      ),
  }),
  UnsubscribeGroupSchema: customJoi.object().keys({
    userID: customJoi.string().trim().required(),
    emailType: customJoi
      .string()
      .trim()
      .required()
      .valid(
        EmailPartType.FIRST_MEMORY_CONGRATS_PART,
        EmailPartType.MEMORY_CREATION_REMINDER_24_HOURS_PART,
        EmailPartType.MEMORY_CREATION_REMINDER_72_HOURS_PART,
        EmailPartType.WRITING_REMINDER_PART,
        EmailPartType.DAILY_SUMMARY_PART,
        EmailPartType.ALL_PART,
        EmailPartType.WELCOME_SERIES_MAIL_SECOND,
        EmailPartType.WELCOME_SERIES_MAIL_THREE
      ),
  }),
};
module.exports = schemas;
