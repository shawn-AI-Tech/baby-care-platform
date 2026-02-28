const Cleaning = require('../models/Cleaning');

// 获取清洁记录列表
const getCleanings = async (req, res) => {
  try {
    const cleanings = await Cleaning.find({ userId: req.user.id });
    res.json(cleanings);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// 创建清洁记录
const createCleaning = async (req, res) => {
  try {
    const { babyId, type, time, notes, photos } = req.body;
    
    const cleaning = new Cleaning({
      babyId,
      userId: req.user.id,
      type,
      time,
      notes,
      photos
    });
    
    await cleaning.save();
    res.json(cleaning);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// 获取清洁记录详情
const getCleaningById = async (req, res) => {
  try {
    const cleaning = await Cleaning.findOne({ _id: req.params.id, userId: req.user.id });
    if (!cleaning) {
      return res.status(404).json({ message: 'Cleaning record not found' });
    }
    res.json(cleaning);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// 更新清洁记录
const updateCleaning = async (req, res) => {
  try {
    const { type, time, notes, photos } = req.body;
    const cleaning = await Cleaning.findOne({ _id: req.params.id, userId: req.user.id });
    
    if (!cleaning) {
      return res.status(404).json({ message: 'Cleaning record not found' });
    }
    
    // 更新字段
    if (type) cleaning.type = type;
    if (time) cleaning.time = time;
    if (notes) cleaning.notes = notes;
    if (photos) cleaning.photos = photos;
    
    await cleaning.save();
    res.json(cleaning);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// 删除清洁记录
const deleteCleaning = async (req, res) => {
  try {
    const cleaning = await Cleaning.findOne({ _id: req.params.id, userId: req.user.id });
    if (!cleaning) {
      return res.status(404).json({ message: 'Cleaning record not found' });
    }
    
    await cleaning.remove();
    res.json({ message: 'Cleaning record deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// 获取指定宝宝的清洁记录
const getCleaningsByBabyId = async (req, res) => {
  try {
    const cleanings = await Cleaning.find({ babyId: req.params.babyId, userId: req.user.id });
    res.json(cleanings);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getCleanings,
  createCleaning,
  getCleaningById,
  updateCleaning,
  deleteCleaning,
  getCleaningsByBabyId
};