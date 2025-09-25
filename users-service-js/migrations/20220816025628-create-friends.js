module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('friend', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.BIGINT(20),
      },
      requester_id: {
        allowNull: false,
        type: Sequelize.UUID,
        onDelete: 'CASCADE',
        references: {
          model: 'user',
          key: 'cognito_uid',
        },
      },
      requestee_id: {
        allowNull: false,
        type: Sequelize.UUID,
      },
      is_approved: {
        allowNull: false,
        type: Sequelize.TINYINT,
        defaultValue: 0,
        comment: '0 => Pending, 1 => Decline, 2 => Approved',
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
    await queryInterface.dropTable('friend');
  },
};
