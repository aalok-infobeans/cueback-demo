const EmailPart = require('../emailPart');
const memoryCreationReminder72HoursHtml = require('./html/memoryCreationReminder72HoursHTML');
const EmailPartType = require('../../../common/enumerations/EmailPartType');

class MemoryCreationReminder72HoursEmailPart extends EmailPart {
  constructor(user) {
    super();
    this.user = user;
  }

  async render() {
    const { userDetails } = this.user;
    const updatedMailContent = memoryCreationReminder72HoursHtml.replace(
      '{{firstName}}',
      userDetails.first_name
    );
    const partDetails = {
      content: updatedMailContent,
      type: EmailPartType.MEMORY_CREATION_REMINDER_72_HOURS_PART,
    };
    return partDetails;
  }
}

module.exports = MemoryCreationReminder72HoursEmailPart;
