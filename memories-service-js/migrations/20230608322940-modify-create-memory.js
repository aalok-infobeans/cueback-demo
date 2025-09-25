module.exports = {
  up: (queryInterface) => {
    return Promise.all([
      queryInterface.sequelize.query(
        'ALTER TABLE memory CHANGE COLUMN is_image is_image TINYINT(1) NULL DEFAULT 0'
      ),
      queryInterface.sequelize.query(
        'ALTER TABLE memory CHANGE COLUMN is_tag is_tag TINYINT(1) NULL DEFAULT 0'
      ),
      queryInterface.sequelize.query(
        'ALTER TABLE memory CHANGE COLUMN is_collection is_collection TINYINT(1) NULL DEFAULT 0'
      ),
      queryInterface.sequelize.query(
        'ALTER TABLE memory CHANGE COLUMN allow_comment allow_comment TINYINT(1) NULL DEFAULT 0'
      ),
      queryInterface.sequelize.query('UPDATE memory SET is_collection = 0'),
      queryInterface.sequelize.query('UPDATE memory SET is_tag = 0'),
      queryInterface.sequelize.query('UPDATE memory SET is_image = 0'),
      queryInterface.sequelize.query('UPDATE memory SET allow_comment = 0'),
    ]);
  },
};
