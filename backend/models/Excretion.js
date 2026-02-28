const mongoose = require('mongoose');

const excretionSchema = new mongoose.Schema({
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
  type: {
    type: String,
    required: true
  },
  color: {
    type: String
  },
  texture: {
    type: String
  },
  amount: {
    type: String
  },
  notes: {
    type: String
  },
  time: {
    type: Date,
    required: true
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
excretionSchema.index({ babyId: 1 });
 excretionSchema.index({ userId: 1 });
 excretionSchema.index({ time: 1 });

const Excretion = mongoose.model('Excretion', excretionSchema);

module.exports = Excretion;