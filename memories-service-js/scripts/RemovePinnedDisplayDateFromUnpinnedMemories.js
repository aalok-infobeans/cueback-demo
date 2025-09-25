const { Op } = require('sequelize');
const db = require('../models');
const contextLogger = require('../core/logger');
const { Memory } = require('../models');

const logger = contextLogger.getContext('', {
  file: 'RemovePinnedDisplayDateFromUnpinnedMemories',
});

class RemovePinnedDisplayDateFromUnpinnedMemories {
  constructor(memory) {
    this.memory = memory;
  }

  async execute() {
    try {
      const memoriesToUpdate = await this.memory.count({
        where: {
          is_pinned_memory: {
            [Op.or]: [null, false],
          },
        },
      });

      logger.info(
        `Number of memories to be updated (should be 13550 in prod): ${memoriesToUpdate}`
      );

      const [updatedCount] = await this.memory.update(
        { pinned_display_start_date: null, pinned_date: null },
        {
          where: {
            is_pinned_memory: {
              [Op.or]: [null, false],
            },
          },
        }
      );

      logger.info(`Number of memories updated: ${updatedCount}`);
    } catch (error) {
      logger.error(
        'Error removing pinned display start date from unpinned memories:',
        error
      );
    }
  }

  static create() {
    const service = new RemovePinnedDisplayDateFromUnpinnedMemories(Memory);
    return service;
  }
}

const instance = RemovePinnedDisplayDateFromUnpinnedMemories.create();
instance.execute();
