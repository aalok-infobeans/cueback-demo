const EmailPart = require('../emailPart');
const memoryCreationReminder24HoursHtml = require('./html/memoryCreationReminder24HoursHTML');
const EmailPartType = require('../../../common/enumerations/EmailPartType');

class MemoryCreationReminder24HoursEmailPart extends EmailPart {
  constructor(user) {
    super();
    this.user = user;
  }

  async render() {
    const partDetails = {
      content: memoryCreationReminder24HoursHtml,
      type: EmailPartType.MEMORY_CREATION_REMINDER_24_HOURS_PART,
    };
    return partDetails;
  }
}

module.exports = MemoryCreationReminder24HoursEmailPart;
