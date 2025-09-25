const Joi = require('joi');
const joiEnglishMessages = require('../../../../services/locales/en/joi');
const joiSpanishMessages = require('../../../../services/locales/es/joi');
const joiJapaneseMessages = require('../../../../services/locales/ja/joi');
const CommentLevel = require('../../../../common/enumerations/CommentLevel');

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
  PostCommentSchema: customJoi.object().keys({
    level: customJoi
      .string()
      .valid(CommentLevel.Comment, CommentLevel.Reply)
      .required(),
    memoryID: customJoi.string().when('level', {
      is: CommentLevel.Comment,
      then: customJoi.required(),
      otherwise: customJoi.forbidden(),
    }),
    commentID: customJoi.string().when('level', {
      is: CommentLevel.Reply,
      then: customJoi.required(),
      otherwise: customJoi.forbidden(),
    }),
    text: customJoi.string().required().trim(),
  }),

  DeleteCommentOrReplySchema: customJoi
    .object()
    .keys({
      replyID: customJoi.string().allow(''),
      commentID: customJoi.string().allow(''),
    })
    .xor('replyID', 'commentID'),

  EditCommentOrReplySchema: customJoi
    .object()
    .keys({
      commentID: customJoi.string().allow(''),
      replyID: customJoi.string().allow(''),
      text: customJoi.string().required().trim(),
    })
    .xor('commentID', 'replyID'),
  RecoverSoftDeletedCommentOrReply: customJoi
    .object()
    .keys({
      replyID: customJoi.string().allow(''),
      commentID: customJoi.string().allow(''),
    })
    .xor('replyID', 'commentID'),
};

module.exports = schemas;
