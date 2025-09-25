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
  SignUpUserSchema: customJoi.object().keys({
    email: customJoi.string().trim().email().required(),
    firstName: customJoi.string().trim().required(),
    lastName: customJoi.string().trim().required(),
    birthYear: customJoi
      .number()
      .integer()
      .min(1900)
      .max(new Date().getFullYear())
      .required(),
    password: customJoi.string().trim().required(),
    authRedirectURL: customJoi.string().trim().optional(),
    inviteToken: customJoi.string().trim(),
  }),
  ConfirmSignUpSchema: customJoi.object().keys({
    email: customJoi.string().trim().email().required(),
    code: customJoi.string().trim().required(),
  }),
  SignInUserSchema: customJoi.object().keys({
    email: customJoi.string().trim().email().required(),
    password: customJoi.string().trim().required(),
  }),
  ResendConfirmCodeSchema: customJoi.object().keys({
    email: customJoi.string().email().trim().required(),
  }),
  ForgotPasswordSchema: customJoi.object().keys({
    email: customJoi.string().email().trim().required(),
  }),
  ChangePasswordSchema: customJoi.object().keys({
    password: customJoi.string().trim().required(),
    newPassword: customJoi.string().trim().required(),
  }),
  ConfirmPasswordSchema: customJoi.object().keys({
    email: customJoi.string().email().trim().required(),
    verificationCode: customJoi.number().integer().required(),
    newPassword: customJoi.string().trim().required(),
    linkExpirationTime: customJoi.number().integer().required(),
  }),
  AddCognitoUserSchema: customJoi.object().keys({
    jwtToken: customJoi.string().trim().required(),
    inviteToken: customJoi.string().trim().optional(),
  }),
  ResendConfirmEmailSchema: customJoi.object().keys({
    email: customJoi.string().email().trim().required(),
  }),
  VerifyLinkSchema: customJoi.object().keys({
    email: customJoi.string().email().trim().required(),
    token: customJoi.string().trim().required(),
  }),
  ChangePrimaryEmailUseCaseSchema: customJoi.object().keys({
    emailID: customJoi.string().email().trim().required(),
  }),
  ConfirmChangePrimaryEmailUseCaseSchema: customJoi.object().keys({
    token: customJoi.string().trim().required(),
  }),
  SignUpUserToCognitoSchema: customJoi.object().keys({
    email: customJoi.string().trim().email().required(),
    firstName: customJoi.string().required(),
    lastName: customJoi.string().allow('').required(),
    birthYear: customJoi
      .number()
      .integer()
      .min(1900)
      .max(new Date().getFullYear())
      .required(),
    password: customJoi.string().trim().required(),
    authRedirectURL: customJoi.string().trim(),
    isVerified: customJoi.boolean().valid(true, false),
  }),
  SignUpUserWithDefaultPasswordSchema: customJoi.object().keys({
    email: customJoi.string().trim().email().required(),
    firstName: customJoi
      .string()
      .trim()
      .regex(/^[a-zA-Z][a-zA-Z0-9_ ]*$/, 'alphabet and number only')
      .max(50)
      .required(),
    lastName: customJoi
      .string()
      .trim()
      .regex(/^[a-zA-Z][a-zA-Z0-9_ ]*$/, 'alphabet and number only')
      .max(50)
      .required(),
    birthYear: customJoi
      .number()
      .integer()
      .min(1900)
      .max(new Date().getFullYear())
      .required(),
    password: customJoi.string().trim().required(),
    authRedirectURL: customJoi.string().trim(),
  }),
  MigratedUserChangePasswordSchema: customJoi.object().keys({
    email: customJoi.string().trim().email().required(),
    password: customJoi.string().trim().required(),
    newPassword: customJoi.string().trim().required(),
    isMigrated: customJoi.boolean().required(),
  }),
  UpdateUserCollectionFieldValueSchema: customJoi.object().keys({
    cognitoID: customJoi.array().items(customJoi.string().trim().guid()),
  }),
};
module.exports = schemas;
