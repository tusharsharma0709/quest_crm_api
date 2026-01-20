module.exports = (sequelize, DataTypes) => {
  const TaskType = sequelize.define(
    'TaskType',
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
      tableName: 'task_types',
      underscored: true
    }
  );

  return TaskType;
};