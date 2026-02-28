const mongoose = require('mongoose');

const massageSchema = new mongoose.Schema({
  babyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Baby',
    required: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  startTime: {
    type: Date,
    required: true
  },
  endTime: {
    type: Date
  },
  duration: {
    type: Number
  },
  parts: {
    type: [String]
  },
  notes: {
    type: String
  },
  photos: {
    type: [String]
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
massageSchema.index({ babyId: 1 });
massageSchema.index({ userId: 1 });
massageSchema.index({ startTime: 1 });

const Massage = mongoose.model('Massage', massageSchema);

module.exports = Massage;