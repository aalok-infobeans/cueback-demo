/* eslint-disable camelcase */
const BaseUseCase = require('../../BaseUseCase');
const { MigrateMemoryMap } = require('../../../models');

const { encodeSequenceIDToHashID } = require('../../../core/hashidUtils');

module.exports = class GetMemoryIDByOldID extends BaseUseCase {
  constructor(request, response, migrateMemoryMap) {
    super(request, response);
    this.migrateMemoryMap = migrateMemoryMap;
    this.logger = this.logger.getContext('', {
      file: 'GetMemoryIDByOldID.js',
    });
  }

  async execute() {
    const { oldMemoryID } = this.request.params;
    const memoryIDString = atob(oldMemoryID);
    const memoryIDArray = memoryIDString.split('/');
    const memoryID = memoryIDArray[1];
    let msgCode;
    let newMemoryID;

    const predicate = {
      where: {
        old_nid: memoryID,
      },
    };

    try {
      const result = await this.migrateMemoryMap.findOne({
        predicate,
        raw: true,
      });

      if (result) {
        const { new_id } = result;
        newMemoryID = encodeSequenceIDToHashID(new_id);
        msgCode = 'DATA_SUCCESS';
      } else {
        msgCode = 'RECORD_NOT_FOUND';
      }

      return { data: { memoryID: newMemoryID }, msgCode };
    } catch (error) {
      this.logger.error('Error occurred in GetMemoryIDByOldID ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new GetMemoryIDByOldID(request, response, MigrateMemoryMap);
    return useCase;
  }
};
