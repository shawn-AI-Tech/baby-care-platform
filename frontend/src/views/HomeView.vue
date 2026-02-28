<template>
  <div class="home-container">
    <!-- 顶部宝宝选择器 -->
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

    <!-- 宝宝信息卡片 -->
    <el-card v-if="babyStore.currentBaby" class="baby-info-card">
      <template #header>
        <div class="card-header">
          <span>宝宝信息</span>
        </div>
      </template>
      <div class="baby-info">
        <div class="baby-avatar">
          <el-avatar :size="100" :src="babyStore.currentBaby.avatar || defaultAvatar">
            {{ babyStore.currentBaby.name.charAt(0) }}
          </el-avatar>
        </div>
        <div class="baby-details">
          <h2>{{ babyStore.currentBaby.name }}</h2>
          <p>{{ babyStore.currentBaby.gender }} | {{ calculateAge(babyStore.currentBaby.birthday) }}</p>
          <div class="baby-stats">
            <div class="stat-item">
              <span class="stat-label">身高</span>
              <span class="stat-value">{{ babyStore.currentBaby.height || '--' }} cm</span>
            </div>
            <div class="stat-item">
              <span class="stat-label">体重</span>
              <span class="stat-value">{{ babyStore.currentBaby.weight || '--' }} kg</span>
            </div>
            <div class="stat-item">
              <span class="stat-label">头围</span>
              <span class="stat-value">{{ babyStore.currentBaby.headCircumference || '--' }} cm</span>
            </div>
          </div>
        </div>
      </div>
    </el-card>

    <!-- 快捷记录入口 -->
    <el-card class="quick-actions-card">
      <template #header>
        <div class="card-header">
          <span>快捷记录</span>
        </div>
      </template>
      <div class="quick-actions">
        <el-button type="primary" class="action-button" @click="openRecordDialog('feeding')">
          <el-icon class="icon"><food /></el-icon>
          <span>喂养</span>
        </el-button>
        <el-button type="success" class="action-button" @click="openRecordDialog('excretion')">
          <el-icon class="icon"><coffee /></el-icon>
          <span>排泄</span>
        </el-button>
        <el-button type="warning" class="action-button" @click="openRecordDialog('massage')">
          <el-icon class="icon"><magic-stick /></el-icon>
          <span>抚触</span>
        </el-button>
        <el-button type="info" class="action-button" @click="openRecordDialog('cleaning')">
          <el-icon class="icon"><brush /></el-icon>
          <span>清洁</span>
        </el-button>
        <el-button type="warning" class="action-button" @click="openRecordDialog('sleep')">
          <el-icon class="icon"><moon /></el-icon>
          <span>睡眠</span>
        </el-button>
        <el-button type="danger" class="action-button" @click="openRecordDialog('health')">
          <el-icon class="icon"><medicine-box /></el-icon>
          <span>健康</span>
        </el-button>
      </div>
    </el-card>

    <!-- 今日记录概览 -->
    <el-card class="today-records-card">
      <template #header>
        <div class="card-header">
          <span>今日记录</span>
          <span class="date">{{ formatDate(new Date()) }}</span>
        </div>
      </template>
      <div class="today-stats">
        <div class="stat-card">
          <el-icon class="stat-icon"><food /></el-icon>
          <div class="stat-content">
            <span class="stat-number">{{ todayFeedings.length }}</span>
            <span class="stat-label">喂养</span>
          </div>
        </div>
        <div class="stat-card">
          <el-icon class="stat-icon"><coffee /></el-icon>
          <div class="stat-content">
            <span class="stat-number">{{ todayExcretions.length }}</span>
            <span class="stat-label">排泄</span>
          </div>
        </div>
        <div class="stat-card">
          <el-icon class="stat-icon"><magic-stick /></el-icon>
          <div class="stat-content">
            <span class="stat-number">{{ todayMassages.length }}</span>
            <span class="stat-label">抚触</span>
          </div>
        </div>
        <div class="stat-card">
          <el-icon class="stat-icon"><brush /></el-icon>
          <div class="stat-content">
            <span class="stat-number">{{ todayCleanings.length }}</span>
            <span class="stat-label">清洁</span>
          </div>
        </div>
        <div class="stat-card">
          <el-icon class="stat-icon"><moon /></el-icon>
          <div class="stat-content">
            <span class="stat-number">{{ todaySleeps.length }}</span>
            <span class="stat-label">睡眠</span>
          </div>
        </div>
        <div class="stat-card">
          <el-icon class="stat-icon"><medicine-box /></el-icon>
          <div class="stat-content">
            <span class="stat-number">{{ todayHealths.length }}</span>
            <span class="stat-label">健康</span>
          </div>
        </div>
      </div>
    </el-card>

    <!-- 记录对话框 -->
    <el-dialog
      v-model="recordDialogVisible"
      :title="dialogTitle"
      width="500px"
    >
      <!-- 喂养记录表单 -->
      <el-form v-if="currentRecordType === 'feeding'" :model="feedingForm" :rules="feedingRules" ref="feedingFormRef" label-width="100px">
        <el-form-item label="喂养类型" prop="type">
          <el-select v-model="feedingForm.type" placeholder="选择喂养类型">
            <el-option label="母乳" value="母乳"></el-option>
            <el-option label="配方奶" value="配方奶"></el-option>
            <el-option label="辅食" value="辅食"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="喂养量" prop="amount">
          <el-input v-model.number="feedingForm.amount" type="number" placeholder="请输入喂养量"></el-input>
        </el-form-item>
        <el-form-item label="开始时间" prop="startTime">
          <el-date-picker
            v-model="feedingForm.startTime"
            type="datetime"
            placeholder="选择开始时间"
            style="width: 100%"
          ></el-date-picker>
        </el-form-item>
        <el-form-item label="结束时间" prop="endTime">
          <el-date-picker
            v-model="feedingForm.endTime"
            type="datetime"
            placeholder="选择结束时间"
            style="width: 100%"
          ></el-date-picker>
        </el-form-item>
        <el-form-item label="备注" prop="notes">
          <el-input v-model="feedingForm.notes" type="textarea" placeholder="请输入备注"></el-input>
        </el-form-item>
      </el-form>

      <!-- 排泄记录表单 -->
      <el-form v-else-if="currentRecordType === 'excretion'" :model="excretionForm" :rules="excretionRules" ref="excretionFormRef" label-width="100px">
        <el-form-item label="排泄类型" prop="type">
          <el-radio-group v-model="excretionForm.type">
            <el-radio label="小便">小便</el-radio>
            <el-radio label="大便">大便</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="颜色" prop="color">
          <el-input v-model="excretionForm.color" placeholder="请输入颜色"></el-input>
        </el-form-item>
        <el-form-item label="质地" prop="texture">
          <el-input v-model="excretionForm.texture" placeholder="请输入质地"></el-input>
        </el-form-item>
        <el-form-item label="量" prop="amount">
          <el-input v-model="excretionForm.amount" placeholder="请输入量"></el-input>
        </el-form-item>
        <el-form-item label="时间" prop="time">
          <el-date-picker
            v-model="excretionForm.time"
            type="datetime"
            placeholder="选择时间"
            style="width: 100%"
          ></el-date-picker>
        </el-form-item>
        <el-form-item label="备注" prop="notes">
          <el-input v-model="excretionForm.notes" type="textarea" placeholder="请输入备注"></el-input>
        </el-form-item>
      </el-form>

      <!-- 抚触记录表单 -->
      <el-form v-else-if="currentRecordType === 'massage'" :model="massageForm" :rules="massageRules" ref="massageFormRef" label-width="100px">
        <el-form-item label="开始时间" prop="startTime">
          <el-date-picker
            v-model="massageForm.startTime"
            type="datetime"
            placeholder="选择开始时间"
            style="width: 100%"
          ></el-date-picker>
        </el-form-item>
        <el-form-item label="结束时间" prop="endTime">
          <el-date-picker
            v-model="massageForm.endTime"
            type="datetime"
            placeholder="选择结束时间"
            style="width: 100%"
          ></el-date-picker>
        </el-form-item>
        <el-form-item label="持续时长" prop="duration">
          <el-input v-model.number="massageForm.duration" type="number" placeholder="请输入持续时长(分钟)"></el-input>
        </el-form-item>
        <el-form-item label="抚触部位" prop="parts">
          <el-select v-model="massageForm.parts" multiple placeholder="选择抚触部位">
            <el-option label="头部" value="头部"></el-option>
            <el-option label="胸部" value="胸部"></el-option>
            <el-option label="腹部" value="腹部"></el-option>
            <el-option label="四肢" value="四肢"></el-option>
            <el-option label="背部" value="背部"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="备注" prop="notes">
          <el-input v-model="massageForm.notes" type="textarea" placeholder="请输入备注"></el-input>
        </el-form-item>
      </el-form>

      <!-- 清洁记录表单 -->
      <el-form v-else-if="currentRecordType === 'cleaning'" :model="cleaningForm" :rules="cleaningRules" ref="cleaningFormRef" label-width="100px">
        <el-form-item label="清洁类型" prop="type">
          <el-select v-model="cleaningForm.type" placeholder="选择清洁类型">
            <el-option label="洗澡" value="洗澡"></el-option>
            <el-option label="洗脸" value="洗脸"></el-option>
            <el-option label="洗手" value="洗手"></el-option>
            <el-option label="洗脚" value="洗脚"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="时间" prop="time">
          <el-date-picker
            v-model="cleaningForm.time"
            type="datetime"
            placeholder="选择时间"
            style="width: 100%"
          ></el-date-picker>
        </el-form-item>
        <el-form-item label="备注" prop="notes">
          <el-input v-model="cleaningForm.notes" type="textarea" placeholder="请输入备注"></el-input>
        </el-form-item>
      </el-form>

      <!-- 睡眠记录表单 -->
      <el-form v-else-if="currentRecordType === 'sleep'" :model="sleepForm" :rules="sleepRules" ref="sleepFormRef" label-width="100px">
        <el-form-item label="开始时间" prop="startTime">
          <el-date-picker
            v-model="sleepForm.startTime"
            type="datetime"
            placeholder="选择开始时间"
            style="width: 100%"
          ></el-date-picker>
        </el-form-item>
        <el-form-item label="结束时间" prop="endTime">
          <el-date-picker
            v-model="sleepForm.endTime"
            type="datetime"
            placeholder="选择结束时间"
            style="width: 100%"
          ></el-date-picker>
        </el-form-item>
        <el-form-item label="持续时长" prop="duration">
          <el-input v-model.number="sleepForm.duration" type="number" placeholder="请输入持续时长(分钟)"></el-input>
        </el-form-item>
        <el-form-item label="睡眠质量" prop="quality">
          <el-select v-model="sleepForm.quality" placeholder="选择睡眠质量">
            <el-option label="很好" value="很好"></el-option>
            <el-option label="良好" value="良好"></el-option>
            <el-option label="一般" value="一般"></el-option>
            <el-option label="较差" value="较差"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="睡眠环境" prop="environment">
          <el-input v-model="sleepForm.environment" placeholder="请输入睡眠环境"></el-input>
        </el-form-item>
        <el-form-item label="备注" prop="notes">
          <el-input v-model="sleepForm.notes" type="textarea" placeholder="请输入备注"></el-input>
        </el-form-item>
      </el-form>

      <!-- 健康记录表单 -->
      <el-form v-else-if="currentRecordType === 'health'" :model="healthForm" :rules="healthRules" ref="healthFormRef" label-width="100px">
        <el-form-item label="记录类型" prop="type">
          <el-select v-model="healthForm.type" placeholder="选择记录类型">
            <el-option label="体温" value="体温"></el-option>
            <el-option label="用药" value="用药"></el-option>
            <el-option label="疫苗" value="疫苗"></el-option>
            <el-option label="就诊" value="就诊"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="记录值" prop="value">
          <el-input v-model="healthForm.value" placeholder="请输入记录值"></el-input>
        </el-form-item>
        <el-form-item label="时间" prop="time">
          <el-date-picker
            v-model="healthForm.time"
            type="datetime"
            placeholder="选择时间"
            style="width: 100%"
          ></el-date-picker>
        </el-form-item>
        <el-form-item label="医生" prop="doctor">
          <el-input v-model="healthForm.doctor" placeholder="请输入医生姓名"></el-input>
        </el-form-item>
        <el-form-item label="医院" prop="hospital">
          <el-input v-model="healthForm.hospital" placeholder="请输入医院名称"></el-input>
        </el-form-item>
        <el-form-item label="备注" prop="notes">
          <el-input v-model="healthForm.notes" type="textarea" placeholder="请输入备注"></el-input>
        </el-form-item>
      </el-form>

      <template #footer>
        <span class="dialog-footer">
          <el-button @click="recordDialogVisible = false">取消</el-button>
          <el-button type="primary" @click="submitRecord">确定</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useBabyStore } from '../stores/babyStore'
