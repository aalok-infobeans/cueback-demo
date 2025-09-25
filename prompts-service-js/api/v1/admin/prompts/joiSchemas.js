const Joi = require('joi');
const PromptPriority = require('../../../../common/enumerations/PromptPriority');
const DisplayPreference = require('../../../../common/enumerations/DisplayPreference');
const joiEnglishMessages = require('../../../../services/locales/en/joi');
const joiSpanishMessages = require('../../../../services/locales/es/joi');
const joiJapaneseMessages = require('../../../../services/locales/ja/joi');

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
  PromptSchema: customJoi.object().keys({
    promptQuestion: customJoi.string().trim().required(),
    alternatePromptTitle: customJoi.string().trim().required(),
    memoryTitle: customJoi.string().trim().required(),
    categoryID: customJoi.string().trim().required(),
    priority: customJoi
      .number()
      .integer()
      .valid(
        PromptPriority.P0,
        PromptPriority.P1,
        PromptPriority.P2,
        PromptPriority.P3,
        PromptPriority.P4,
        PromptPriority.P5
      ),
    displayPreference: customJoi
      .number()
      .integer()
      .valid(
        DisplayPreference.Always,
        DisplayPreference.Date,
        DisplayPreference.DayRange,
        DisplayPreference.DateRange
      ),
    fromYear: customJoi.number().integer().min(1900).max(2022),
    toYear: customJoi.number().integer().min(1900).max(2100),
    degreeID: customJoi.number().integer(),
    majorID: customJoi.number().integer(),
    minorID: customJoi.number().integer(),
    clubID: customJoi.number().integer(),
    sportID: customJoi.number().integer(),
    dormitoryID: customJoi.number().integer(),
    greekAffiliationID: customJoi.number().integer(),
    hideUser: customJoi.array().items(customJoi.string().trim().guid()),
    isPromptOfWeek: customJoi.boolean(),
    promptOfWeekDate: customJoi.date(),
    image: customJoi.string().trim(),
    customKeywords: customJoi.string().trim(),
  }),
};
module.exports = schemas;
