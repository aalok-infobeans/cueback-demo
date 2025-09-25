const Joi = require('joi');
const joiEnglishMessages = require('../../../../services/locales/en/joi');
const joiSpanishMessages = require('../../../../services/locales/es/joi');
const joiJapaneseMessages = require('../../../../services/locales/ja/joi');
const FriendRequest = require('../../../../common/enumerations/FriendRequest');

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
  CreateFriendsSchema: customJoi.object().keys({
    requesteeID: customJoi.string().trim().guid(),
  }),
  ApproveDeclineFriendRequestSchema: customJoi.object().keys({
    requesterID: customJoi.string().trim().guid(),
    isApproved: customJoi
      .number()
      .integer()
      .valid(
        FriendRequest.Decline,
        FriendRequest.Approved,
        FriendRequest.Unfriend
      ),
    notificationID: customJoi.string().when('isApproved', {
      is: customJoi.valid(FriendRequest.Decline, FriendRequest.Approved),
      then: customJoi.string().trim().required(),
      otherwise: customJoi.string().trim().optional(),
    }),
  }),
};
module.exports = schemas;
