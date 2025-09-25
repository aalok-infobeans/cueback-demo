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
  GiftSchema: customJoi.object().keys({
    recipient_email: customJoi.string().trim().email().required(),
    recipient_phone: customJoi.string().trim().optional(),
    message: customJoi.string().trim().optional(),
    recipient_name: customJoi
      .string()
      .trim()
      .regex(
        /^[^±!@£$%^&*_+§¡€#¢§¶•ªº«\\/<>?:;|=.,\d]{1,50}$/,
        'Numbers, empty spaces and special characters are not allowed'
      )
      .max(50)
      .required(),
    sender_email: customJoi.string().trim().email().required(),
    sender_name: customJoi
      .string()
      .trim()
      .regex(
        /^[^±!@£$%^&*_+§¡€#¢§¶•ªº«\\/<>?:;|=.,\d]{1,50}$/,
        'Numbers, empty spaces and special characters are not allowed'
      )
      .max(50)
      .required(),
    code: customJoi.number().integer(),
    book_title: customJoi.string().trim().required(),
    dedication: customJoi.string().trim().optional(),
  }),
  GiftLineItemSchema: customJoi.object().keys({
    amount: customJoi.number().integer().required(),
    quantity: customJoi.number().integer().required(),
    reference: customJoi.string().trim().optional(),
    tax_code: customJoi.string().trim().optional(),
    gift_id: customJoi.number().integer().required(),
  }),
};
module.exports = schemas;
