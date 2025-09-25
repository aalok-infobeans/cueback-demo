module.exports = {
  up: (queryInterface) => {
    return Promise.all([
      queryInterface.sequelize.transaction((transaction) =>
        Promise.all([
          // Step 1: Copy preferences key from config to config_old
          queryInterface.sequelize.query(
            `
            UPDATE user
            SET config_old = JSON_OBJECT('preferences', JSON_EXTRACT(config, '$.preferences'))
            WHERE JSON_CONTAINS_PATH(config, 'one', '$.preferences');
            `,
            { transaction }
          ),

          // Step 2: Remove preferences key from config
          queryInterface.sequelize.query(
            `
            UPDATE user
            SET config = JSON_REMOVE(config, '$.preferences')
            WHERE JSON_CONTAINS_PATH(config, 'one', '$.preferences');
            `,
            { transaction }
          ),
        ])
      ),
    ]);
  },
  down: () => {
    // Down operation for this migration is not implemented due to potential data loss.
    return Promise.resolve();
  },
};
