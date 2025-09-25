/* eslint-disable security/detect-non-literal-fs-filename */
/* eslint-disable security/detect-non-literal-require */
/* eslint-disable import/no-dynamic-require */
const fs = require('fs');
const path = require('path');
const Sequelize = require('sequelize');
const contextLogger = require('../../core/logger');

const { dbConfig, serviceDatabaseName } = require(path.join(
  __dirname,
  '../..',
  'config',
  'config.js'
));
const basename = path.basename(__filename);
const logger = contextLogger.getContext('', {
  file: 'index.js',
});
const options = {
  define: {
    // prevent sequelize from pluralizing table names
    freezeTableName: true,
    underscored: true,
  },
};
const memorydb = {};
const memorydbinstance = new Sequelize(
  serviceDatabaseName.memorydb,
  dbConfig.username,
  dbConfig.password,
  {
    host: dbConfig.host,
    dialect: dbConfig.dialect,
    pool: dbConfig.pool,
    logging: (msg) => logger.debug(msg),
    options,
  }
);

memorydbinstance
  .authenticate()
  .then((result) => {
    logger.info('Memory database connected succesfully', result);
  })
  .catch((error) => {
    logger.error('Error during memory database connection', error);
  });

fs.readdirSync(__dirname)
  .filter((file) => {
    return (
      file.indexOf('.') !== 0 && file !== basename && file.slice(-3) === '.js'
    );
  })
  .forEach((file) => {
    // eslint-disable-next-line global-require
    const model = require(path.join(__dirname, file))(
      memorydbinstance,
      Sequelize.DataTypes
    );
    memorydb[model.name] = model;
  });

Object.keys(memorydb).forEach((modelName) => {
  if (memorydb[modelName].associate) {
    memorydb[modelName].associate(memorydb);
  }
});

memorydb.sequelize = memorydbinstance;
memorydb.Sequelize = Sequelize;
module.exports = memorydb;