import { useRecordStore } from '../stores/recordStore'
import { ArrowDown, Plus, Food, Coffee, MagicStick, Brush, Moon, MedicineBox } from '@element-plus/icons-vue'

const router = useRouter()
const babyStore = useBabyStore()
const recordStore = useRecordStore()

const recordDialogVisible = ref(false)
const currentRecordType = ref('')
const defaultAvatar = 'https://cube.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png'

// 表单引用
const feedingFormRef = ref(null)
const excretionFormRef = ref(null)
const massageFormRef = ref(null)
const cleaningFormRef = ref(null)
const sleepFormRef = ref(null)
const healthFormRef = ref(null)

// 表单数据
const feedingForm = reactive({
  type: '',
  amount: '',
  startTime: new Date(),
  endTime: new Date(),
  notes: ''
})

const excretionForm = reactive({
  type: '小便',
  color: '',
  texture: '',
  amount: '',
  time: new Date(),
  notes: ''
})

const massageForm = reactive({
  startTime: new Date(),
  endTime: new Date(),
  duration: '',
  parts: [],
  notes: ''
})

const cleaningForm = reactive({
  type: '',
  time: new Date(),
  notes: ''
})

const sleepForm = reactive({
  startTime: new Date(),
  endTime: new Date(),
  duration: '',
  quality: '',
  environment: '',
  notes: ''
})

