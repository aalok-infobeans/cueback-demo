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
const userdb = {};
const userdbinstance = new Sequelize(
  serviceDatabaseName.userdb,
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

userdbinstance
  .authenticate()
  .then((result) => {
    logger.info('User database connected succesfully', result);
  })
  .catch((error) => {
    logger.error('Error during user database connection', error);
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
      userdbinstance,
      Sequelize.DataTypes
    );
    userdb[model.name] = model;
  });

Object.keys(userdb).forEach((modelName) => {
  if (userdb[modelName].associate) {
    userdb[modelName].associate(userdb);
  }
});

userdb.sequelize = userdbinstance;
userdb.Sequelize = Sequelize;
module.exports = userdb;
