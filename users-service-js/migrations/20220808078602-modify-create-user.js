module.exports = {
  up: (queryInterface) => {
    return Promise.all([
      queryInterface.sequelize.query(
        'ALTER TABLE `user` CHANGE COLUMN `id` `id` BIGINT(20) NOT NULL , DROP PRIMARY KEY'
      ),
      queryInterface.sequelize.query(
        'ALTER TABLE `user` ADD CONSTRAINT `composite_pk` PRIMARY KEY (`id`, `cognito_uid`)'
      ),
      queryInterface.sequelize.query(
        'ALTER TABLE `user` CHANGE `id` `id` BIGINT(20) NOT NULL AUTO_INCREMENT'
      ),
    ]);
  },
  down: (queryInterface) => {
    return Promise.all([
      queryInterface.sequelize.query(
        'ALTER TABLE `user` DROP PRIMARY KEY,ADD PRIMARY KEY (id)'
      ),
    ]);
  },
};
