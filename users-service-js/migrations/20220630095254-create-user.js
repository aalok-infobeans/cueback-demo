module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('user', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.BIGINT(20),
      },
      cognito_uid: {
        type: Sequelize.UUID,
        allowNull: false,
        unique: true,
      },
      first_name: {
        type: Sequelize.STRING(50),
      },
      middle_name: {
        type: Sequelize.STRING(50),
      },
      last_name: {
        type: Sequelize.STRING(50),
      },
      mobile: {
        type: Sequelize.STRING(15),
      },
      primary_email: {
        type: Sequelize.STRING(50),
      },
      secondary_email: {
        type: Sequelize.STRING(50),
      },
      password: {
        type: Sequelize.STRING(32),
      },
      registered_at: {
        type: Sequelize.DATE,
      },
      last_login_at: {
        type: Sequelize.DATE,
      },
      dormetory_id: {
        type: Sequelize.BIGINT(20),
      },
      state_id: {
        type: Sequelize.INTEGER,
      },
      country_id: {
        type: Sequelize.INTEGER,
      },
      role_id: {
        type: Sequelize.BIGINT(20),
        references: {
          model: 'role',
          key: 'id',
        },
      },
      referral_code: {
        type: Sequelize.STRING(50),
      },
      is_reffered: {
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      },
      address1: {
        type: Sequelize.STRING(50),
      },
      address2: {
        type: Sequelize.STRING(50),
      },
      status: {
        type: Sequelize.INTEGER,
      },
      zip_code: {
        type: Sequelize.STRING(10),
      },
      device_id: {
        type: Sequelize.STRING,
      },
      created_at: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
      updated_at: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal(
          'CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP'
        ),
      },
    });
  },
  async down(queryInterface) {
    await queryInterface.dropTable('user');
  },
};
