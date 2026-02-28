const express = require('express');
const cors = require('cors');
const { connectDB } = require('./config/db');

// 导入路由
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const babyRoutes = require('./routes/babies');
const feedingRoutes = require('./routes/feedings');
const excretionRoutes = require('./routes/excretions');
const massageRoutes = require('./routes/massages');
const cleaningRoutes = require('./routes/cleanings');
const sleepRoutes = require('./routes/sleeps');
const healthRoutes = require('./routes/healths');
const reminderRoutes = require('./routes/reminders');
const statisticsRoutes = require('./routes/statistics');

const app = express();

// 中间件
app.use(cors());
app.use(express.json());

// 连接数据库
console.log('Connecting to database...');
connectDB().then(() => {
  console.log('Database connection attempt completed');
}).catch((error) => {
  console.error('Database connection error:', error);
});

// 路由
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/babies', babyRoutes);
app.use('/api/feedings', feedingRoutes);
app.use('/api/excretions', excretionRoutes);
app.use('/api/massages', massageRoutes);
app.use('/api/cleanings', cleaningRoutes);
app.use('/api/sleeps', sleepRoutes);
app.use('/api/healths', healthRoutes);
app.use('/api/reminders', reminderRoutes);
app.use('/api/statistics', statisticsRoutes);

// 健康检查
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;