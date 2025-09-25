const { Prompt } = require('../models');
const { mapPromptResponseData } = require('../core/typesenseUtils');
const typesenseClient = require('../services/typesense/typesenseClient');

const contextLogger = require('../core/logger');

const logger = contextLogger.getContext('', {
  file: 'indexDBDataToTypesense.js',
});

/*
 * The command to run this script is. This is one time process to index existing data in typesense.
 *  'node ./scripts/indexDBDataToTypesense.js'
 */
class IndexDBDataToTypesense {
  constructor(prompt) {
    this.prompt = prompt;
  }

  // this fetches all the memories in the system.

  async getAllPrompts() {
    try {
      const collections = await this.prompt.findAll({
        where: { is_deleted: false },
      });
      const collectionsData = mapPromptResponseData(collections);
      return collectionsData;
    } catch (error) {
      logger.error('Error occurred in getAllPrompts during DB call ::');
      logger.error(error.stack);
      throw error;
    }
  }

  async indexPromptDataToTypesense(collections) {
    collections.map(async (item) => {
      await typesenseClient.client
        .collections('prompt')
        .documents()
        .upsert(item);
      logger.info(`Added prompt To TyepSense :: ${JSON.stringify(item)}`);
    });
  }

  async execute() {
    try {
      const collections = await this.getAllPrompts();
      await this.indexPromptDataToTypesense(collections);
    } catch (error) {
      logger.error(' Error occurred in the execute ::');
      logger.error(error.stack);
      throw error;
    }
  }

  static create() {
    const service = new IndexDBDataToTypesense(Prompt);
    return service;
  }
}

const instance = IndexDBDataToTypesense.create();
instance.execute();
