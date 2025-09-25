const Joi = require('joi');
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
  CollectionSchema: customJoi.object().keys({
    name: customJoi.string().trim().required(),
    parentID: customJoi.number().integer().required().allow(null),
    memoryID: customJoi
      .array()
      .items(customJoi.string().trim())
      .allow(null)
      .required(),
    isBook: customJoi.boolean().optional(),
    isBookOrdered: customJoi.boolean().optional(),
  }),
  UpdateCollectionSchema: customJoi.object().keys({
    name: customJoi.string().trim(),
    parentID: customJoi.number().integer().allow(null),
    memoryID: customJoi
      .array()
      .items(customJoi.string().trim())
      .allow(null)
      .required(),
    isBook: customJoi.boolean().optional(),
    isBookOrdered: customJoi.boolean().optional(),
  }),
};
module.exports = schemas;
