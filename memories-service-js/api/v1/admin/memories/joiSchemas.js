const Joi = require('joi');
const joiEnglishMessages = require('../../../../services/locales/en/joi');
const joiSpanishMessages = require('../../../../services/locales/es/joi');
const joiJapaneseMessages = require('../../../../services/locales/ja/joi');
const PublicMemoryStatus = require('../../../../common/enumerations/PublicMemoryStatus');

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
  UpdateMemorySchema: customJoi.object().keys({
    approvalStatus: customJoi
      .number()
      .valid(PublicMemoryStatus.Approved, PublicMemoryStatus.Declined)
      .required(),
  }),
  PinMemorySchema: customJoi.object().keys({
    memoryID: customJoi.string().required(),
    pin: customJoi.boolean().required(),
    pinDate: customJoi
      .string()
      .pattern(/^\d{4}-\d{2}-\d{2}$/)
      .messages({
        'string.pattern.base': 'pinDate must be in format YYYY-MM-DD',
        'string.empty': 'pinDate is required when pin is true',
        'any.required': 'pinDate is required when pin is true',
      })
      .when('pin', {
        is: true,
        then: customJoi.required(),
        otherwise: customJoi.forbidden(),
      }),
    endDate: customJoi
      .string()
      .pattern(/^\d{4}-\d{2}-\d{2}$/)
      .messages({
        'string.pattern.base': 'endDate must be in format YYYY-MM-DD',
        'string.empty': 'endDate is required when pin is true',
        'any.required': 'endDate is required when pin is true',
      })
      .when('pin', {
        is: true,
        then: customJoi.optional(),
        otherwise: customJoi.forbidden(),
      }),
  }),
};
module.exports = schemas;
