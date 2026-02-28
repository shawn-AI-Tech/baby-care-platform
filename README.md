# 宝宝护理平台

一个全面的宝宝护理数据记录和管理平台，帮助父母更好地了解宝宝的生长发育情况。

## 功能特性

- **用户管理**：注册/登录、个人信息管理
- **宝宝档案管理**：创建、编辑、删除宝宝档案，记录生长数据
- **喂养记录**：记录喂养时间、类型、量，生成统计报表
- **排泄记录**：记录排泄时间、类型、性状，生成统计报表
- **抚触记录**：记录抚触时间、持续时长、抚触部位，生成统计报表
- **清洁记录**：记录清洁时间、类型，生成统计报表
- **睡眠记录**：记录睡眠开始时间、结束时间、睡眠质量，生成统计报表
- **健康记录**：记录体温、用药情况、疫苗接种情况，生成统计报表
- **数据分析**：提供日、周、月、年的数据分析，生成趋势图表
- **提醒功能**：支持喂养、排泄、睡眠、用药、疫苗接种提醒

## 技术栈

- **前端**：Vue 3 + Vite + Pinia + Element Plus + ECharts
- **后端**：Node.js + Express + SQLite + Sequelize
- **认证**：JWT
- **API设计**：RESTful API

## 快速开始

### 环境要求

- Node.js 14.0+
- npm 6.0+

### 安装步骤

1. **克隆项目**

```bash
git clone https://github.com/yourusername/baby-care-platform.git
cd baby-care-platform
```

2. **安装后端依赖**

```bash
cd backend
npm install
```

3. **安装前端依赖**

```bash
cd ../frontend
npm install
```

4. **启动后端服务**

```bash
cd ../backend
npm start
```

5. **启动前端服务**

```bash
cd ../frontend
npm run dev
```

6. **访问应用**

打开浏览器访问：http://localhost:5173

## 项目结构

```
baby-care-platform/
├── backend/           # 后端代码
│   ├── config/        # 配置文件
│   ├── controllers/   # 控制器
│   ├── models/        # 数据模型
│   ├── routes/        # 路由
│   ├── middleware/    # 中间件
│   ├── app.js         # 应用入口
│   └── package.json   # 后端依赖
├── frontend/          # 前端代码
│   ├── src/           # 源代码
│   │   ├── assets/    # 静态资源
│   │   ├── components/# 组件
│   │   ├── views/     # 页面
│   │   ├── stores/    # 状态管理
│   │   ├── router/    # 路由
│   │   └── main.js    # 前端入口
│   └── package.json   # 前端依赖
├── PRD.md             # 产品需求文档
└── README.md          # 项目说明文档
```

## 数据库设计

- **User**：用户信息
- **Baby**：宝宝档案
- **Feeding**：喂养记录
- **Excretion**：排泄记录
- **Massage**：抚触记录
- **Cleaning**：清洁记录
- **Sleep**：睡眠记录
- **Health**：健康记录
- **Reminder**：提醒

## API接口

- **认证API**：/api/auth/*
- **用户API**：/api/users/*
- **宝宝API**：/api/babies/*
- **喂养记录API**：/api/feedings/*
- **排泄记录API**：/api/excretions/*
- **抚触记录API**：/api/massages/*
- **清洁记录API**：/api/cleanings/*
- **睡眠记录API**：/api/sleeps/*
- **健康记录API**：/api/healths/*
- **统计API**：/api/statistics/*
- **提醒API**：/api/reminders/*

## 开发团队

- 产品需求：产品需求师
- 架构设计：架构师
- 代码实现：代码工匠

## 许可证

MIT
