const { Op } = require('sequelize');
const Feeding = require('../models/Feeding');
const Excretion = require('../models/Excretion');
const Massage = require('../models/Massage');
const Cleaning = require('../models/Cleaning');
const Sleep = require('../models/Sleep');
const Health = require('../models/Health');

// 获取统计数据
const getStatistics = async (req, res) => {
  try {
    const { babyId, period } = req.query;
    
    if (!babyId) {
      return res.status(400).json({ message: 'Baby ID is required' });
    }
    
    // 计算时间范围
    const now = new Date();
    let startDate;
    
    switch (period) {
      case 'day':
        startDate = new Date(now.setHours(0, 0, 0, 0));
        break;
      case 'week':
        startDate = new Date(now.setDate(now.getDate() - 7));
        break;
      case 'month':
        startDate = new Date(now.setMonth(now.getMonth() - 1));
        break;
      case 'year':
        startDate = new Date(now.setFullYear(now.getFullYear() - 1));
        break;
      default:
        startDate = new Date(now.setDate(now.getDate() - 7));
    }
    
    // 获取各种记录数据
    const feedings = await Feeding.findAll({
      where: {
        babyId,
        createdAt: { [Op.gte]: startDate }
      }
    });
    
    const excretions = await Excretion.findAll({
      where: {
        babyId,
        createdAt: { [Op.gte]: startDate }
      }
    });
    
    const massages = await Massage.findAll({
      where: {
        babyId,
        createdAt: { [Op.gte]: startDate }
      }
    });
    
    const cleanings = await Cleaning.findAll({
      where: {
        babyId,
        createdAt: { [Op.gte]: startDate }
      }
    });
    
    const sleeps = await Sleep.findAll({
      where: {
        babyId,
        createdAt: { [Op.gte]: startDate }
      }
    });
    
    const healths = await Health.findAll({
      where: {
        babyId,
        createdAt: { [Op.gte]: startDate }
      }
    });
    
    // 分析数据
    const analysis = analyzeData({
      feedings,
      excretions,
      massages,
      cleanings,
      sleeps,
      healths,
      period
    });
    
    // 生成护理建议
    const suggestions = generateSuggestions(analysis);
    
    res.json({
      analysis,
      suggestions
    });
  } catch (error) {
    console.error('Get statistics error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// 分析数据
const analyzeData = (data) => {
  const { feedings, excretions, massages, cleanings, sleeps, healths, period } = data;
  
  // 计算各种记录的数量
  const feedingCount = feedings.length;
  const excretionCount = excretions.length;
  const massageCount = massages.length;
  const cleaningCount = cleanings.length;
  const sleepCount = sleeps.length;
  const healthCount = healths.length;
  
  // 分析喂养数据
  const feedingAnalysis = {
    count: feedingCount,
    types: {},
    totalAmount: 0
  };
  
  feedings.forEach(feeding => {
    feedingAnalysis.types[feeding.type] = (feedingAnalysis.types[feeding.type] || 0) + 1;
    feedingAnalysis.totalAmount += feeding.amount || 0;
  });
  
  // 分析睡眠数据
  const sleepAnalysis = {
    count: sleepCount,
    totalDuration: 0,
    averageDuration: 0,
    qualityDistribution: {}
  };
  
  sleeps.forEach(sleep => {
    sleepAnalysis.totalDuration += sleep.duration || 0;
    sleepAnalysis.qualityDistribution[sleep.quality] = (sleepAnalysis.qualityDistribution[sleep.quality] || 0) + 1;
  });
  
  if (sleepCount > 0) {
    sleepAnalysis.averageDuration = sleepAnalysis.totalDuration / sleepCount;
  }
  
  // 分析排泄数据
  const excretionAnalysis = {
    count: excretionCount,
    types: {}
  };
  
  excretions.forEach(excretion => {
    excretionAnalysis.types[excretion.type] = (excretionAnalysis.types[excretion.type] || 0) + 1;
  });
  
  // 分析健康数据
  const healthAnalysis = {
    count: healthCount,
    types: {}
  };
  
  healths.forEach(health => {
    healthAnalysis.types[health.type] = (healthAnalysis.types[health.type] || 0) + 1;
  });
  
  return {
    feeding: feedingAnalysis,
    sleep: sleepAnalysis,
    excretion: excretionAnalysis,
    massage: { count: massageCount },
    cleaning: { count: cleaningCount },
    health: healthAnalysis,
    period
  };
};

// 生成护理建议
const generateSuggestions = (analysis) => {
  const suggestions = [];
  
  // 基于喂养数据的建议
  if (analysis.feeding.count === 0) {
    suggestions.push('宝宝今天还没有喂养记录，请注意按时喂养。');
  } else if (analysis.feeding.count < 4) {
    suggestions.push('宝宝今天的喂养次数较少，建议增加喂养次数。');
  }
  
  // 基于睡眠数据的建议
  if (analysis.sleep.count === 0) {
    suggestions.push('宝宝今天还没有睡眠记录，请注意保证充足的睡眠时间。');
  } else if (analysis.sleep.averageDuration < 30) {
    suggestions.push('宝宝的平均睡眠时长较短，建议创造安静舒适的睡眠环境。');
  }
  
  // 基于排泄数据的建议
  if (analysis.excretion.count === 0) {
    suggestions.push('宝宝今天还没有排泄记录，请注意观察宝宝的排泄情况。');
  }
  
  // 基于健康数据的建议
  if (analysis.health.count === 0) {
    suggestions.push('宝宝今天还没有健康记录，建议定期记录宝宝的健康状况。');
  }
  
  // 基于按摩和清洁的建议
  if (analysis.massage.count === 0) {
    suggestions.push('建议每天为宝宝进行抚触按摩，促进宝宝的生长发育。');
  }
  
  if (analysis.cleaning.count === 0) {
    suggestions.push('建议保持宝宝的清洁卫生，预防感染。');
  }
  
  // 如果没有特殊建议，给出通用建议
  if (suggestions.length === 0) {
    suggestions.push('宝宝的各项护理记录都很规律，继续保持良好的护理习惯。');
    suggestions.push('建议定期查看宝宝的生长发育情况，及时调整护理方案。');
  }
  
  return suggestions;
};

module.exports = {
  getStatistics
};