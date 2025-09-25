const moment = require('moment');
const {
  encodeSequenceIDToHashID,
  decodeHashIDToSequenceIDNumber,
} = require('./hashidUtils');
const { callTypesenseExternalService } = require('./serviceCallUtils');
const typesenseClient = require('../services/typesense/typesenseClient');
const contextLogger = require('./logger');

const logger = contextLogger.getContext('', {
  file: 'typesenseUtils.js',
});

const mapPromptResponseData = (prompts) => {
  const promptData = prompts.map((item) => ({
    prompt_id: item.id,
    id: encodeSequenceIDToHashID(item.id),
    prompt_question: item.prompt_question || '',
    alternate_prompt_title: item.alternate_prompt_title || '',
    memory_title: item.memory_title || '',
    prompt_category_id: encodeSequenceIDToHashID(item.category_id),
    image: item.image || '',
    created_at: moment(item.created_at).unix() || 0,
    updated_at: moment(item.updated_at).unix() || 0,
  }));
  return promptData;
};
const mapPromptData = (prompts) => {
  const promptData = prompts.map((item) => ({
    prompt_id: decodeHashIDToSequenceIDNumber(item.promptID),
    id: item.promptID,
    prompt_question: item.promptQuestion,
    prompt_category_id: item.categoryID,
    alternate_prompt_title: item.alternatePromptTitle,
    memory_title: item.memoryTitle,
    image: item.image,
    created_at: moment(item.createdAt).unix() || 0,
    updated_at: moment(item.updatedAt).unix() || 0,
  }));
  return promptData;
};

const createIndex = async (requestData) => {
  const { collectionName, document } = requestData;
  try {
    await typesenseClient.client
      .collections(collectionName)
      .documents()
      .create(document);
    logger.info(`${collectionName} index created on typesense`);
  } catch (error) {
    logger.error(`Error during create index for ${collectionName}`);
    logger.error(error.stack);
  }
};

const updateIndex = async (requestData) => {
  const { collectionName, document, documentID } = requestData;
  try {
    await typesenseClient.client
      .collections(collectionName)
      .documents(documentID)
      .update(document);
    logger.info(
      `Updated index from the ${collectionName} collection on typesense`
    );
  } catch (error) {
    logger.error(`Error during update index for ${collectionName}`);
    logger.error(error.stack);
  }
};

const deleteIndex = async (requestData) => {
  const { collectionName, documentID } = requestData;
  try {
    await typesenseClient.client
      .collections(collectionName)
      .documents(documentID)
      .delete();
    logger.info(
      `Deleted index from the ${collectionName} collection on typesense`
    );
  } catch (error) {
    logger.error(`Error during delete index for ${collectionName}`);
    logger.error(error.stack);
  }
};

const searchDocuments = async (requestData) => {
  try {
    await callTypesenseExternalService(requestData);
  } catch (error) {
    logger.error(`Error during search documents`);
    logger.error(error.stack);
  }
};
module.exports = {
  createIndex,
  updateIndex,
  deleteIndex,
  searchDocuments,
  mapPromptResponseData,
  mapPromptData,
};
