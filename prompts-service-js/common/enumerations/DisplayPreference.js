const DisplayPreference = class {
  static getList() {
    return [
      DisplayPreference.Always,
      DisplayPreference.Date,
      DisplayPreference.DayRange,
      DisplayPreference.DateRange,
    ];
  }
};

DisplayPreference.Always = 1;
DisplayPreference.Date = 2;
DisplayPreference.DayRange = 3;
DisplayPreference.DateRange = 4;

module.exports = DisplayPreference;
