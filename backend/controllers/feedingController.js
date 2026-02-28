const Feeding = require('../models/Feeding');

// 获取喂养记录列表
const getFeedings = async (req, res) => {
  try {
    const feedings = await Feeding.find({ userId: req.user.id });
    res.json(feedings);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// 创建喂养记录
const createFeeding = async (req, res) => {
  try {
    const { babyId, type, amount, startTime, endTime, notes } = req.body;
    
    const feeding = new Feeding({
      babyId,
      userId: req.user.id,
      type,
      amount,
      startTime,
      endTime,
      notes
    });
    
    await feeding.save();
    res.json(feeding);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// 获取喂养记录详情
const getFeedingById = async (req, res) => {
  try {
    const feeding = await Feeding.findOne({ _id: req.params.id, userId: req.user.id });
    if (!feeding) {
      return res.status(404).json({ message: 'Feeding record not found' });
    }
    res.json(feeding);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// 更新喂养记录
const updateFeeding = async (req, res) => {
  try {
    const { type, amount, startTime, endTime, notes } = req.body;
    const feeding = await Feeding.findOne({ _id: req.params.id, userId: req.user.id });
    
    if (!feeding) {
      return res.status(404).json({ message: 'Feeding record not found' });
    }
    
    // 更新字段
    if (type) feeding.type = type;
    if (amount) feeding.amount = amount;
    if (startTime) feeding.startTime = startTime;
    if (endTime) feeding.endTime = endTime;
    if (notes) feeding.notes = notes;
    
    await feeding.save();
    res.json(feeding);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// 删除喂养记录
const deleteFeeding = async (req, res) => {
  try {
    const feeding = await Feeding.findOne({ _id: req.params.id, userId: req.user.id });
    if (!feeding) {
      return res.status(404).json({ message: 'Feeding record not found' });
    }
    
    await feeding.remove();
    res.json({ message: 'Feeding record deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// 获取指定宝宝的喂养记录
const getFeedingsByBabyId = async (req, res) => {
  try {
    const feedings = await Feeding.find({ babyId: req.params.babyId, userId: req.user.id });
    res.json(feedings);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getFeedings,
  createFeeding,
  getFeedingById,
  updateFeeding,
  deleteFeeding,
  getFeedingsByBabyId
};