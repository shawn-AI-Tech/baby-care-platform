<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';

const router = useRouter();
const route = useRoute();
const isAuthenticated = ref(false);

onMounted(() => {
  isAuthenticated.value = !!localStorage.getItem('token');
});

const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  isAuthenticated.value = false;
  router.push('/auth/login');
};
</script>

<template>
  <div class="app-container">
    <!-- 顶部导航栏 -->
    <header v-if="isAuthenticated" class="app-header">
      <div class="logo">
        <i class="el-icon-baby-carriage"></i>
        <span>宝宝护理平台</span>
      </div>
      <nav class="nav-menu">
        <router-link to="/home" class="nav-item" :class="{ active: route.path === '/home' }">
          <i class="el-icon-s-home"></i>
          <span>首页</span>
        </router-link>
        <router-link to="/records" class="nav-item" :class="{ active: route.path === '/records' }">
          <i class="el-icon-edit"></i>
          <span>记录</span>
        </router-link>
        <router-link to="/statistics" class="nav-item" :class="{ active: route.path === '/statistics' }">
          <i class="el-icon-data-line"></i>
          <span>统计</span>
        </router-link>
        <router-link to="/profile" class="nav-item" :class="{ active: route.path === '/profile' }">
          <i class="el-icon-user"></i>
          <span>我的</span>
        </router-link>
        <router-link to="/reminders" class="nav-item" :class="{ active: route.path === '/reminders' }">
          <i class="el-icon-alarm-clock"></i>
          <span>提醒</span>
        </router-link>
      </nav>
      <div class="user-info">
        <el-dropdown>
          <span class="user-dropdown">
            <el-avatar size="small" :src="null" icon="el-icon-user"></el-avatar>
            <span class="user-name">用户</span>
            <i class="el-icon-arrow-down"></i>
          </span>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item @click="logout">退出登录</el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </div>
    </header>

    <!-- 主内容区 -->
    <main class="app-main">
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>

    <!-- 底部导航栏（移动端） -->
    <footer v-if="isAuthenticated" class="app-footer">
      <router-link to="/home" class="footer-item" :class="{ active: route.path === '/home' }">
        <i class="el-icon-s-home"></i>
        <span>首页</span>
      </router-link>
      <router-link to="/records" class="footer-item" :class="{ active: route.path === '/records' }">
        <i class="el-icon-edit"></i>
        <span>记录</span>
      </router-link>
      <router-link to="/statistics" class="footer-item" :class="{ active: route.path === '/statistics' }">
        <i class="el-icon-data-line"></i>
        <span>统计</span>
      </router-link>
      <router-link to="/profile" class="footer-item" :class="{ active: route.path === '/profile' }">
          <i class="el-icon-user"></i>
          <span>我的</span>
        </router-link>
        <router-link to="/reminders" class="footer-item" :class="{ active: route.path === '/reminders' }">
          <i class="el-icon-alarm-clock"></i>
          <span>提醒</span>
        </router-link>
    </footer>
  </div>
</template>

<style scoped>
.app-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: #f5f5f5;
  font-family: 'PingFang SC', 'Helvetica Neue', Arial, sans-serif;
}

.app-header {
  background-color: #409eff;
  color: white;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  position: sticky;
  top: 0;
  z-index: 100;
}

.logo {
  display: flex;
  align-items: center;
  font-size: 20px;
  font-weight: bold;
  gap: 8px;
}

.logo i {
  font-size: 24px;
}

.nav-menu {
  display: flex;
  gap: 8px;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 4px;
  color: white;
  text-decoration: none;
  padding: 8px 16px;
  border-radius: 20px;
  transition: all 0.3s ease;
  font-size: 14px;
}

.nav-item:hover {
  background-color: rgba(255, 255, 255, 0.1);
  transform: translateY(-2px);
}

.nav-item.active {
  background-color: rgba(255, 255, 255, 0.2);
  font-weight: bold;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.user-info {
  display: flex;
  align-items: center;
}

.user-dropdown {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 20px;
  transition: background-color 0.3s ease;
}

.user-dropdown:hover {
  background-color: rgba(255, 255, 255, 0.1);
}

.user-name {
  font-size: 14px;
}

.app-main {
  flex: 1;
  padding: 24px;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
}

.app-footer {
  background-color: white;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: space-around;
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.08);
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 100;
  display: none;
  border-top: 1px solid #ebeef5;
}

.footer-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #909399;
  text-decoration: none;
  font-size: 12px;
  transition: all 0.3s ease;
  padding: 8px;
  border-radius: 8px;
}

.footer-item:hover {
  background-color: #f5f7fa;
}

.footer-item.active {
  color: #409eff;
  background-color: #ecf5ff;
}

.footer-item i {
  font-size: 20px;
  margin-bottom: 4px;
  transition: transform 0.3s ease;
}

.footer-item.active i {
  transform: scale(1.1);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(10px);
}

/* 响应式设计 */
@media (max-width: 768px) {
  .app-header {
    padding: 0 16px;
  }
  
  .app-header .nav-menu {
    display: none;
  }
  
  .app-footer {
    display: flex;
  }
  
  .app-main {
    padding: 16px;
    padding-bottom: 80px;
  }
  
  .logo {
    font-size: 18px;
  }
  
  .logo i {
    font-size: 20px;
  }
}

@media (max-width: 480px) {
  .app-header {
    height: 56px;
  }
  
  .app-footer {
    height: 56px;
  }
  
  .app-main {
    padding-bottom: 70px;
  }
  
  .footer-item i {
    font-size: 18px;
  }
  
  .footer-item span {
    font-size: 11px;
  }
}
</style>
