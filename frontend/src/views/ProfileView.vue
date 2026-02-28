<template>
  <div class="profile-container">
    <el-card class="profile-card">
      <template #header>
        <div class="card-header">
          <span>宝宝档案管理</span>
          <el-button type="primary" @click="openCreateBabyDialog">添加宝宝</el-button>
        </div>
      </template>
      
      <div v-if="!babyStore.hasBabies" class="no-babies">
        <el-empty description="还没有宝宝档案，点击添加按钮创建" />
      </div>
      
      <div v-else class="babies-list">
        <el-card
          v-for="baby in babyStore.babies"
          :key="baby._id"
          class="baby-card"
          :class="{ 'active': baby._id === babyStore.currentBabyId }"
        >
          <div class="baby-info">
            <div class="baby-avatar">
              <el-avatar :size="80" :src="baby.avatar || defaultAvatar">{{ baby.name.charAt(0) }}</el-avatar>
            </div>
            <div class="baby-details">
              <h3>{{ baby.name }}</h3>
              <p>{{ baby.gender }} | {{ formatDate(baby.birthday) }}</p>
              <p v-if="baby.bloodType">血型：{{ baby.bloodType }}</p>
            </div>
            <div class="baby-actions">
              <el-button size="small" @click="setCurrentBaby(baby)">设为当前</el-button>
              <el-button size="small" type="primary" @click="openEditBabyDialog(baby)">编辑</el-button>
              <el-button size="small" type="danger" @click="deleteBaby(baby._id)">删除</el-button>
            </div>
          </div>
        </el-card>
      </div>
    </el-card>
    
    <!-- 创建宝宝对话框 -->
    <el-dialog
      v-model="createDialogVisible"
      title="添加宝宝"
      width="500px"
    >
      <el-form :model="babyForm" :rules="babyRules" ref="babyFormRef" label-width="100px">
        <el-form-item label="宝宝姓名" prop="name">
          <el-input v-model="babyForm.name" placeholder="请输入宝宝姓名"></el-input>
        </el-form-item>
        <el-form-item label="性别" prop="gender">
          <el-radio-group v-model="babyForm.gender">
            <el-radio label="男">男</el-radio>
            <el-radio label="女">女</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="出生日期" prop="birthday">
          <el-date-picker
            v-model="babyForm.birthday"
            type="date"
            placeholder="选择出生日期"
            style="width: 100%"
          ></el-date-picker>
        </el-form-item>
        <el-form-item label="血型" prop="bloodType">
          <el-select v-model="babyForm.bloodType" placeholder="选择血型">
            <el-option label="A型" value="A型"></el-option>
            <el-option label="B型" value="B型"></el-option>
            <el-option label="AB型" value="AB型"></el-option>
            <el-option label="O型" value="O型"></el-option>
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="createDialogVisible = false">取消</el-button>
          <el-button type="primary" @click="createBaby">确定</el-button>
        </span>
      </template>
    </el-dialog>
    
    <!-- 编辑宝宝对话框 -->
    <el-dialog
      v-model="editDialogVisible"
      title="编辑宝宝"
      width="500px"
    >
      <el-form :model="editBabyForm" :rules="babyRules" ref="editBabyFormRef" label-width="100px">
        <el-form-item label="宝宝姓名" prop="name">
          <el-input v-model="editBabyForm.name" placeholder="请输入宝宝姓名"></el-input>
        </el-form-item>
        <el-form-item label="性别" prop="gender">
          <el-radio-group v-model="editBabyForm.gender">
            <el-radio label="男">男</el-radio>
            <el-radio label="女">女</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="出生日期" prop="birthday">
          <el-date-picker
            v-model="editBabyForm.birthday"
            type="date"
            placeholder="选择出生日期"
            style="width: 100%"
          ></el-date-picker>
        </el-form-item>
        <el-form-item label="血型" prop="bloodType">
          <el-select v-model="editBabyForm.bloodType" placeholder="选择血型">
            <el-option label="A型" value="A型"></el-option>
            <el-option label="B型" value="B型"></el-option>
            <el-option label="AB型" value="AB型"></el-option>
            <el-option label="O型" value="O型"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="身高 (cm)" prop="height">
          <el-input v-model.number="editBabyForm.height" type="number" placeholder="请输入身高"></el-input>
        </el-form-item>
        <el-form-item label="体重 (kg)" prop="weight">
          <el-input v-model.number="editBabyForm.weight" type="number" placeholder="请输入体重"></el-input>
        </el-form-item>
        <el-form-item label="头围 (cm)" prop="headCircumference">
          <el-input v-model.number="editBabyForm.headCircumference" type="number" placeholder="请输入头围"></el-input>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="editDialogVisible = false">取消</el-button>
          <el-button type="primary" @click="updateBaby">确定</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useBabyStore } from '../stores/babyStore'

