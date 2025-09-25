module.exports = {
  up: (queryInterface, Sequelize) => {
    return Promise.all([
      queryInterface.sequelize.query(
        'ALTER TABLE `media` CHANGE COLUMN `title` `cron_process_info` VARCHAR(255) NULL DEFAULT NULL'
      ),
      queryInterface.sequelize.query(
        'ALTER TABLE `media` CHANGE COLUMN `description` `cron_process_description` TEXT NULL DEFAULT NULL'
      ),
      queryInterface.addColumn(
        'media', // table name
        'title',
        {
          type: Sequelize.STRING(255),
        }
      ),
      queryInterface.addColumn(
        'media', // table name
        'caption',
        {
          type: Sequelize.TEXT,
        }
      ),
    ]);
  },
};
