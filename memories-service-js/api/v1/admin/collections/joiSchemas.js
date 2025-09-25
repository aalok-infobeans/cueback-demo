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
  CollectionSchema: customJoi.object().keys({
    name: customJoi.string().trim().required(),
    isShared: customJoi.boolean().valid(true, false).required(),
    sharedUsers: customJoi.when('isShared', {
      is: customJoi.exist().valid(true),
      then: customJoi.array().items(customJoi.string().trim().required()),
      otherwise: customJoi.allow(null),
    }),
  }),
  UpdateCollectionSchema: customJoi.object().keys({
    name: customJoi.string().trim(),
    parentID: customJoi.number().integer().allow(null),
    isDefault: customJoi.boolean(),
  }),
};
module.exports = schemas;
