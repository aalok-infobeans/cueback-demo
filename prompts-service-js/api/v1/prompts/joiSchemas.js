const Joi = require('joi');
const InteractionType = require('../../../common/enumerations/InteractionType');
const joiEnglishMessages = require('../../../services/locales/en/joi');
const joiSpanishMessages = require('../../../services/locales/es/joi');
const joiJapaneseMessages = require('../../../services/locales/ja/joi');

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
  InteractionSchema: customJoi.object().keys({
    promptInteractions: customJoi.array().items(
      customJoi.object().keys({
        promptID: customJoi.string().trim(),
        interaction: customJoi
          .array()
          .items(
            customJoi
              .string()
              .trim()
              .valid(
                InteractionType.Viewed,
                InteractionType.Responded,
                InteractionType.Collaborated,
                InteractionType.Clicked,
                InteractionType.Hide
              )
          ),
      })
    ),
  }),
  HidePromptSchema: customJoi.object().keys({
    promptID: customJoi.string().trim().required(),
  }),
  ReccPromptsForUserSchema: customJoi.object().keys({
    userID: customJoi.number().positive().greater(0).required(),
  }),
};
module.exports = schemas;
