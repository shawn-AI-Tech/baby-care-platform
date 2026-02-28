<template>
  <div class="records-container">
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

    <!-- 记录类型标签页 -->
    <el-tabs v-model="activeTab" class="records-tabs">
      <el-tab-pane label="喂养" name="feeding">
        <div class="tab-content">
          <el-button type="primary" @click="openRecordDialog('feeding')" class="add-button">
            <el-icon><plus /></el-icon> 添加喂养记录
          </el-button>
          <el-table :data="recordStore.feedings" style="width: 100%" class="records-table">
            <el-table-column prop="type" label="类型" width="120"></el-table-column>
            <el-table-column prop="amount" label="喂养量" width="100"></el-table-column>
            <el-table-column prop="startTime" label="开始时间" width="200">
              <template #default="scope">
                {{ formatDateTime(scope.row.startTime) }}
              </template>
            </el-table-column>
            <el-table-column prop="endTime" label="结束时间" width="200">
              <template #default="scope">
                {{ formatDateTime(scope.row.endTime) }}
              </template>
            </el-table-column>
            <el-table-column prop="notes" label="备注"></el-table-column>
          </el-table>
        </div>
      </el-tab-pane>
      <el-tab-pane label="排泄" name="excretion">
        <div class="tab-content">
          <el-button type="primary" @click="openRecordDialog('excretion')" class="add-button">
            <el-icon><plus /></el-icon> 添加排泄记录
          </el-button>
          <el-table :data="recordStore.excretions" style="width: 100%" class="records-table">
            <el-table-column prop="type" label="类型" width="100"></el-table-column>
            <el-table-column prop="color" label="颜色" width="100"></el-table-column>
            <el-table-column prop="texture" label="质地" width="100"></el-table-column>
            <el-table-column prop="amount" label="量" width="100"></el-table-column>
            <el-table-column prop="time" label="时间" width="200">
              <template #default="scope">
                {{ formatDateTime(scope.row.time) }}
              </template>
            </el-table-column>
            <el-table-column prop="notes" label="备注"></el-table-column>
          </el-table>
        </div>
      </el-tab-pane>
      <el-tab-pane label="抚触" name="massage">
        <div class="tab-content">
          <el-button type="primary" @click="openRecordDialog('massage')" class="add-button">
            <el-icon><plus /></el-icon> 添加抚触记录
          </el-button>
          <el-table :data="recordStore.massages" style="width: 100%" class="records-table">
            <el-table-column prop="startTime" label="开始时间" width="200">
              <template #default="scope">
                {{ formatDateTime(scope.row.startTime) }}
              </template>
            </el-table-column>
            <el-table-column prop="endTime" label="结束时间" width="200">
              <template #default="scope">
                {{ formatDateTime(scope.row.endTime) }}
              </template>
            </el-table-column>
            <el-table-column prop="duration" label="持续时长(分钟)" width="120"></el-table-column>
            <el-table-column prop="parts" label="抚触部位">
              <template #default="scope">
                {{ scope.row.parts.join(', ') }}
              </template>
            </el-table-column>
            <el-table-column prop="notes" label="备注"></el-table-column>
          </el-table>
        </div>
      </el-tab-pane>
      <el-tab-pane label="清洁" name="cleaning">
        <div class="tab-content">
          <el-button type="primary" @click="openRecordDialog('cleaning')" class="add-button">
            <el-icon><plus /></el-icon> 添加清洁记录
          </el-button>
          <el-table :data="recordStore.cleanings" style="width: 100%" class="records-table">
            <el-table-column prop="type" label="类型" width="100"></el-table-column>
            <el-table-column prop="time" label="时间" width="200">
              <template #default="scope">
                {{ formatDateTime(scope.row.time) }}
              </template>
            </el-table-column>
            <el-table-column prop="notes" label="备注"></el-table-column>
          </el-table>
        </div>
      </el-tab-pane>
    </el-tabs>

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
          <el-datetime-picker
            v-model="feedingForm.startTime"
            type="datetime"
            placeholder="选择开始时间"
            style="width: 100%"
          ></el-datetime-picker>
        </el-form-item>
        <el-form-item label="结束时间" prop="endTime">
          <el-datetime-picker
            v-model="feedingForm.endTime"
            type="datetime"
            placeholder="选择结束时间"
            style="width: 100%"
          ></el-datetime-picker>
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
          <el-datetime-picker
            v-model="excretionForm.time"
            type="datetime"
            placeholder="选择时间"
            style="width: 100%"
          ></el-datetime-picker>
        </el-form-item>
        <el-form-item label="备注" prop="notes">
          <el-input v-model="excretionForm.notes" type="textarea" placeholder="请输入备注"></el-input>
        </el-form-item>
      </el-form>

      <!-- 抚触记录表单 -->
      <el-form v-else-if="currentRecordType === 'massage'" :model="massageForm" :rules="massageRules" ref="massageFormRef" label-width="100px">
        <el-form-item label="开始时间" prop="startTime">
          <el-datetime-picker
            v-model="massageForm.startTime"
            type="datetime"
            placeholder="选择开始时间"
            style="width: 100%"
          ></el-datetime-picker>
        </el-form-item>
        <el-form-item label="结束时间" prop="endTime">
          <el-datetime-picker
            v-model="massageForm.endTime"
            type="datetime"
            placeholder="选择结束时间"
            style="width: 100%"
          ></el-datetime-picker>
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
          <el-datetime-picker
            v-model="cleaningForm.time"
            type="datetime"
            placeholder="选择时间"
            style="width: 100%"
          ></el-datetime-picker>
        </el-form-item>
        <el-form-item label="备注" prop="notes">
          <el-input v-model="cleaningForm.notes" type="textarea" placeholder="请输入备注"></el-input>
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
import { useBabyStore } from '../../stores/babyStore'
import { useRecordStore } from '../../stores/recordStore'
import { ArrowDown, Plus } from '@element-plus/icons-vue'

const router = useRouter()
const babyStore = useBabyStore()
const recordStore = useRecordStore()

const activeTab = ref('feeding')
const recordDialogVisible = ref(false)
const currentRecordType = ref('')

// 表单引用
const feedingFormRef = ref(null)
const excretionFormRef = ref(null)
const massageFormRef = ref(null)
const cleaningFormRef = ref(null)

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

// 计算属性
const dialogTitle = computed(() => {
  const titles = {
    feeding: '添加喂养记录',
    excretion: '添加排泄记录',
    massage: '添加抚触记录',
    cleaning: '添加清洁记录'
  }
  return titles[currentRecordType.value] || '添加记录'
})

// 方法
const formatDateTime = (date) => {
  if (!date) return ''
  const d = new Date(date)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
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
      recordStore.fetchCleanings(babyId)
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
.records-container {
  padding: 20px;
}

.baby-selector {
  margin-bottom: 20px;
  text-align: right;
}

.records-tabs {
  margin-top: 20px;
}

.tab-content {
  padding: 20px 0;
}

.add-button {
  margin-bottom: 20px;
}

.records-table {
  width: 100%;
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
}
</style>