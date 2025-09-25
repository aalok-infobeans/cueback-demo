/* eslint-disable no-console */
const Table = require('cli-table3');
const moment = require('moment');
const { getUsersWithMoreThanOneMemory } = require('../../query/rawQuery');

async function prettyPrintRows() {
  try {
    const results = await getUsersWithMoreThanOneMemory();

    const table = new Table({
      head: [
        'Primary Email',
        'Created At',
        'Number of Memories',
        'First Memory Created At',
      ],
      colWidths: [30, 25, 20, 25],
    });

    results.forEach((row) => {
      table.push([
        row.primary_email,
        moment(row.created_at).format('MM/DD/YYYY HH:mm:ss'),
        row.num_memories,
        moment(row.first_memory_created_at).format('MM/DD/YYYY HH:mm:ss'),
      ]);
    });

    console.log(table.toString());
  } catch (error) {
    console.error('Error occurred while retrieving data:', error);
  }
}

prettyPrintRows();
