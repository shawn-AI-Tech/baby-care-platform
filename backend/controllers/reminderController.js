const Reminder = require('../models/Reminder');

// 创建提醒
const createReminder = async (req, res) => {
  try {
    const { babyId, userId, type, title, description, time, repeat, status } = req.body;
    
    const reminder = await Reminder.create({
      babyId,
      userId,
      type,
      title,
      description,
      time,
      repeat,
      status
    });
    
    res.json(reminder);
  } catch (error) {
    console.error('Create reminder error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// 获取提醒列表
const getReminders = async (req, res) => {
  try {
    const { babyId, userId, status } = req.query;
    
    const where = {};
    if (babyId) where.babyId = babyId;
    if (userId) where.userId = userId;
    if (status) where.status = status;
    
    const reminders = await Reminder.findAll({
      where,
      order: [['time', 'ASC']]
    });
    
    res.json(reminders);
  } catch (error) {
    console.error('Get reminders error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// 按宝宝ID获取提醒
const getRemindersByBabyId = async (req, res) => {
  try {
    const { babyId } = req.params;
    
    const reminders = await Reminder.findAll({
      where: { babyId },
      order: [['time', 'ASC']]
    });
    
    res.json(reminders);
  } catch (error) {
    console.error('Get reminders by baby id error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// 获取单个提醒
const getReminder = async (req, res) => {
  try {
    const { id } = req.params;
    
    const reminder = await Reminder.findByPk(id);
    if (!reminder) {
      return res.status(404).json({ message: 'Reminder not found' });
    }
    
    res.json(reminder);
  } catch (error) {
    console.error('Get reminder error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// 更新提醒
const updateReminder = async (req, res) => {
  try {
    const { id } = req.params;
    const { babyId, userId, type, title, description, time, repeat, status } = req.body;
    
    const reminder = await Reminder.findByPk(id);
    if (!reminder) {
      return res.status(404).json({ message: 'Reminder not found' });
    }
    
    await reminder.update({
      babyId,
      userId,
      type,
      title,
      description,
      time,
      repeat,
      status
    });
    
    res.json(reminder);
  } catch (error) {
    console.error('Update reminder error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// 删除提醒
const deleteReminder = async (req, res) => {
  try {
    const { id } = req.params;
    
    const reminder = await Reminder.findByPk(id);
    if (!reminder) {
      return res.status(404).json({ message: 'Reminder not found' });
    }
    
    await reminder.destroy();
    
    res.json({ message: 'Reminder deleted' });
  } catch (error) {
    console.error('Delete reminder error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  createReminder,
  getReminders,
  getRemindersByBabyId,
  getReminder,
  updateReminder,
  deleteReminder
};