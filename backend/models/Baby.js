const mongoose = require('mongoose');

const babySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    required: true
  },
  gender: {
    type: String,
    required: true
  },
  birthday: {
    type: Date,
    required: true
  },
  bloodType: {
    type: String
  },
  avatar: {
    type: String
  },
  height: {
    type: Number
  },
  weight: {
    type: Number
  },
  headCircumference: {
    type: Number
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// 创建索引
babySchema.index({ userId: 1 });

const Baby = mongoose.model('Baby', babySchema);

module.exports = Baby;