const healthForm = reactive({
  type: '',
  value: '',
  time: new Date(),
  doctor: '',
  hospital: '',
  notes: ''
})

// 表单验证规则
const feedingRules = {
  type: [{ required: true, message: '请选择喂养类型', trigger: 'change' }],
  startTime: [{ required: true, message: '请选择开始时间', trigger: 'change' }]
}

const excretionRules = {
  type: [{ required: true, message: '请选择排泄类型', trigger: 'change' }],
  time: [{ required: true, message: '请选择时间', trigger: 'change' }]
}

const massageRules = {
  startTime: [{ required: true, message: '请选择开始时间', trigger: 'change' }],
  endTime: [{ required: true, message: '请选择结束时间', trigger: 'change' }]
}

const cleaningRules = {
  type: [{ required: true, message: '请选择清洁类型', trigger: 'change' }],
  time: [{ required: true, message: '请选择时间', trigger: 'change' }]
}

const sleepRules = {
  startTime: [{ required: true, message: '请选择开始时间', trigger: 'change' }],
  endTime: [{ required: true, message: '请选择结束时间', trigger: 'change' }],
  duration: [{ required: true, message: '请输入持续时长', trigger: 'blur' }],
  quality: [{ required: true, message: '请选择睡眠质量', trigger: 'change' }]
}

