const Joi = require('joi');
const joiEnglishMessages = require('../../../services/locales/en/joi');
const joiSpanishMessages = require('../../../services/locales/es/joi');
const joiJapaneseMessages = require('../../../services/locales/ja/joi');

const customJoi = Joi.defaults((schema) =>
  schema.options({
    messages: {
      en: joiEnglishMessages,
      es: joiSpanishMessages,
      ja: joiJapaneseMessages,
    },
  })
);
const schemas = {
  MediaSchema: customJoi.object().keys({
    bucket: customJoi.string().trim().required(),
    media: customJoi.array().items(
      customJoi.object().keys({
        key: customJoi.string().trim().required(),
        isBlackAndWhite: customJoi.boolean().required(),
        colorise: customJoi.boolean().required(),
        url: customJoi.string().trim(),
      })
    ),
    memoryID: customJoi.number().required(),
    uploadedBy: customJoi.string().trim().guid().required(),
  }),
};
module.exports = schemas;
