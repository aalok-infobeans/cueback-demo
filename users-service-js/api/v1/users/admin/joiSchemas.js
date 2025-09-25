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
  UpdateUserStatusSchema: customJoi.object().keys({
    email: customJoi.string().trim().email().required(),
  }),
  ConfirmSignUpSchema: customJoi.object().keys({
    token: customJoi.string().trim().required(),
  }),
  UpdateUserEmailSubscriptionSchema: customJoi.object().keys({
    primaryEmail: customJoi.string().trim().required(),
    memoryActivities: customJoi.boolean().required(),
    generalUpdates: customJoi.boolean().required(),
    newOffers: customJoi.boolean().required(),
    writingReminders: customJoi.number().integer().min(0).max(4),
  }),
};
module.exports = schemas;
