const mongoose = require('mongoose');

const feedingSchema = new mongoose.Schema({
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
  amount: {
    type: Number
  },
  startTime: {
    type: Date,
    required: true
  },
  endTime: {
    type: Date
  },
  notes: {
    type: String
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
feedingSchema.index({ babyId: 1 });
feedingSchema.index({ userId: 1 });
feedingSchema.index({ startTime: 1 });

const Feeding = mongoose.model('Feeding', feedingSchema);

module.exports = Feeding;