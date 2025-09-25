const typesenseClient = require('./typesenseClient');
const contextLogger = require('../../core/logger');

const logger = contextLogger.getContext('', {
  file: 'typesenseUpdateMemorySchema.js',
});
// Dates need to be converted into Unix timestamps and stored as int64 fields in Typesense.

const memoryUpdateSchema = {
  fields: [
    { name: 'memory_approve', drop: true },
    { name: 'memory_approve', type: 'int32', optional: true },
  ],
};

const updateSchema = async () => {
  try {
    await typesenseClient.client
      .collections('memory')
      .update(memoryUpdateSchema);
  } catch (error) {
    logger.error(' Error occurred in the update typesense Schema');
    logger.error(error.stack);
    throw error;
  }
};

updateSchema();
