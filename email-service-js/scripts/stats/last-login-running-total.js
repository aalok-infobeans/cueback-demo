/* eslint-disable no-console */
const Table = require('cli-table3');
const moment = require('moment');
const { getLoginCountsByUserType } = require('../../query/rawQuery');

async function formatAndPrintResults(label, results) {
  const summary = {
    migrated: 0,
    nonMigrated: 0,
    total: 0,
  };

  results.forEach((row) => {
    if (row.is_msm_user) {
      summary.migrated += row.count;
    } else {
      summary.nonMigrated += row.count;
    }
    summary.total += row.count;
  });

  const table = new Table({
    head: [
      'Last active Total',
      'Last active Migrated',
      'Last active Non-Migrated',
    ],
    colWidths: [10, 10, 15],
  });

  table.push([summary.total, summary.migrated, summary.nonMigrated]);

  console.log(`${label}\n`);
  console.log(table.toString());
}

async function prettyPrintRows() {
  try {
    // Calculate the date for the query
    const date = moment().subtract(30, 'days').format('YYYY-MM-DD HH:mm:ss');

    // Execute the query
    const results = await getLoginCountsByUserType(date);
    await formatAndPrintResults(
      'Last active time migrated vs non-migrated users (Last 30 Days)',
      results
    );
  } catch (error) {
    console.error('Error occurred while retrieving data:', error);
  }
}

prettyPrintRows();
