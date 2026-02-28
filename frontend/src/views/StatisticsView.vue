<template>
  <div class="statistics-container">
    <!-- 顶部宝宝选择器和时间范围 -->
    <div class="header">
      <div class="baby-selector">
        <el-dropdown @command="handleBabyChange">
          <span class="el-dropdown-link">
            {{ babyStore.currentBaby ? babyStore.currentBaby.name : '选择宝宝' }}
            <el-icon class="el-icon--right"><arrow-down /></el-icon>
          </span>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item
                v-for="baby in babyStore.babies"
                :key="baby._id"
                :command="baby"
              >
                {{ baby.name }}
              </el-dropdown-item>
              <el-dropdown-item divided @click="goToProfile">
                <el-icon><plus /></el-icon> 添加宝宝
              </el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </div>
      <div class="time-range">
        <el-radio-group v-model="timeRange" @change="handleTimeRangeChange">
          <el-radio label="day">日</el-radio>
          <el-radio label="week">周</el-radio>
          <el-radio label="month">月</el-radio>
          <el-radio label="year">年</el-radio>
        </el-radio-group>
      </div>
    </div>

    <!-- 综合数据概览 -->
    <el-card class="overview-card">
      <template #header>
        <div class="card-header">
          <span>综合数据概览</span>
        </div>
      </template>
      <div class="overview-stats">
        <div class="stat-card">
          <el-icon class="stat-icon"><food /></el-icon>
          <div class="stat-content">
            <span class="stat-number">{{ feedingCount }}</span>
            <span class="stat-label">喂养次数</span>
          </div>
        </div>
        <div class="stat-card">
          <el-icon class="stat-icon"><coffee /></el-icon>
          <div class="stat-content">
            <span class="stat-number">{{ excretionCount }}</span>
            <span class="stat-label">排泄次数</span>
          </div>
        </div>
        <div class="stat-card">
          <el-icon class="stat-icon"><magic-stick /></el-icon>
          <div class="stat-content">
            <span class="stat-number">{{ massageCount }}</span>
            <span class="stat-label">抚触次数</span>
          </div>
        </div>
        <div class="stat-card">
          <el-icon class="stat-icon"><brush /></el-icon>
          <div class="stat-content">
            <span class="stat-number">{{ cleaningCount }}</span>
            <span class="stat-label">清洁次数</span>
          </div>
        </div>
      </div>
    </el-card>

    <!-- 喂养数据统计 -->
    <el-card class="chart-card">
      <template #header>
        <div class="card-header">
          <span>喂养数据统计</span>
        </div>
      </template>
      <div ref="feedingChart" class="chart-container"></div>
    </el-card>

    <!-- 排泄数据统计 -->
    <el-card class="chart-card">
      <template #header>
        <div class="card-header">
          <span>排泄数据统计</span>
        </div>
      </template>
      <div ref="excretionChart" class="chart-container"></div>
    </el-card>

    <!-- 抚触数据统计 -->
    <el-card class="chart-card">
      <template #header>
        <div class="card-header">
          <span>抚触数据统计</span>
        </div>
      </template>
      <div ref="massageChart" class="chart-container"></div>
    </el-card>

    <!-- 清洁数据统计 -->
    <el-card class="chart-card">
      <template #header>
        <div class="card-header">
          <span>清洁数据统计</span>
        </div>
      </template>
      <div ref="cleaningChart" class="chart-container"></div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import { useBabyStore } from '../stores/babyStore'
import { useRecordStore } from '../stores/recordStore'
import { ArrowDown, Plus, Food, Coffee, MagicStick, Brush } from '@element-plus/icons-vue'
import * as echarts from 'echarts'

const router = useRouter()
const babyStore = useBabyStore()
const recordStore = useRecordStore()

// 时间范围
const timeRange = ref('day')

// 图表引用
const feedingChart = ref(null)
const excretionChart = ref(null)
const massageChart = ref(null)
const cleaningChart = ref(null)

// 图表实例
let feedingChartInstance = null
let excretionChartInstance = null
let massageChartInstance = null
let cleaningChartInstance = null

// 计算属性
const feedingCount = computed(() => recordStore.feedings.length)
const excretionCount = computed(() => recordStore.excretions.length)
const massageCount = computed(() => recordStore.massages.length)
const cleaningCount = computed(() => recordStore.cleanings.length)

// 方法
const handleBabyChange = (baby) => {
  babyStore.setCurrentBaby(baby)
  fetchRecords(baby._id)
}

const goToProfile = () => {
  router.push('/profile')
}

const handleTimeRangeChange = () => {
  nextTick(() => {
    initCharts()
  })
}

const fetchRecords = async (babyId) => {
  if (!babyId) return
  
  try {
    await Promise.all([
      recordStore.fetchFeedings(babyId),
      recordStore.fetchExcretions(babyId),
      recordStore.fetchMassages(babyId),
      recordStore.fetchCleanings(babyId)
    ])
    nextTick(() => {
      initCharts()
    })
  } catch (error) {
    console.error('获取记录失败:', error)
  }
}

const initFeedingChart = () => {
  if (!feedingChart.value) return
  
  if (feedingChartInstance) {
    feedingChartInstance.dispose()
  }
  
  feedingChartInstance = echarts.init(feedingChart.value)
  
  // 处理数据
  const feedingData = recordStore.feedings
  const typeCounts = {}
  
  feedingData.forEach(item => {
    typeCounts[item.type] = (typeCounts[item.type] || 0) + 1
  })
  
  const option = {
    title: {
      text: '喂养类型分布',
      left: 'center'
    },
    tooltip: {
      trigger: 'item',
      formatter: '{a} <br/>{b}: {c} ({d}%)'
    },
    legend: {
      orient: 'vertical',
      left: 'left',
      data: Object.keys(typeCounts)
    },
    series: [
      {
        name: '喂养类型',
        type: 'pie',
        radius: '60%',
        data: Object.entries(typeCounts).map(([type, count]) => ({ value: count, name: type })),
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 0, 0, 0.5)'
          }
        }
      }
    ]
  }
  
  feedingChartInstance.setOption(option)
}

