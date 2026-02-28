const Excretion = require('../models/Excretion');

// 获取排泄记录列表
const getExcretions = async (req, res) => {
  try {
    const excretions = await Excretion.find({ userId: req.user.id });
    res.json(excretions);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// 创建排泄记录
const createExcretion = async (req, res) => {
  try {
    const { babyId, type, color, texture, amount, notes, time } = req.body;
    
    const excretion = new Excretion({
      babyId,
      userId: req.user.id,
      type,
      color,
      texture,
      amount,
      notes,
      time
    });
    
    await excretion.save();
    res.json(excretion);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// 获取排泄记录详情
const getExcretionById = async (req, res) => {
  try {
    const excretion = await Excretion.findOne({ _id: req.params.id, userId: req.user.id });
    if (!excretion) {
      return res.status(404).json({ message: 'Excretion record not found' });
    }
    res.json(excretion);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// 更新排泄记录
const updateExcretion = async (req, res) => {
  try {
    const { type, color, texture, amount, notes, time } = req.body;
    const excretion = await Excretion.findOne({ _id: req.params.id, userId: req.user.id });
    
    if (!excretion) {
      return res.status(404).json({ message: 'Excretion record not found' });
    }
    
    // 更新字段
    if (type) excretion.type = type;
    if (color) excretion.color = color;
    if (texture) excretion.texture = texture;
    if (amount) excretion.amount = amount;
    if (notes) excretion.notes = notes;
    if (time) excretion.time = time;
    
    await excretion.save();
    res.json(excretion);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// 删除排泄记录
const deleteExcretion = async (req, res) => {
  try {
    const excretion = await Excretion.findOne({ _id: req.params.id, userId: req.user.id });
    if (!excretion) {
      return res.status(404).json({ message: 'Excretion record not found' });
    }
    
    await excretion.remove();
    res.json({ message: 'Excretion record deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// 获取指定宝宝的排泄记录
const getExcretionsByBabyId = async (req, res) => {
  try {
    const excretions = await Excretion.find({ babyId: req.params.babyId, userId: req.user.id });
    res.json(excretions);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getExcretions,
  createExcretion,
  getExcretionById,
  updateExcretion,
  deleteExcretion,
  getExcretionsByBabyId
};