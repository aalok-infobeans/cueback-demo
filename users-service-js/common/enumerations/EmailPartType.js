const EmailPartType = class {
  static getGeneralUpdatesList() {
    return [
      EmailPartType.FIRST_MEMORY_CONGRATS_PART,
      EmailPartType.MEMORY_CREATION_REMINDER_24_HOURS_PART,
      EmailPartType.MEMORY_CREATION_REMINDER_72_HOURS_PART,
      EmailPartType.WELCOME_SERIES_MAIL_SECOND,
      EmailPartType.WELCOME_SERIES_MAIL_THREE,
    ];
  }
};

EmailPartType.FIRST_MEMORY_CONGRATS_PART = 'FM';
EmailPartType.MEMORY_CREATION_REMINDER_24_HOURS_PART = 'NM24';
EmailPartType.MEMORY_CREATION_REMINDER_72_HOURS_PART = 'NM72';
EmailPartType.WRITING_REMINDER_PART = 'WR';
EmailPartType.DAILY_SUMMARY_PART = 'DS';
EmailPartType.ALL_PART = 'ALL';
EmailPartType.WELCOME_SERIES_MAIL_SECOND = 'WS2';
EmailPartType.WELCOME_SERIES_MAIL_THREE = 'WS3';
module.exports = EmailPartType;
