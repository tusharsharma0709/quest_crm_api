module.exports = (sequelize, DataTypes) => {
  const TaskStatus = sequelize.define(
    'TaskStatus',
    {
      name: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
      },
      is_active: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
      }
    },
    {
      tableName: 'task_statuses',
      underscored: true
    }
  );

  return TaskStatus;
};