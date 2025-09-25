/* eslint-disable no-console */
const Table = require('cli-table3');
const { getSuccessfulLoginCountsByProvider } = require('../../query/rawQuery');

async function formatAndPrintResults(label, results) {
  const summary = {
    total: 0,
    cognito: 0,
    google: 0,
    apple: 0,
  };

  results.forEach((row) => {
    summary.total += row.count;
    if (row.provider_name === 'cognito') {
      summary.cognito += row.count;
    } else if (row.provider_name === 'google') {
      summary.google += row.count;
    } else if (row.provider_name === 'apple') {
      summary.apple += row.count;
    }
  });

  const table = new Table({
    head: [
      'Successfully Logged In',
      'Cognito User',
      'Google Sign In',
      'Apple Sign In',
    ],
    colWidths: [25, 15, 15, 15],
  });

  table.push([summary.total, summary.cognito, summary.google, summary.apple]);

  console.log(`${label}\n`);
  console.log(table.toString());
}

async function prettyPrintRows() {
  try {
    const results = await getSuccessfulLoginCountsByProvider();
    await formatAndPrintResults(
      'Migrated Users Successful Login Count',
      results
    );
  } catch (error) {
    console.error('Error occurred while retrieving data:', error);
  }
}

prettyPrintRows();
