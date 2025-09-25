const { DateTime, Interval } = require('luxon');

const onboardingYears = [12, 14, 16, 18, 20, 22, 24];

const normalize = (date, interval) => {
  const globalReset = { millisecond: 0, second: 0, minute: 0, hour: 0 };
  const monthReset = { ...globalReset, day: 1 };
  const yearReset = { ...monthReset, month: 1 };
  let intervalReset = null;

  if (interval === 'month') {
    intervalReset = monthReset;
  } else if (interval === 'year') {
    intervalReset = yearReset;
  }

  return date.set({ ...globalReset, ...intervalReset });
};

const addMemoriesToColumns = (columns, memories, interval) => {
  return memories.reduce((accColumns, memory) => {
    const occurredDate = DateTime.fromISO(memory.date.occurred);
    const normalizedDate = normalize(occurredDate, interval);
    const column = accColumns.find((col) => col.start.equals(normalizedDate));

    if (column) {
      if (!column.memories) {
        column.memories = [];
      }
      column.memories.push(memory);
    } else {
      accColumns.push({
        start: normalizedDate,
        memories: [memory],
        cues: {
          movies: [],
          books: [],
          tvShows: [],
          news: [],
          songs: [],
        },
        cuesInStack: [],
        showCueStack: false,
      });
    }

    return accColumns;
  }, columns);
};

const addGapsToColumns = (columns, interval) => {
  return columns
    .sort((a, b) => a.start.toMillis() - b.start.toMillis())
    .filter(
      (column, i) =>
        i === 0 ||
        i === columns.length - 1 ||
        (column.memories.length && column.memories.length > 0) ||
        (column.prompts && column.prompts.length > 0)
    )
    .reduce((accumulatedColumns, column) => {
      const lastColumn = accumulatedColumns[accumulatedColumns.length - 1];

      if (lastColumn) {
        const lastColumnEnd = lastColumn.end || lastColumn.start;

        let diff;
        switch (interval) {
          case 'day':
            diff = Interval.fromDateTimes(
              lastColumnEnd,
              column.start
            ).toDuration('days').days;
            break;
          case 'month':
            diff = Interval.fromDateTimes(
              lastColumnEnd,
              column.start
            ).toDuration('months').months;
            break;
          case 'year':
            diff = Interval.fromDateTimes(
              lastColumnEnd,
              column.start
            ).toDuration('years').years;
            break;
          default:
            throw new Error('Invalid interval');
        }

        if (diff > 1) {
          const normalizedStart = normalize(
            lastColumnEnd.plus({ [interval]: 1 }),
            interval
          );
          const normalizedEnd = normalize(
            column.start.minus({ [interval]: 1 }),
            interval
          );

          accumulatedColumns.push({
            start: normalizedStart,
            end:
              +normalizedEnd !== +normalizedStart ? normalizedEnd : undefined,
            cues: {
              movies: [],
              books: [],
              tvShows: [],
              news: [],
              songs: [],
            },
            cuesInStack: [],
            showCueStack: false,
          });
        }
      }

      accumulatedColumns.push(column);
      return accumulatedColumns;
    }, []);
};

const formatMemoriesInColumns = (memories, interval, birthYear, cues) => {
  // get birthyear from props

  const today = DateTime.now();
  // If birthYear is provided, get the date of birth
  const lowerBound = birthYear
    ? DateTime.fromFormat(birthYear.toString(), 'yyyy').minus({ years: 100 }) // Subtract 100 years from the birth year
    : today.minus({ years: 12 });

  const upperBound = today;

  const initialColumns = [
    {
      start: normalize(lowerBound, interval),
      memories: [],
      cues,
      cuesInStack: [],
      showCueStack: false,
    },
    {
      start: normalize(upperBound, interval),
      memories: [],
      cues,
      cuesInStack: [],
      showCueStack: false,
    },
    ...onboardingYears.map((year) => ({
      start: normalize(lowerBound.plus({ years: year }), interval),
      memories: [],
      cues,
      cuesInStack: [],
      showCueStack: false,
    })),
  ];

  const columnsWithMemories = addMemoriesToColumns(
    initialColumns,
    memories !== null && memories !== undefined ? memories : [],
    interval
  );

  const columnsWithGaps = addGapsToColumns(columnsWithMemories, interval);

  const dates = columnsWithGaps.map((col) => ({
    start: col.start.toISO(),
    end: col.end ? col.end.toISO() : null, // Ensure null remains null
  }));

  // serialize all start and end timestamps to ISO
  const updatedColumnsWithGaps = columnsWithGaps.map((col) => ({
    ...col,
    start: col.start.toISO(),
    end: col.end ? col.end.toISO() : undefined,
  }));

  return {
    columns: updatedColumnsWithGaps,
    dates,
  };
};

module.exports = {
  normalize,
  addMemoriesToColumns,
  formatMemoriesInColumns,
};
