/* eslint-disable camelcase */
/* eslint-disable no-param-reassign */
const Moment = require('moment');

module.exports = class DateUtils {
  getWeekDayDisplayString(weedDay) {
    const weekDays = {
      1: 'Sunday',
      2: 'Monday',
      3: 'Tuesday',
      4: 'Wednesday',
      5: 'Thursday',
      6: 'Friday',
      7: 'Saturday',
    };
    return weekDays[weedDay];
  }

  getWeekDay(date) {
    const weekNumber = date.getDay();
    return weekNumber + 1; // because Sunday is 1 in Phable
  }

  dayDiff(date1, date2) {
    const start = Moment(date1);
    const end = Moment(date2);
    return end.diff(start, 'days');
  }

  yearDiff(date1, date2) {
    const start = Moment(date1);
    const end = Moment(date2);
    return end.diff(start, 'years');
  }

  minutesDiff(date1, date2) {
    const start = Moment(date1);
    const end = Moment(date2);
    return end.diff(start, 'minutes');
  }

  getEndOfTheMonth(date) {
    return new Date(
      Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 0, 0, 0, 0, 0)
    );
  }

  getDateByAddingMonths(date, months) {
    return new Date(
      Date.UTC(
        date.getUTCFullYear(),
        date.getUTCMonth() + months,
        date.getUTCDate(),
        0,
        0,
        0,
        0
      )
    );
  }

  getDateByAddingDays(date, days) {
    return new Date(
      Date.UTC(
        date.getUTCFullYear(),
        date.getUTCMonth(),
        date.getUTCDate() + days,
        0,
        0,
        0,
        0
      )
    );
  }

  getDateByAddingDaysWithHourAndMinutes(date, days) {
    return new Date(
      Date.UTC(
        date.getUTCFullYear(),
        date.getUTCMonth(),
        date.getUTCDate() + days,
        date.getUTCHours(),
        date.getUTCMinutes(),
        0,
        0
      )
    );
  }

  getDateByAddingMinutes(date, mins) {
    const newDate = new Date(date.getTime());
    newDate.setTime(date.getTime() + mins * 60 * 1000);
    return newDate;
  }

  getDateByHoursDays(date, hours) {
    date.setTime(date.getTime() + hours * 60 * 60 * 1000);
    return date;
  }

  getDateWithOrdinalSuffix(dayOfTheMonth) {
    if (dayOfTheMonth > 3 && dayOfTheMonth < 21) return `${dayOfTheMonth}th`;
    switch (dayOfTheMonth % 10) {
      case 1:
        return `${dayOfTheMonth}st`;
      case 2:
        return `${dayOfTheMonth}nd`;
      case 3:
        return `${dayOfTheMonth}rd`;
      default:
        return `${dayOfTheMonth}th`;
    }
  }

  getStartOfTheDate(date) {
    return new Date(
      Date.UTC(
        date.getUTCFullYear(),
        date.getUTCMonth(),
        date.getUTCDate(),
        0,
        0,
        0,
        0
      )
    );
  }

  getStartOfTheMinuteForNow() {
    let now = new Date();
    now = new Date(
      Date.UTC(
        now.getUTCFullYear(),
        now.getUTCMonth(),
        now.getUTCDate(),
        now.getUTCHours(),
        now.getUTCMinutes(),
        0,
        0
      )
    );
    return now;
  }

  getStartOfTheMinute(date) {
    return new Date(
      Date.UTC(
        date.getUTCFullYear(),
        date.getUTCMonth(),
        date.getUTCDate(),
        date.getUTCHours(),
        date.getUTCMinutes(),
        0,
        0
      )
    );
  }

  getStartOfTheDateByAddingDays(date, days) {
    return new Date(
      Date.UTC(
        date.getUTCFullYear(),
        date.getUTCMonth(),
        date.getUTCDate() + days,
        0,
        0,
        0,
        0
      )
    );
  }

  getStartOfTheDateForToday() {
    let now = new Date();
    now = new Date(
      Date.UTC(
        now.getUTCFullYear(),
        now.getUTCMonth(),
        now.getUTCDate(),
        0,
        0,
        0,
        0
      )
    );
    return now;
  }

  getStartOfMonth() {
    const now = new Date();
    const startOfMonth = new Date(
      Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1, 0, 0, 0, 0)
    );
    return startOfMonth;
  }

  getEndOfTheMonthForToday() {
    let now = new Date();
    now = new Date(
      Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 0, 0, 0, 0, 0)
    );
    return now;
  }

  getStartOfTheDateForTomorrow() {
    let now = new Date();
    now = new Date(
      Date.UTC(
        now.getUTCFullYear(),
        now.getUTCMonth(),
        now.getUTCDate() + 1,
        0,
        0,
        0,
        0
      )
    );
    return now;
  }

  getStartOfTheDateForYesterday() {
    let now = new Date();
    now = new Date(
      Date.UTC(
        now.getUTCFullYear(),
        now.getUTCMonth(),
        now.getUTCDate() - 1,
        0,
        0,
        0,
        0
      )
    );
    return now;
  }

  isTimeWithinRange(fromDate, toDate, date, time, timeZoneOffset) {
    let trelTime = Moment(time, 'hh:mm a');
    trelTime = trelTime.toDate();
    date = new Date(
      Date.UTC(
        date.getUTCFullYear(),
        date.getUTCMonth(),
        date.getUTCDate(),
        trelTime.getHours(),
        trelTime.getMinutes(),
        0,
        0
      )
    );
    if (timeZoneOffset != undefined) {
      date.setSeconds(date.getSeconds() - timeZoneOffset / 1000);
    }

    if (
      fromDate.getTime() <= date.getTime() &&
      toDate.getTime() > date.getTime()
    ) {
      return true;
    }
    return false;
  }

  getStartOfTheDayUTCString(date) {
    const formattedString = Moment(date).format('YYYY-MM-DD 00:00');
    return formattedString;
  }

  getUTCString(date) {
    const formattedString = Moment(date).format('YYYY-MM-DD HH:mm');
    return formattedString;
  }

  isDateWithIn(date, startDate, endDate) {
    date = this.getStartOfTheDate(date);
    startDate = this.getStartOfTheDate(startDate);
    endDate = this.getStartOfTheDate(endDate);

    if (startDate - date <= 0 && endDate - date >= 0) {
      return true;
    }
    return false;
  }

  isDateAfter(date, beginAt) {
    if (beginAt == null) {
      return true;
    }
    date = this.getStartOfTheDate(date);
    let startDate = Moment(beginAt, 'YYYY-MM-DD').toDate();
    startDate = this.getStartOfTheDate(startDate);

    if (startDate - date <= 0) {
      return true;
    }
    return false;
  }

  isLastDayOfMonth(date) {
    return new Date(date.getTime() + 86400000).getDate() === 1;
  }

  currentDate(format = 'DD-MM-YYYY') {
    const date = new Date();
    const formattedString = Moment(date).format(format);
    return formattedString;
  }

  isDateMatchesWithCustomFrequency(
    startDate,
    beginAt,
    keyDate,
    customFrequency
  ) {
    let sDate = this.getStartOfTheDate(startDate);
    if (beginAt) {
      sDate = this.getStartOfTheDate(Moment(beginAt, 'YYYY-MM-DD').toDate());
    }

    const kDate = this.getStartOfTheDate(keyDate);

    const one_day = 1000 * 60 * 60 * 24;

    const date1_ms = sDate.getTime();
    const date2_ms = kDate.getTime();

    const difference_ms = date2_ms - date1_ms;

    const daysDiff = Math.round(difference_ms / one_day);

    if (daysDiff % customFrequency == 0) {
      return true;
    }
    return false;
  }

  // Re-using this method in calculating twice a week frequency i.e every 3rd day.
  isDateAlternativeDay(startDate, beginAt, keyDate, dayOffset = 2) {
    let sDate = this.getStartOfTheDate(startDate);
    if (beginAt) {
      sDate = this.getStartOfTheDate(Moment(beginAt, 'YYYY-MM-DD').toDate());
    }

    const kDate = this.getStartOfTheDate(keyDate);

    const one_day = 1000 * 60 * 60 * 24;

    const date1_ms = sDate.getTime();
    const date2_ms = kDate.getTime();

    const difference_ms = date2_ms - date1_ms;

    const daysDiff = Math.round(difference_ms / one_day);

    if (daysDiff % dayOffset == 0) {
      return true;
    }
    return false;
  }

  isDateFortnight(startDate, beginAt, keyDate, day) {
    let sDate = this.getStartOfTheDate(startDate);
    if (beginAt) {
      sDate = this.getStartOfTheDate(Moment(beginAt, 'YYYY-MM-DD').toDate());
    }
    const kDate = this.getStartOfTheDate(keyDate);

    const one_day = 1000 * 60 * 60 * 24;

    const date1_ms = sDate.getTime();
    const date2_ms = kDate.getTime();

    const difference_ms = date2_ms - date1_ms;

    let offset = day - this.getWeekDay(sDate);

    if (offset < 0) {
      offset = 7 + offset;
    }

    const daysDiff = Math.round(difference_ms / one_day) - offset;

    if (daysDiff % 14 == 0) {
      return true;
    }
    return false;
  }

  secondsToHms(d) {
    d = Number(d);
    const h = Math.floor(d / 3600);
    const m = Math.floor((d % 3600) / 60);
    const s = Math.floor((d % 3600) % 60);

    return { h, m, s };
  }

  getTwelveHoursFormat(time) {
    return new Date(`2020-01-01T${time}Z`).toLocaleTimeString(
      {},
      { timeZone: 'UTC', hour12: true, hour: 'numeric', minute: 'numeric' }
    );
  }

  getEndOfTheDate(date) {
    return new Date(
      Date.UTC(
        date.getUTCFullYear(),
        date.getUTCMonth(),
        date.getUTCDate(),
        23,
        59,
        59,
        999
      )
    );
  }

  // Get date between two dates
  async fetchDatesBetween(startDate, endDate) {
    let dateArr = [];
    if (endDate && endDate !== 'null') {
      let firstDate = Moment(startDate);
      const lastDate = Moment(endDate);
      while (firstDate <= lastDate) {
        dateArr.push(Moment(firstDate).format('YYYY-MM-DD'));
        firstDate = Moment(firstDate).add(1, 'days');
      }
    } else {
      dateArr = [startDate];
    }
    return dateArr;
  }

  async getLastNDaysOrMonths(daysOrMonthsWithIn, subractByDaysOrMonths) {
    const dateObjects = [];
    // eslint-disable-next-line no-plusplus
    for (let i = daysOrMonthsWithIn; i >= 1; i--) {
      dateObjects.push({
        date: Moment()
          .subtract(i - 1, subractByDaysOrMonths)
          .format('YYYY-MM-DD'),
      });
    }
    return dateObjects;
  }

  getDDMMYYYYDate(date) {
    const year = date.getFullYear();

    let month = (1 + date.getMonth()).toString();
    month = month.length > 1 ? month : `0${month}`;

    let day = date.getDate().toString();
    day = day.length > 1 ? day : `0${day}`;

    return `${day}/${month}/${year}`;
  }
};
