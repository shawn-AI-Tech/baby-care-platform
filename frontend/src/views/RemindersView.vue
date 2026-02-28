<template>
  <div class="reminders-container">
    <el-card class="reminders-card">
      <template #header>
        <div class="card-header">
          <span>提醒管理</span>
          <el-button type="primary" @click="openReminderDialog" class="add-button">
            <el-icon><plus /></el-icon>
            添加提醒
          </el-button>
        </div>
      </template>
      
      <div v-if="reminderStore.reminders.length === 0" class="empty-state">
        <el-empty description="暂无提醒" />
      </div>
      
      <el-timeline v-else>
        <el-timeline-item
          v-for="reminder in sortedReminders"
          :key="reminder.id"
          :timestamp="formatDateTime(reminder.time)"
          :type="getReminderTypeColor(reminder.type)"
        >
          <div class="reminder-item">
            <h3>{{ reminder.title }}</h3>
            <p class="reminder-description">{{ reminder.description || '无描述' }}</p>
            <div class="reminder-meta">
              <span class="reminder-type">{{ getReminderTypeText(reminder.type) }}</span>
              <span v-if="reminder.repeat" class="reminder-repeat">{{ getRepeatText(reminder.repeat) }}</span>
            </div>
            <div class="reminder-actions">
              <el-button type="primary" size="small" @click="editReminder(reminder)">
                <el-icon><edit /></el-icon>
                编辑
              </el-button>
              <el-button type="danger" size="small" @click="deleteReminder(reminder.id)">
                <el-icon><delete /></el-icon>
                删除
              </el-button>
            </div>
          </div>
        </el-timeline-item>
      </el-timeline>
    </el-card>

    <!-- 提醒对话框 -->
    <el-dialog
      v-model="dialogVisible"
      :title="dialogTitle"
      width="500px"
    >
      <el-form :model="reminderForm" :rules="reminderRules" ref="reminderFormRef" label-width="100px">
        <el-form-item label="提醒类型" prop="type">
          <el-select v-model="reminderForm.type" placeholder="选择提醒类型">
            <el-option label="喂养提醒" value="feeding"></el-option>
            <el-option label="排泄提醒" value="excretion"></el-option>
            <el-option label="睡眠提醒" value="sleep"></el-option>
            <el-option label="用药提醒" value="medicine"></el-option>
            <el-option label="疫苗接种提醒" value="vaccine"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="提醒标题" prop="title">
          <el-input v-model="reminderForm.title" placeholder="请输入提醒标题"></el-input>
        </el-form-item>
        <el-form-item label="提醒描述" prop="description">
          <el-input v-model="reminderForm.description" type="textarea" placeholder="请输入提醒描述"></el-input>
        </el-form-item>
        <el-form-item label="提醒时间" prop="time">
          <el-date-picker
            v-model="reminderForm.time"
            type="datetime"
            placeholder="选择提醒时间"
            style="width: 100%"
          ></el-date-picker>
        </el-form-item>
        <el-form-item label="重复方式" prop="repeat">
          <el-select v-model="reminderForm.repeat" placeholder="选择重复方式">
            <el-option label="不重复" value="none"></el-option>
            <el-option label="每天" value="daily"></el-option>
            <el-option label="每周" value="weekly"></el-option>
            <el-option label="每月" value="monthly"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-select v-model="reminderForm.status" placeholder="选择状态">
            <el-option label="激活" value="active"></el-option>
            <el-option label="已完成" value="completed"></el-option>
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" @click="submitReminder">确定</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useBabyStore } from '../stores/babyStore'
import { useReminderStore } from '../stores/reminderStore'
import { Plus, Edit, Delete } from '@element-plus/icons-vue'

const router = useRouter()
const babyStore = useBabyStore()
const reminderStore = useReminderStore()

const dialogVisible = ref(false)
const reminderFormRef = ref(null)
const editingReminderId = ref(null)

const reminderForm = ref({
  type: '',
  title: '',
  description: '',
  time: new Date(),
  repeat: 'none',
  status: 'active'
})

