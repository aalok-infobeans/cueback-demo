const Season = class {
  static getSeasonFromDate(date) {
    if (!(date instanceof Date)) {
      // return null in case of invalid date
      return null;
    }

    const month = date.getMonth() + 1; // javascript months are 0 indexed

    const monthToSeason = {
      1: Season.Winter,
      2: Season.Winter,
      3: Season.Spring,
      4: Season.Spring,
      5: Season.Spring,
      6: Season.Summer,
      7: Season.Summer,
      8: Season.Summer,
      9: Season.Fall,
      10: Season.Fall,
      11: Season.Fall,
      12: Season.Winter,
    };

    return monthToSeason[month] || null;
  }
};

Season.Spring = 'spring';
Season.Summer = 'summer';
Season.Fall = 'fall';
Season.Winter = 'winter';

module.exports = Season;
