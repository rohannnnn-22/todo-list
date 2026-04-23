const { DataTypes, Model } = require('sequelize');

class Task extends Model {
  static initialize(sequelize) {
    Task.init(
      {
        id: {
          type: DataTypes.UUID,
          defaultValue: DataTypes.UUIDV4,
          primaryKey: true,
        },
        title: {
          type: DataTypes.STRING,
          allowNull: false,
          validate: {
            notEmpty: true,
          },
        },
        description: {
          type: DataTypes.TEXT,
          allowNull: true,
        },
        status: {
          type: DataTypes.ENUM('Pending', 'In-Progress', 'Completed'),
          allowNull: false,
          defaultValue: 'Pending',
        },
        dueDate: {
          type: DataTypes.DATE,
          allowNull: true,
        },
      },
      {
        sequelize,
        modelName: 'Task',
        tableName: 'tasks',
        timestamps: true,
      }
    );

    return Task;
  }
}

module.exports = Task;
