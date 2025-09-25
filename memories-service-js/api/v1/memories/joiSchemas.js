const Joi = require('joi');
const MemoryStatusType = require('../../../common/enumerations/MemoryStatusType');
const PromptType = require('../../../common/enumerations/PromptType');
const WhoCanSeeMemory = require('../../../common/enumerations/WhoCanSeeMemory');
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
  MemorySchema: customJoi.object().keys({
    title: customJoi.string().trim().required(),
    author: customJoi.string().trim().guid().required(),
    occurred: customJoi
      .date()
      .greater(new Date('1100-01-01T00:00:00.000Z'))
      .required(),
    status: customJoi
      .number()
      .valid(
        MemoryStatusType.Publish,
        MemoryStatusType.Drafts,
        MemoryStatusType.Archive,
        MemoryStatusType.Deleted
      )
      .required(),
    content: customJoi.object().when('status', {
      is: customJoi.valid(MemoryStatusType.Drafts),
      then: customJoi.allow({}),
      otherwise: customJoi.object().required().min(1),
    }),
    previewImage: customJoi.string().trim().allow(''),
    imageCount: customJoi.number().integer(),
    media: customJoi.array().items(customJoi.string().trim()),
    isDigitalArchive: customJoi.boolean(),
    visibility: customJoi
      .number()
      .integer()
      .valid(
        WhoCanSeeMemory.Private,
        WhoCanSeeMemory.Public,
        WhoCanSeeMemory.SelectedFriends,
        WhoCanSeeMemory.AllFriends,
        WhoCanSeeMemory.CollectionMembers
      ),
    selectedFriends: customJoi.array().items(customJoi.string().trim().guid()),
    location: customJoi.string().trim(),
    hasTag: customJoi.boolean(),
    tags: customJoi.array().items(customJoi.string().trim()),
    allowComment: customJoi.boolean(),
    isCollaborative: customJoi.boolean(),
    collaborators: customJoi.array().items(customJoi.string().trim().guid()),
    whoElseWasThere: customJoi.array().items(customJoi.string().trim().guid()),
    promptType: customJoi
      .number()
      .valid(PromptType.General, PromptType.Internal),
    promptID: customJoi.string().trim(),
    mindpopID: customJoi.number().integer(),
    collectionID: customJoi.array().items(customJoi.string().trim()),
    oldCueNID: customJoi.string().trim(),
    isSeason: customJoi.boolean().allow(null),
  }),
  UpdateMemorySchema: customJoi.object().keys({
    title: customJoi.string().trim(),
    author: customJoi.string().trim().guid(),
    occurred: customJoi.date().greater(new Date('1100-01-01T00:00:00.000Z')),
    status: customJoi
      .number()
      .valid(
        MemoryStatusType.Publish,
        MemoryStatusType.Drafts,
        MemoryStatusType.Archive,
        MemoryStatusType.Deleted
      ),
    content: customJoi.object().when('status', {
      is: customJoi.valid(MemoryStatusType.Drafts),
      then: customJoi.allow({}),
      otherwise: customJoi.object().required().min(1),
    }),
    previewImage: customJoi.string().trim().allow(''),
    imageCount: customJoi.number().integer(),
    media: customJoi.array().items(customJoi.string().trim()),
    isDigitalArchive: customJoi.boolean(),
    visibility: customJoi
      .number()
      .integer()
      .valid(
        WhoCanSeeMemory.Private,
        WhoCanSeeMemory.Public,
        WhoCanSeeMemory.SelectedFriends,
        WhoCanSeeMemory.AllFriends,
        WhoCanSeeMemory.CollectionMembers
      ),
    selectedFriends: customJoi.array().items(customJoi.string().trim().guid()),
    whoElseWasThere: customJoi.array().items(customJoi.string().trim().guid()),
    location: customJoi.string().trim(),
    hasTag: customJoi.boolean(),
    tags: customJoi.array().items(customJoi.string().trim()),
    allowComment: customJoi.boolean(),
    isCollaborative: customJoi.boolean(),
    collaborators: customJoi.array().items(customJoi.string().trim().guid()),
    promptType: customJoi
      .number()
      .valid(PromptType.General, PromptType.Internal),
    promptID: customJoi.string().trim(),
    mindpopID: customJoi.number().integer(),
    collectionID: customJoi.array().items(customJoi.string().trim()),
    oldCueNID: customJoi.string().trim(),
    isSeason: customJoi.boolean().allow(null),
  }),
  AddMemoryCollectionSchema: customJoi.object().keys({
    collectionID: customJoi.array().items(customJoi.string().trim()),
  }),
  RemoveMemoryCollectionSchema: customJoi.object().keys({
    collectionID: customJoi.array().items(customJoi.string().trim()),
  }),
  PublicPromptResponsesSchema: Joi.object().keys({}),
};
module.exports = schemas;
