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
  PostReactionSchema: customJoi
    .object()
    .keys({
      commentID: customJoi.string().allow(null),
      replyID: customJoi.string().allow(null),
      memoryID: customJoi.string().allow(null),
      reactionEmoji: customJoi.string().required(),
    })
    .xor('commentID', 'replyID', 'memoryID'),
};

module.exports = schemas;
