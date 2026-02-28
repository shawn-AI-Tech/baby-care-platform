const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { Op } = require('sequelize');
const User = require('../models/User');

// 注册
const register = async (req, res) => {
  try {
    console.log('Register request received:', req.body);
    const { username, email, phone, password } = req.body;
    
    // 检查用户是否已存在
    console.log('Checking if user exists...');
    const existingUser = await User.findOne({
      where: {
        [Op.or]: [{ email }, { phone }]
      }
    });
    if (existingUser) {
      console.log('User already exists:', email, phone);
      return res.status(400).json({ message: 'User already exists' });
    }
    
    // 加密密码
    console.log('Hashing password...');
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    
    // 创建用户
    console.log('Creating user...');
    const user = await User.create({
      username,
      email,
      phone,
      password: hashedPassword,
      avatar: null,
      role: '家长'
    });
    
    console.log('User saved successfully:', user.id);
    
    // 生成token
    console.log('Generating token...');
    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET || 'your-secret-key', { expiresIn: '30d' });
    
    console.log('Register successful');
    res.json({ token, user: { id: user.id, username: user.username, email: user.email, phone: user.phone, avatar: user.avatar, role: user.role } });
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// 登录
const login = async (req, res) => {
  try {
    console.log('Login request received:', req.body);
    const { email, password } = req.body;
    
    // 检查用户是否存在
    console.log('Checking if user exists...');
    const user = await User.findOne({ where: { email } });
    if (!user) {
      console.log('User not found:', email);
      return res.status(400).json({ message: 'Invalid credentials' });
    }
    
    // 验证密码
    console.log('Verifying password...');
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      console.log('Password mismatch');
      return res.status(400).json({ message: 'Invalid credentials' });
    }
    
    // 生成token
    console.log('Generating token...');
    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET || 'your-secret-key', { expiresIn: '30d' });
    
    console.log('Login successful');
    res.json({ token, user: { id: user.id, username: user.username, email: user.email, phone: user.phone, avatar: user.avatar, role: user.role } });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  register,
  login
};