const healthRules = {
  type: [{ required: true, message: '请选择记录类型', trigger: 'change' }],
  value: [{ required: true, message: '请输入记录值', trigger: 'blur' }],
  time: [{ required: true, message: '请选择时间', trigger: 'change' }]
}

// 计算属性
const dialogTitle = computed(() => {
  const titles = {
    feeding: '添加喂养记录',
    excretion: '添加排泄记录',
    massage: '添加抚触记录',
    cleaning: '添加清洁记录',
    sleep: '添加睡眠记录',
    health: '添加健康记录'
  }
  return titles[currentRecordType.value] || '添加记录'
})

const todayFeedings = computed(() => {
  const today = new Date().toDateString()
  return recordStore.feedings.filter(feeding => {
    return new Date(feeding.startTime).toDateString() === today
  })
})

const todayExcretions = computed(() => {
  const today = new Date().toDateString()
  return recordStore.excretions.filter(excretion => {
    return new Date(excretion.time).toDateString() === today
  })
})

const todayMassages = computed(() => {
  const today = new Date().toDateString()
  return recordStore.massages.filter(massage => {
    return new Date(massage.startTime).toDateString() === today
  })
})

const todayCleanings = computed(() => {
  const today = new Date().toDateString()
  return recordStore.cleanings.filter(cleaning => {
    return new Date(cleaning.time).toDateString() === today
  })
})

