<template>
  <div class="register-container">
    <div class="register-card">
      <div class="register-header">
        <div class="logo">
          <i class="el-icon-baby-carriage"></i>
          <h1>宝宝护理平台</h1>
        </div>
        <h2>创建账号</h2>
        <p>填写以下信息注册账号</p>
      </div>
      <el-form :model="registerForm" :rules="rules" ref="registerFormRef" label-position="top">
        <el-form-item label="用户名" prop="username">
          <el-input v-model="registerForm.username" placeholder="请输入用户名" prefix-icon="el-icon-user">
          </el-input>
        </el-form-item>
        <el-form-item label="邮箱" prop="email">
          <el-input v-model="registerForm.email" placeholder="请输入邮箱" prefix-icon="el-icon-message">
          </el-input>
        </el-form-item>
        <el-form-item label="手机号" prop="phone">
          <el-input v-model="registerForm.phone" placeholder="请输入手机号" prefix-icon="el-icon-phone">
          </el-input>
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input v-model="registerForm.password" type="password" placeholder="请输入密码" prefix-icon="el-icon-lock" show-password>
          </el-input>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="register" :loading="loading" class="register-button">注册</el-button>
        </el-form-item>
        <div class="register-footer">
          <span>已有账号？</span>
          <el-button type="text" @click="goToLogin" class="login-link">立即登录</el-button>
        </div>
      </el-form>
      <div v-if="error" class="error-message">{{ error }}</div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../../stores/userStore'

const router = useRouter()
const userStore = useUserStore()
const registerFormRef = ref(null)
const loading = ref(false)
const error = ref('')

const registerForm = reactive({
  username: '',
  email: '',
  phone: '',
  password: ''
})

const rules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 2, max: 20, message: '用户名长度在2-20之间', trigger: 'blur' }
  ],
  email: [
    { required: true, message: '请输入邮箱', trigger: 'blur' },
    { type: 'email', message: '请输入正确的邮箱格式', trigger: 'blur' }
  ],
  phone: [
    { required: true, message: '请输入手机号', trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号格式', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, message: '密码长度不能少于6位', trigger: 'blur' }
  ]
}

const register = async () => {
  if (!registerFormRef.value) return
  
  try {
    await registerFormRef.value.validate()
    loading.value = true
    error.value = ''
    
    await userStore.register(
      registerForm.username,
      registerForm.email,
      registerForm.phone,
      registerForm.password
    )
    router.push('/home')
  } catch (err) {
    error.value = err.message || '注册失败'
  } finally {
    loading.value = false
  }
}

const goToLogin = () => {
  router.push('/auth/login')
}
</script>

<style scoped>
.register-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  font-family: 'PingFang SC', 'Helvetica Neue', Arial, sans-serif;
}

.register-card {
  width: 420px;
  padding: 40px;
  background-color: white;
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
  animation: fadeInUp 0.6s ease;
}

.register-header {
  text-align: center;
  margin-bottom: 30px;
}

.logo {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin-bottom: 16px;
}

.logo i {
  font-size: 32px;
  color: #409eff;
}

.logo h1 {
  font-size: 24px;
  font-weight: bold;
  color: #303133;
  margin: 0;
}

.register-header h2 {
  font-size: 20px;
  font-weight: 600;
  color: #303133;
  margin: 0 0 8px 0;
}

.register-header p {
  font-size: 14px;
  color: #909399;
  margin: 0;
}

.el-form {
  margin-bottom: 20px;
}

.el-form-item {
  margin-bottom: 20px;
}

.el-form-item__label {
  font-size: 14px;
  font-weight: 500;
  color: #606266;
  margin-bottom: 8px;
}

.el-input {
  border-radius: 8px;
  height: 48px;
  font-size: 14px;
}

.el-input__wrapper {
  border-radius: 8px;
}

.register-button {
  width: 100%;
  height: 48px;
  font-size: 16px;
  font-weight: 500;
  border-radius: 8px;
  background-color: #409eff;
  border: none;
  transition: all 0.3s ease;
}

.register-button:hover {
  background-color: #66b1ff;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(64, 158, 255, 0.3);
}

.register-button:active {
  transform: translateY(0);
}

.register-footer {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  margin-top: 20px;
  font-size: 14px;
  color: #909399;
}

.login-link {
  color: #409eff;
  font-weight: 500;
  transition: color 0.3s ease;
}

.login-link:hover {
  color: #66b1ff;
}

.error-message {
  color: #f56c6c;
  text-align: center;
  margin-top: 16px;
  font-size: 14px;
  padding: 12px;
  background-color: #fef0f0;
  border-radius: 8px;
  border: 1px solid #fbc4c4;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* 响应式设计 */
@media (max-width: 768px) {
  .register-card {
    width: 90%;
    max-width: 400px;
    padding: 30px 24px;
  }
  
  .logo i {
    font-size: 28px;
  }
  
  .logo h1 {
    font-size: 20px;
  }
  
  .register-header h2 {
    font-size: 18px;
  }
  
  .el-input {
    height: 44px;
  }
  
  .register-button {
    height: 44px;
  }
  
  .el-form-item {
    margin-bottom: 16px;
  }
}

@media (max-width: 480px) {
  .register-card {
    padding: 24px 20px;
  }
  
  .logo i {
    font-size: 24px;
  }
  
  .logo h1 {
    font-size: 18px;
  }
  
  .register-header h2 {
    font-size: 16px;
  }
}
</style>