const mongoose = require('mongoose');

const cleaningSchema = new mongoose.Schema({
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
  time: {
    type: Date,
    required: true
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
cleaningSchema.index({ babyId: 1 });
cleaningSchema.index({ userId: 1 });
cleaningSchema.index({ time: 1 });

const Cleaning = mongoose.model('Cleaning', cleaningSchema);

module.exports = Cleaning;