const todaySleeps = computed(() => {
  const today = new Date().toDateString()
  return recordStore.sleeps.filter(sleep => {
    return new Date(sleep.startTime).toDateString() === today
  })
})

const todayHealths = computed(() => {
  const today = new Date().toDateString()
  return recordStore.healths.filter(health => {
    return new Date(health.time).toDateString() === today
  })
})

// 方法
const formatDate = (date) => {
  if (!date) return ''
  const d = new Date(date)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

const calculateAge = (birthday) => {
  if (!birthday) return ''
  const birthDate = new Date(birthday)
  const today = new Date()
  let age = today.getFullYear() - birthDate.getFullYear()
  const monthDiff = today.getMonth() - birthDate.getMonth()
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--
  }
  return `${age}岁${Math.abs(monthDiff)}个月`
}

const handleBabyChange = (baby) => {
  babyStore.setCurrentBaby(baby)
  fetchRecords(baby._id)
}

const goToProfile = () => {
  router.push('/profile')
}

const openRecordDialog = (type) => {
  currentRecordType.value = type
  recordDialogVisible.value = true
}

const submitRecord = async () => {
  if (!babyStore.currentBaby) return
  
  const babyId = babyStore.currentBaby._id
  
  try {
    switch (currentRecordType.value) {
      case 'feeding':
        await feedingFormRef.value.validate()
        await recordStore.createFeeding({ ...feedingForm, babyId })
        break
      case 'excretion':
        await excretionFormRef.value.validate()
        await recordStore.createExcretion({ ...excretionForm, babyId })
        break
      case 'massage':
        await massageFormRef.value.validate()
        await recordStore.createMassage({ ...massageForm, babyId })
        break
      case 'cleaning':
        await cleaningFormRef.value.validate()
        await recordStore.createCleaning({ ...cleaningForm, babyId })
        break
      case 'sleep':
        await sleepFormRef.value.validate()
        await recordStore.createSleep({ ...sleepForm, babyId })
        break
      case 'health':
        await healthFormRef.value.validate()
        await recordStore.createHealth({ ...healthForm, babyId })
        break
    }
    recordDialogVisible.value = false
  } catch (error) {
    console.error('提交记录失败:', error)
  }
}

const fetchRecords = async (babyId) => {
  if (!babyId) return
  
  try {
    await Promise.all([
      recordStore.fetchFeedings(babyId),
      recordStore.fetchExcretions(babyId),
      recordStore.fetchMassages(babyId),
      recordStore.fetchCleanings(babyId),
      recordStore.fetchSleeps(babyId),
      recordStore.fetchHealths(babyId)
    ])
  } catch (error) {
    console.error('获取记录失败:', error)
  }
}

// 监听当前宝宝变化
watch(() => babyStore.currentBabyId, (newBabyId) => {
  if (newBabyId) {
    fetchRecords(newBabyId)
  }
})

// 初始化
onMounted(async () => {
  await babyStore.fetchBabies()
  babyStore.loadCurrentBaby()
  if (babyStore.currentBabyId) {
    fetchRecords(babyStore.currentBabyId)
  }
})
</script>

<style scoped>
.home-container {
  padding: 20px;
}

.baby-selector {
  margin-bottom: 20px;
  text-align: right;
}

.baby-info-card {
  margin-bottom: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.baby-info {
  display: flex;
  align-items: center;
}

.baby-avatar {
  margin-right: 30px;
}

.baby-details h2 {
  margin: 0 0 10px 0;
  font-size: 24px;
}

.baby-details p {
  margin: 0 0 20px 0;
  color: #606266;
  font-size: 16px;
}

.baby-stats {
  display: flex;
  gap: 30px;
}

.stat-item {
  display: flex;
  flex-direction: column;
}

.stat-label {
  font-size: 14px;
  color: #909399;
  margin-bottom: 5px;
}

.stat-value {
  font-size: 18px;
  font-weight: bold;
  color: #303133;
}

.quick-actions-card {
  margin-bottom: 20px;
}

.quick-actions {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 20px;
}

.action-button {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px;
  height: 100px;
  justify-content: center;
}

.action-button .icon {
  font-size: 24px;
  margin-bottom: 10px;
}

.today-records-card {
  margin-bottom: 20px;
}

.today-stats {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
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

.dialog-footer {
  display: flex;
  justify-content: flex-end;
}

.date {
  font-size: 14px;
  color: #909399;
}
</style>