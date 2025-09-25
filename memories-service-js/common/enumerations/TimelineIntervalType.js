const TimelineIntervalType = class {
  static getList() {
    return [
      TimelineIntervalType.Day,
      TimelineIntervalType.Month,
      TimelineIntervalType.Year,
      TimelineIntervalType.Week,
      TimelineIntervalType.BiWeek,
    ];
  }

  static displayString(type) {
    if (type === TimelineIntervalType.Day) {
      return 'Day';
    }
    if (type === TimelineIntervalType.Month) {
      return 'Month';
    }
    if (type === TimelineIntervalType.Year) {
      return 'Year';
    }
    if (type === TimelineIntervalType.Week) {
      return 'Week';
    }
    if (type === TimelineIntervalType.BiWeek) {
      return 'BiWeek';
    }
    return '';
  }

  static getEnumFromString(type) {
    switch (type) {
      case 'Day':
        return TimelineIntervalType.Day;
      case 'Month':
        return TimelineIntervalType.Month;
      case 'Year':
        return TimelineIntervalType.Year;
      case 'Week':
        return TimelineIntervalType.Week;
      case 'BiWeek':
        return TimelineIntervalType.BiWeek;
      default:
        return '';
    }
  }
};

TimelineIntervalType.Day = 1;
TimelineIntervalType.Month = 2;
TimelineIntervalType.Year = 3;
TimelineIntervalType.Week = 4;
TimelineIntervalType.BiWeek = 5;

module.exports = TimelineIntervalType;
