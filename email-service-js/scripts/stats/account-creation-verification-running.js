/* eslint-disable no-console */
const Table = require('cli-table3');
const moment = require('moment');
const { getUserCountsByStatusAndProvider } = require('../../query/rawQuery');

async function formatAndPrintResults(label, results) {
  const summary = {
    total: 0,
    google: 0,
    apple: 0,
    emailPassword: 0,
    unverified: 0,
  };

  results.forEach((row) => {
    summary.total += row.count;
    if (row.provider_name === 'google') {
      summary.google += row.count;
    } else if (row.provider_name === 'apple') {
      summary.apple += row.count;
    } else if (row.provider_name === 'cognito') {
      summary.emailPassword += row.count;
      if (row.status === 4) {
        summary.unverified += row.count;
      }
    }
  });

  const table = new Table({
    head: [
      'Account Created',
      'Google',
      'Apple',
      'Email/Password',
      'Unverified',
    ],
    colWidths: [20, 10, 10, 15, 10],
  });

  table.push([
    summary.total,
    summary.google,
    summary.apple,
    summary.emailPassword,
    summary.unverified,
  ]);

  console.log(`${label}\n`);
  console.log(table.toString());
}

async function prettyPrintRows() {
  try {
    // Calculate dates for 30 days and 90 days ago
    const date30DaysAgo = moment()
      .subtract(30, 'days')
      .format('YYYY-MM-DD HH:mm:ss');
    const date90DaysAgo = moment()
      .subtract(90, 'days')
      .format('YYYY-MM-DD HH:mm:ss');

    // Execute the query for the last 30 days
    const results30Days = await getUserCountsByStatusAndProvider(date30DaysAgo);
    await formatAndPrintResults(
      'User Status by Provider (Last 30 Days)',
      results30Days
    );

    // Execute the query for the last 90 days
    const results90Days = await getUserCountsByStatusAndProvider(date90DaysAgo);
    await formatAndPrintResults(
      'User Status by Provider (Last 90 Days)',
      results90Days
    );
  } catch (error) {
    console.error('Error occurred while retrieving data:', error);
  }
}

prettyPrintRows();
