const EmailPartType = class {
  static displayString(emailType) {
    if (emailType == EmailPartType.FIRST_MEMORY_CONGRATS_PART) {
      return 'General Updates';
    }
    if (emailType == EmailPartType.MEMORY_CREATION_REMINDER_24_HOURS_PART) {
      return 'General Updates';
    }
    if (emailType == EmailPartType.MEMORY_CREATION_REMINDER_72_HOURS_PART) {
      return 'General Updates';
    }
    if (emailType == EmailPartType.WRITING_REMINDER_PART) {
      return 'Writing Reminder';
    }
    if (emailType == EmailPartType.DAILY_SUMMARY_PART) {
      return 'Memory Activities';
    }
    return '';
  }

  static getList() {
    return [
      EmailPartType.FIRST_MEMORY_CONGRATS_PART,
      EmailPartType.MEMORY_CREATION_REMINDER_24_HOURS_PART,
      EmailPartType.MEMORY_CREATION_REMINDER_72_HOURS_PART,
      EmailPartType.WRITING_REMINDER_PART,
      EmailPartType.DAILY_SUMMARY_PART,
    ];
  }
};

EmailPartType.FIRST_MEMORY_CONGRATS_PART = 'FM';
EmailPartType.FOOTER_SECTION_PART = '';
EmailPartType.MEMORY_CREATION_REMINDER_24_HOURS_PART = 'NM24';
EmailPartType.MEMORY_CREATION_REMINDER_72_HOURS_PART = 'NM72';
EmailPartType.SURVEY_SECTION_PART = '';
EmailPartType.WRITING_REMINDER_PART = 'WR';
EmailPartType.DAILY_SUMMARY_PART = 'DS';
module.exports = EmailPartType;
