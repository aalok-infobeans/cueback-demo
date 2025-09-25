const WritingRemindersFrequency = class {
  static getList() {
    return [
      WritingRemindersFrequency.OnceAweek,
      WritingRemindersFrequency.BiWeekly,
      WritingRemindersFrequency.FourTimesAWeek,
      WritingRemindersFrequency.Daily,
    ];
  }
};
WritingRemindersFrequency.OnceAweek = 1;
WritingRemindersFrequency.BiWeekly = 2;
WritingRemindersFrequency.FourTimesAWeek = 3;
WritingRemindersFrequency.Daily = 4;

module.exports = WritingRemindersFrequency;
