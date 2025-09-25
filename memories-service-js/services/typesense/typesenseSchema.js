const typesenseClient = require('./typesenseClient');
const contextLogger = require('../../core/logger');

const logger = contextLogger.getContext('', {
  file: 'typesenseSchema.js',
});
// Dates need to be converted into Unix timestamps and stored as int64 fields in Typesense.
const memorySchema = {
  name: 'memory',
  fields: [
    { name: 'memory_id', type: 'int32' },
    { name: 'id', type: 'string' },
    { name: 'occurred_date', type: 'int64' },
    { name: 'title', type: 'string' },
    { name: 'description', type: 'string' },
    { name: 'is_image', type: 'bool', optional: true },
    { name: 'preview_image', type: 'string', optional: true },
    { name: 'is_collection', type: 'bool', optional: true },
    { name: 'is_tag', type: 'bool', optional: true },
    { name: 'tags', type: 'string[]', optional: true },
    { name: 'is_collaborator', type: 'bool', optional: true },
    { name: 'visibility', type: 'int32' },
    { name: 'status', type: 'int32' },
    { name: 'prompt_id', type: 'string', optional: true },
    { name: 'user_id', type: 'string' },
    { name: 'author_name', type: 'string' },
    { name: 'created_at', type: 'int64' },
    { name: 'updated_at', type: 'int64' },
    { name: 'location', type: 'string' },
    { name: 'memory_approve', type: 'int32', optional: true },
  ],
  default_sorting_field: 'memory_id',
};
const promptSchema = {
  name: 'prompt',
  fields: [
    { name: 'prompt_id', type: 'int32' },
    { name: 'id', type: 'string' },
    { name: 'prompt_question', type: 'string' },
    { name: 'alternate_prompt_title', type: 'string', optional: true },
    { name: 'memory_title', type: 'string', optional: true },
    { name: 'prompt_category_id', type: 'string' },
    { name: 'image', type: 'string' },
    { name: 'created_at', type: 'int64' },
    { name: 'updated_at', type: 'int64' },
  ],
  default_sorting_field: 'prompt_id',
};

const collectionSchema = {
  name: 'collection',
  fields: [
    { name: 'collection_id', type: 'int32' },
    { name: 'id', type: 'string' },
    { name: 'name', type: 'string' },
    { name: 'memory_count', type: 'int64', optional: true },
    { name: 'memories', type: 'string[]', optional: true },
    { name: 'user_id', type: 'string' },
    { name: 'is_system', type: 'bool' },
    { name: 'is_default', type: 'bool' },
    { name: 'created_at', type: 'int64' },
    { name: 'updated_at', type: 'int64' },
  ],
  default_sorting_field: 'collection_id',
};

const popularQuerySchema = {
  name: 'popular_queries',
  fields: [
    { name: 'search_term', type: 'string', facet: true },
    { name: 'result_count', type: 'int64', facet: true },
    { name: 'collection', type: 'string' },
    { name: 'user_id', type: 'string' },
    { name: 'created_at', type: 'int64' },
    { name: 'updated_at', type: 'int64' },
  ],
  default_sorting_field: 'updated_at',
};
const createSchema = async () => {
  try {
    // await Promise.all([
    //   typesenseClient.client.collections('memory').delete(),
    //   typesenseClient.client.collections('prompt').delete(),
    //   typesenseClient.client.collections('collection').delete(),
    //     typesenseClient.client.collections('popular_queries').delete(),
    // ]);

    await Promise.all([
      typesenseClient.client.collections().create(memorySchema),
      typesenseClient.client.collections().create(promptSchema),
      typesenseClient.client.collections().create(collectionSchema),
      typesenseClient.client.collections().create(popularQuerySchema),
    ]);
  } catch (error) {
    logger.error(' Error occurred in the create typesense Schema');
    logger.error(error.stack);
    throw error;
  }
};

createSchema();
