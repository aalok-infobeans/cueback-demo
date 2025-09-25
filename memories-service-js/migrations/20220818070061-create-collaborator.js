module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('memory_collaborator', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.BIGINT(20),
      },
      memory_id: {
        type: Sequelize.BIGINT(20),
        onDelete: 'CASCADE',
        references: {
          model: 'memory',
          key: 'id',
        },
      },
      user_id: {
        type: Sequelize.UUID,
      },
      reminded: {
        type: Sequelize.BOOLEAN,
        defaultValue: false,
      },
      color: {
        type: Sequelize.STRING(50),
      },
      action_status: {
        type: Sequelize.TINYINT(1),
        defaultValue: 0,
        comment:
          '0 => Active, 1 => Contributed, 2 => Removed, 3 => Left, 4 => Rejoined',
      },
      last_action_date: {
        type: Sequelize.DATE,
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
    await queryInterface.dropTable('memory_collaborator');
  },
};
