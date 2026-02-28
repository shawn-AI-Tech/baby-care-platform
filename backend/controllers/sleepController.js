const Sleep = require('../models/Sleep');

// 创建睡眠记录
const createSleep = async (req, res) => {
  try {
    const { babyId, userId, startTime, endTime, duration, quality, environment, notes } = req.body;
    
    const sleep = await Sleep.create({
      babyId,
      userId,
      startTime,
      endTime,
      duration,
      quality,
      environment,
      notes
    });
    
    res.json(sleep);
  } catch (error) {
    console.error('Create sleep error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// 获取睡眠记录列表
const getSleeps = async (req, res) => {
  try {
    const { babyId } = req.query;
    
    const sleeps = await Sleep.findAll({
      where: babyId ? { babyId } : {}
    });
    
    res.json(sleeps);
  } catch (error) {
    console.error('Get sleeps error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// 按宝宝ID获取睡眠记录
const getSleepsByBabyId = async (req, res) => {
  try {
    const { babyId } = req.params;
    
    const sleeps = await Sleep.findAll({
      where: { babyId }
    });
    
    res.json(sleeps);
  } catch (error) {
    console.error('Get sleeps by baby id error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// 获取单个睡眠记录
const getSleep = async (req, res) => {
  try {
    const { id } = req.params;
    
    const sleep = await Sleep.findByPk(id);
    if (!sleep) {
      return res.status(404).json({ message: 'Sleep record not found' });
    }
    
    res.json(sleep);
  } catch (error) {
    console.error('Get sleep error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// 更新睡眠记录
const updateSleep = async (req, res) => {
  try {
    const { id } = req.params;
    const { babyId, userId, startTime, endTime, duration, quality, environment, notes } = req.body;
    
    const sleep = await Sleep.findByPk(id);
    if (!sleep) {
      return res.status(404).json({ message: 'Sleep record not found' });
    }
    
    await sleep.update({
      babyId,
      userId,
      startTime,
      endTime,
      duration,
      quality,
      environment,
      notes
    });
    
    res.json(sleep);
  } catch (error) {
    console.error('Update sleep error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// 删除睡眠记录
const deleteSleep = async (req, res) => {
  try {
    const { id } = req.params;
    
    const sleep = await Sleep.findByPk(id);
    if (!sleep) {
      return res.status(404).json({ message: 'Sleep record not found' });
    }
    
    await sleep.destroy();
    
    res.json({ message: 'Sleep record deleted' });
  } catch (error) {
    console.error('Delete sleep error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  createSleep,
  getSleeps,
  getSleep,
  updateSleep,
  deleteSleep
};