const initExcretionChart = () => {
  if (!excretionChart.value) return
  
  if (excretionChartInstance) {
    excretionChartInstance.dispose()
  }
  
  excretionChartInstance = echarts.init(excretionChart.value)
  
  // 处理数据
  const excretionData = recordStore.excretions
  const typeCounts = {
    '小便': 0,
    '大便': 0
  }
  
  excretionData.forEach(item => {
    if (typeCounts.hasOwnProperty(item.type)) {
      typeCounts[item.type]++
    }
  })
  
  const option = {
    title: {
      text: '排泄类型分布',
      left: 'center'
    },
    tooltip: {
      trigger: 'item',
      formatter: '{a} <br/>{b}: {c} ({d}%)'
    },
    legend: {
      orient: 'vertical',
      left: 'left',
      data: Object.keys(typeCounts)
    },
    series: [
      {
        name: '排泄类型',
        type: 'pie',
        radius: '60%',
        data: Object.entries(typeCounts).map(([type, count]) => ({ value: count, name: type })),
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 0, 0, 0.5)'
          }
        }
      }
    ]
  }
  
  excretionChartInstance.setOption(option)
}

const initMassageChart = () => {
  if (!massageChart.value) return
  
  if (massageChartInstance) {
    massageChartInstance.dispose()
  }
  
  massageChartInstance = echarts.init(massageChart.value)
  
  // 处理数据
  const massageData = recordStore.massages
  const partsCounts = {}
  
  massageData.forEach(item => {
    item.parts.forEach(part => {
      partsCounts[part] = (partsCounts[part] || 0) + 1
    })
  })
  
  const option = {
    title: {
      text: '抚触部位分布',
      left: 'center'
    },
    tooltip: {
      trigger: 'item',
      formatter: '{a} <br/>{b}: {c} ({d}%)'
    },
    legend: {
      orient: 'vertical',
      left: 'left',
      data: Object.keys(partsCounts)
    },
    series: [
      {
        name: '抚触部位',
        type: 'pie',
        radius: '60%',
        data: Object.entries(partsCounts).map(([part, count]) => ({ value: count, name: part })),
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 0, 0, 0.5)'
          }
        }
      }
    ]
  }
  
  massageChartInstance.setOption(option)
}

const initCleaningChart = () => {
  if (!cleaningChart.value) return
  
  if (cleaningChartInstance) {
    cleaningChartInstance.dispose()
  }
  
  cleaningChartInstance = echarts.init(cleaningChart.value)
  
  // 处理数据
  const cleaningData = recordStore.cleanings
  const typeCounts = {}
  
  cleaningData.forEach(item => {
    typeCounts[item.type] = (typeCounts[item.type] || 0) + 1
  })
  
  const option = {
    title: {
      text: '清洁类型分布',
      left: 'center'
    },
    tooltip: {
      trigger: 'item',
      formatter: '{a} <br/>{b}: {c} ({d}%)'
    },
    legend: {
      orient: 'vertical',
      left: 'left',
      data: Object.keys(typeCounts)
    },
    series: [
      {
        name: '清洁类型',
        type: 'pie',
        radius: '60%',
        data: Object.entries(typeCounts).map(([type, count]) => ({ value: count, name: type })),
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 0, 0, 0.5)'
          }
        }
      }
    ]
  }
  
  cleaningChartInstance.setOption(option)
}

const initCharts = () => {
  initFeedingChart()
  initExcretionChart()
  initMassageChart()
  initCleaningChart()
}

// 监听窗口大小变化
const handleResize = () => {
  feedingChartInstance?.resize()
  excretionChartInstance?.resize()
  massageChartInstance?.resize()
  cleaningChartInstance?.resize()
}

// 监听当前宝宝变化
watch(() => babyStore.currentBabyId, (newBabyId) => {
  if (newBabyId) {
    fetchRecords(newBabyId)
  }
})

// 初始化
onMounted(async () => {
  window.addEventListener('resize', handleResize)
  
  await babyStore.fetchBabies()
  babyStore.loadCurrentBaby()
  if (babyStore.currentBabyId) {
    fetchRecords(babyStore.currentBabyId)
  }
})
</script>

<style scoped>
.statistics-container {
  padding: 20px;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.baby-selector {
  flex: 1;
}

.time-range {
  display: flex;
  gap: 10px;
}

.overview-card {
  margin-bottom: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.overview-stats {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 20px;
}

.stat-card {
  display: flex;
  align-items: center;
  padding: 20px;
  background-color: #f5f7fa;
  border-radius: 8px;
}

.stat-icon {
  font-size: 32px;
  margin-right: 20px;
  color: #409eff;
}

.stat-number {
  font-size: 24px;
  font-weight: bold;
  color: #303133;
  display: block;
}

.stat-label {
  font-size: 14px;
  color: #909399;
}

.chart-card {
  margin-bottom: 20px;
}

.chart-container {
  width: 100%;
  height: 400px;
}

@media (max-width: 768px) {
  .header {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
  
  .overview-stats {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .chart-container {
    height: 300px;
  }
}
</style>