const babyStore = useBabyStore()
const createDialogVisible = ref(false)
const editDialogVisible = ref(false)
const babyFormRef = ref(null)
const editBabyFormRef = ref(null)
const defaultAvatar = 'https://cube.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png'

const babyForm = reactive({
  name: '',
  gender: '男',
  birthday: new Date(),
  bloodType: ''
})

const editBabyForm = reactive({
  id: '',
  name: '',
  gender: '男',
  birthday: new Date(),
  bloodType: '',
  height: '',
  weight: '',
  headCircumference: ''
})

const babyRules = {
  name: [
    { required: true, message: '请输入宝宝姓名', trigger: 'blur' }
  ],
  gender: [
    { required: true, message: '请选择性别', trigger: 'change' }
  ],
  birthday: [
    { required: true, message: '请选择出生日期', trigger: 'change' }
  ]
}

const formatDate = (date) => {
  if (!date) return ''
  const d = new Date(date)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

const openCreateBabyDialog = () => {
  // 重置表单
  Object.assign(babyForm, {
    name: '',
    gender: '男',
    birthday: new Date(),
    bloodType: ''
  })
  createDialogVisible.value = true
}

const openEditBabyDialog = (baby) => {
  // 填充表单
  Object.assign(editBabyForm, {
    id: baby._id,
    name: baby.name,
    gender: baby.gender,
    birthday: new Date(baby.birthday),
    bloodType: baby.bloodType || '',
    height: baby.height || '',
    weight: baby.weight || '',
    headCircumference: baby.headCircumference || ''
  })
  editDialogVisible.value = true
}

const createBaby = async () => {
  if (!babyFormRef.value) return
  
  try {
    await babyFormRef.value.validate()
    await babyStore.createBaby(babyForm)
    createDialogVisible.value = false
  } catch (error) {
    console.error('创建宝宝失败:', error)
  }
}

const updateBaby = async () => {
  if (!editBabyFormRef.value) return
  
  try {
    await editBabyFormRef.value.validate()
    await babyStore.updateBaby(editBabyForm.id, editBabyForm)
    editDialogVisible.value = false
  } catch (error) {
    console.error('更新宝宝失败:', error)
  }
}

const deleteBaby = async (babyId) => {
  try {
    await babyStore.deleteBaby(babyId)
  } catch (error) {
    console.error('删除宝宝失败:', error)
  }
}

const setCurrentBaby = (baby) => {
  babyStore.setCurrentBaby(baby)
}

onMounted(async () => {
  await babyStore.fetchBabies()
  babyStore.loadCurrentBaby()
})
</script>

<style scoped>
.profile-container {
  padding: 20px;
}

.profile-card {
  margin-bottom: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.no-babies {
  padding: 40px 0;
  text-align: center;
}

.babies-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
}

.baby-card {
  transition: all 0.3s ease;
  cursor: pointer;
}

.baby-card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.baby-card.active {
  border-color: #409eff;
  box-shadow: 0 0 0 2px rgba(64, 158, 255, 0.2);
}

.baby-info {
  display: flex;
  align-items: center;
}

.baby-avatar {
  margin-right: 20px;
}

.baby-details {
  flex: 1;
}

.baby-details h3 {
  margin: 0 0 10px 0;
  font-size: 18px;
}

.baby-details p {
  margin: 5px 0;
  color: #606266;
}

.baby-actions {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
}
</style>