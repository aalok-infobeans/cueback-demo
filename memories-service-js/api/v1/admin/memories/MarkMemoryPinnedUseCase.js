const moment = require('moment');
const { Memory } = require('../../../../models');
const BaseUseCase = require('../../../BaseUseCase');
const {
  decodeHashIDToSequenceIDNumber,
} = require('../../../../core/hashidUtils');
const Role = require('../../../../common/enumerations/Role');

module.exports = class MarkMemoryPinnedUseCase extends BaseUseCase {
  constructor(request, response, memory) {
    super(request, response);
    this.memory = memory;
    this.logger = this.logger.getContext('', {
      file: 'MarkMemoryPinnedUseCase.js',
    });
  }

  async execute() {
    const { memoryID, pinDate, endDate, pin } = this.request.body;
    const { headers } = this.request;
    const loggedInUser = this.request.user;

    await this.authorize(
      [Role.Superadmin, Role.Supervisor],
      loggedInUser,
      headers
    );

    const decodedMemoryID = decodeHashIDToSequenceIDNumber(memoryID);

    let msgCode = 'NOT_FOUND';
    try {
      let updateObject;

      if (pin) {
        updateObject = {
          is_pinned_memory: true,
          // since servers run in UTC,
          // setting the display start date to the timestamp of {pinDate} 09:00:00 would set the start to display timestamp at
          // pinDate 1.00 AM PST, since our data is serverd in PST on website. We will start displaying that memory one hour after midnight PST.
          pinned_display_start_date: `${pinDate} 09:00:00`,
          pinned_display_end_date: endDate || null,
          pinned_date: new Date(),
        };
      } else {
        updateObject = {
          is_pinned_memory: false,
          pinned_display_start_date: null,
          pinned_display_end_date: null,
          pinned_date: null,
        };
      }

      const result = await this.memory.update(updateObject, {
        where: { id: decodedMemoryID },
        silent: true,
      });

      if (result[0] === 0) {
        throw new Error('Memory not found');
      } else {
        msgCode = pin ? 'MEMORY_PINNED' : 'MEMORY_UNPINNED';
      }

      return {
        data: pin ? { pinDate } : {},
        msgCode,
      };
    } catch (error) {
      this.logger.error('Error occurred in MarkMemoryPinnedUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new MarkMemoryPinnedUseCase(request, response, Memory);
    return useCase;
  }
};
