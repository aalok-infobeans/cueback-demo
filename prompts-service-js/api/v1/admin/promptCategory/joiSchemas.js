const Joi = require('joi');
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
  PromptCategorySchema: customJoi.object().keys({
    name: customJoi.string().trim().required(),
    emoji: customJoi.string().trim().required(),
  }),
};
module.exports = schemas;
