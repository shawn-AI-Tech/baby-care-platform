const Massage = require('../models/Massage');

// 获取抚触记录列表
const getMassages = async (req, res) => {
  try {
    const massages = await Massage.find({ userId: req.user.id });
    res.json(massages);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// 创建抚触记录
const createMassage = async (req, res) => {
  try {
    const { babyId, startTime, endTime, duration, parts, notes, photos } = req.body;
    
    const massage = new Massage({
      babyId,
      userId: req.user.id,
      startTime,
      endTime,
      duration,
      parts,
      notes,
      photos
    });
    
    await massage.save();
    res.json(massage);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// 获取抚触记录详情
const getMassageById = async (req, res) => {
  try {
    const massage = await Massage.findOne({ _id: req.params.id, userId: req.user.id });
    if (!massage) {
      return res.status(404).json({ message: 'Massage record not found' });
    }
    res.json(massage);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// 更新抚触记录
const updateMassage = async (req, res) => {
  try {
    const { startTime, endTime, duration, parts, notes, photos } = req.body;
    const massage = await Massage.findOne({ _id: req.params.id, userId: req.user.id });
    
    if (!massage) {
      return res.status(404).json({ message: 'Massage record not found' });
    }
    
    // 更新字段
    if (startTime) massage.startTime = startTime;
    if (endTime) massage.endTime = endTime;
    if (duration) massage.duration = duration;
    if (parts) massage.parts = parts;
    if (notes) massage.notes = notes;
    if (photos) massage.photos = photos;
    
    await massage.save();
    res.json(massage);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// 删除抚触记录
const deleteMassage = async (req, res) => {
  try {
    const massage = await Massage.findOne({ _id: req.params.id, userId: req.user.id });
    if (!massage) {
      return res.status(404).json({ message: 'Massage record not found' });
    }
    
    await massage.remove();
    res.json({ message: 'Massage record deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// 获取指定宝宝的抚触记录
const getMassagesByBabyId = async (req, res) => {
  try {
    const massages = await Massage.find({ babyId: req.params.babyId, userId: req.user.id });
    res.json(massages);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getMassages,
  createMassage,
  getMassageById,
  updateMassage,
  deleteMassage,
  getMassagesByBabyId
};