const { Sequelize } = require('sequelize');

// 创建SQLite数据库连接
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: './baby_care.db',
  logging: console.log
});

// 测试数据库连接
const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('SQLite connected successfully');
    // 同步数据库模型
    await sequelize.sync({ alter: true });
    console.log('Database synchronized');
  } catch (error) {
    console.error('SQLite connection error:', error);
    // 不退出进程，允许应用继续运行
    console.log('Continuing without database connection');
  }
};

module.exports = { sequelize, connectDB };