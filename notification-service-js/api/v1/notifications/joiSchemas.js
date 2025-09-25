const joi = require('joi');
const NotificationTypeEnum = require('../../../common/enumerations/NotificationTypeEnum');
const NotificationMailStatusEnum = require('../../../common/enumerations/NotificationMailStatusEnum');
const NotificationFlagEnum = require('../../../common/enumerations/NotificationFlagEnum');
const joiEnglishMessages = require('../../../services/locales/en/joi');
const joiSpanishMessages = require('../../../services/locales/es/joi');
const joiJapaneseMessages = require('../../../services/locales/ja/joi');

const customJoi = joi.defaults((schema) =>
  schema.options({
    messages: {
      es: joiSpanishMessages,
      en: joiEnglishMessages,
      ja: joiJapaneseMessages,
    },
  })
);

const schemas = {
  PostNotificationSchema: customJoi.object().keys({
    notificationType: customJoi
      .number()
      .valid(...Object.values(NotificationTypeEnum))
      .required(),
    fromUserId: customJoi.string().trim().guid().allow(),
    toUserId: customJoi.string().trim().guid().required(),
    memoryID: customJoi.string().trim().allow(null).optional(),
    commentID: customJoi.string().trim().allow(null).optional(),
    replyID: customJoi.string().trim().allow(null).optional(),
    reactionID: customJoi.string().trim().allow(null).optional(),
    data: customJoi.object().allow({}).optional(),
  }),
  PatchNotificationSchema: customJoi.object().keys({
    notificationType: customJoi
      .number()
      .valid(...Object.values(NotificationTypeEnum))
      .allow(null),
    notificationMailStatus: customJoi
      .number()
      .valid(...Object.values(NotificationMailStatusEnum))
      .allow(null),
    notificationFlagId: customJoi
      .number()
      .valid(...Object.values(NotificationFlagEnum))
      .allow(null),
  }),
};

module.exports = schemas;
