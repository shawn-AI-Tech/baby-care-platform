const Health = require('../models/Health');

// 创建健康记录
const createHealth = async (req, res) => {
  try {
    const { babyId, userId, type, value, time, notes, doctor, hospital } = req.body;
    
    const health = await Health.create({
      babyId,
      userId,
      type,
      value,
      time,
      notes,
      doctor,
      hospital
    });
    
    res.json(health);
  } catch (error) {
    console.error('Create health error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// 获取健康记录列表
const getHealths = async (req, res) => {
  try {
    const { babyId } = req.query;
    
    const healths = await Health.findAll({
      where: babyId ? { babyId } : {}
    });
    
    res.json(healths);
  } catch (error) {
    console.error('Get healths error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// 按宝宝ID获取健康记录
const getHealthsByBabyId = async (req, res) => {
  try {
    const { babyId } = req.params;
    
    const healths = await Health.findAll({
      where: { babyId }
    });
    
    res.json(healths);
  } catch (error) {
    console.error('Get healths by baby id error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// 获取单个健康记录
const getHealth = async (req, res) => {
  try {
    const { id } = req.params;
    
    const health = await Health.findByPk(id);
    if (!health) {
      return res.status(404).json({ message: 'Health record not found' });
    }
    
    res.json(health);
  } catch (error) {
    console.error('Get health error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// 更新健康记录
const updateHealth = async (req, res) => {
  try {
    const { id } = req.params;
    const { babyId, userId, type, value, time, notes, doctor, hospital } = req.body;
    
    const health = await Health.findByPk(id);
    if (!health) {
      return res.status(404).json({ message: 'Health record not found' });
    }
    
    await health.update({
      babyId,
      userId,
      type,
      value,
      time,
      notes,
      doctor,
      hospital
    });
    
    res.json(health);
  } catch (error) {
    console.error('Update health error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// 删除健康记录
const deleteHealth = async (req, res) => {
  try {
    const { id } = req.params;
    
    const health = await Health.findByPk(id);
    if (!health) {
      return res.status(404).json({ message: 'Health record not found' });
    }
    
    await health.destroy();
    
    res.json({ message: 'Health record deleted' });
  } catch (error) {
    console.error('Delete health error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  createHealth,
  getHealths,
  getHealthsByBabyId,
  getHealth,
  updateHealth,
  deleteHealth
};