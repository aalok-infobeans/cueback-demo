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
  FriendCircleSchema: customJoi.object().keys({
    circleName: customJoi.string().trim().required(),
  }),
  UpdateFriendCircleSchema: customJoi.object().keys({
    circleName: customJoi.string().trim().required(),
  }),
  AddFriendIntoCircleSchema: customJoi.object().keys({
    friendCircleID: customJoi.number().positive().greater(0).required(),
    friendID: customJoi.string().trim().guid(),
  }),
};
module.exports = schemas;
