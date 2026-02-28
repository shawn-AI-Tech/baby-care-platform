const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Health = sequelize.define('Health', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  babyId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  type: {
    type: DataTypes.STRING,
    allowNull: false
  },
  value: {
    type: DataTypes.STRING,
    allowNull: false
  },
  time: {
    type: DataTypes.DATE,
    allowNull: false
  },
  notes: {
    type: DataTypes.STRING,
    allowNull: true
  },
  doctor: {
    type: DataTypes.STRING,
    allowNull: true
  },
  hospital: {
    type: DataTypes.STRING,
    allowNull: true
  }
}, {
  tableName: 'healths',
  timestamps: true
});

module.exports = Health;