const reminderRules = {
  type: [{ required: true, message: '请选择提醒类型', trigger: 'change' }],
  title: [{ required: true, message: '请输入提醒标题', trigger: 'blur' }],
  time: [{ required: true, message: '请选择提醒时间', trigger: 'change' }]
}

const dialogTitle = computed(() => {
  return editingReminderId.value ? '编辑提醒' : '添加提醒'
})

const sortedReminders = computed(() => {
  return [...reminderStore.reminders].sort((a, b) => new Date(a.time) - new Date(b.time))
})

const formatDateTime = (date) => {
  if (!date) return ''
  const d = new Date(date)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
}

const getReminderTypeColor = (type) => {
  const colors = {
    feeding: 'primary',
    excretion: 'success',
    sleep: 'warning',
    medicine: 'danger',
    vaccine: 'info'
  }
  return colors[type] || 'info'
}

const getReminderTypeText = (type) => {
  const texts = {
    feeding: '喂养提醒',
    excretion: '排泄提醒',
    sleep: '睡眠提醒',
    medicine: '用药提醒',
    vaccine: '疫苗接种提醒'
  }
  return texts[type] || type
}

const getRepeatText = (repeat) => {
  const texts = {
    none: '不重复',
    daily: '每天',
    weekly: '每周',
    monthly: '每月'
  }
  return texts[repeat] || repeat
}

const openReminderDialog = () => {
  editingReminderId.value = null
  reminderForm.value = {
    type: '',
    title: '',
    description: '',
    time: new Date(),
    repeat: 'none',
    status: 'active'
  }
  dialogVisible.value = true
}

const editReminder = (reminder) => {
  editingReminderId.value = reminder.id
  reminderForm.value = {
    type: reminder.type,
    title: reminder.title,
    description: reminder.description,
    time: new Date(reminder.time),
    repeat: reminder.repeat || 'none',
    status: reminder.status || 'active'
  }
  dialogVisible.value = true
}

const submitReminder = async () => {
  if (!babyStore.currentBaby) return
  
  try {
    await reminderFormRef.value.validate()
    
    const babyId = babyStore.currentBaby._id
    const userId = JSON.parse(localStorage.getItem('user')).id
    
    const reminderData = {
      ...reminderForm.value,
      babyId,
      userId
    }
    
    if (editingReminderId.value) {
      await reminderStore.updateReminder(editingReminderId.value, reminderData)
    } else {
      await reminderStore.createReminder(reminderData)
    }
    
    dialogVisible.value = false
  } catch (error) {
    console.error('提交提醒失败:', error)
  }
}

const deleteReminder = async (id) => {
  try {
    await reminderStore.deleteReminder(id)
  } catch (error) {
    console.error('删除提醒失败:', error)
  }
}

const fetchReminders = async () => {
  if (babyStore.currentBabyId) {
    await reminderStore.fetchReminders(babyStore.currentBabyId)
  }
}

watch(() => babyStore.currentBabyId, (newBabyId) => {
  if (newBabyId) {
    fetchReminders()
  }
})

onMounted(async () => {
  await babyStore.fetchBabies()
  babyStore.loadCurrentBaby()
  if (babyStore.currentBabyId) {
    await fetchReminders()
  }
})
</script>

<style scoped>
.reminders-container {
  padding: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.add-button {
  display: flex;
  align-items: center;
  gap: 5px;
}

.empty-state {
  padding: 40px 0;
  text-align: center;
}

.reminder-item {
  padding: 10px;
  background-color: #f5f7fa;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.reminder-item h3 {
  margin: 0 0 5px 0;
  font-size: 16px;
  font-weight: 600;
}

.reminder-description {
  margin: 0 0 10px 0;
  font-size: 14px;
  color: #606266;
}

.reminder-meta {
  display: flex;
  gap: 10px;
  margin-bottom: 10px;
  font-size: 12px;
  color: #909399;
}

.reminder-actions {
  display: flex;
  gap: 10px;
  margin-top: 10px;
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
}

@media (max-width: 768px) {
  .reminders-container {
    padding: 10px;
  }
  
  .reminder-item {
    padding: 8px;
  }
  
  .reminder-actions {
    flex-direction: column;
  }
  
  .reminder-actions .el-button {
    width: 100%;
  }
}
</style>