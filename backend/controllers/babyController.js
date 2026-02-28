const Baby = require('../models/Baby');

// 获取宝宝列表
const getBabies = async (req, res) => {
  try {
    const babies = await Baby.find({ userId: req.user.id });
    res.json(babies);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// 创建宝宝档案
const createBaby = async (req, res) => {
  try {
    const { name, gender, birthday, bloodType } = req.body;
    
    const baby = new Baby({
      userId: req.user.id,
      name,
      gender,
      birthday,
      bloodType
    });
    
    await baby.save();
    res.json(baby);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// 获取宝宝详情
const getBabyById = async (req, res) => {
  try {
    const baby = await Baby.findOne({ _id: req.params.id, userId: req.user.id });
    if (!baby) {
      return res.status(404).json({ message: 'Baby not found' });
    }
    res.json(baby);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// 更新宝宝信息
const updateBaby = async (req, res) => {
  try {
    const { name, gender, birthday, bloodType, height, weight, headCircumference, avatar } = req.body;
    const baby = await Baby.findOne({ _id: req.params.id, userId: req.user.id });
    
    if (!baby) {
      return res.status(404).json({ message: 'Baby not found' });
    }
    
    // 更新字段
    if (name) baby.name = name;
    if (gender) baby.gender = gender;
    if (birthday) baby.birthday = birthday;
    if (bloodType) baby.bloodType = bloodType;
    if (height) baby.height = height;
    if (weight) baby.weight = weight;
    if (headCircumference) baby.headCircumference = headCircumference;
    if (avatar) baby.avatar = avatar;
    
    await baby.save();
    res.json(baby);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// 删除宝宝档案
const deleteBaby = async (req, res) => {
  try {
    const baby = await Baby.findOne({ _id: req.params.id, userId: req.user.id });
    if (!baby) {
      return res.status(404).json({ message: 'Baby not found' });
    }
    
    await baby.remove();
    res.json({ message: 'Baby deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getBabies,
  createBaby,
  getBabyById,
  updateBaby,
  deleteBaby
};