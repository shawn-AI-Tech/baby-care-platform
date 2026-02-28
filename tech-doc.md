# 宝宝护理平台技术架构设计方案

## 1. 技术栈选择

### 1.1 前端技术栈
- **框架**：Vue 3
- **构建工具**：Vite
- **状态管理**：Pinia
- **UI组件库**：Element Plus
- **图表库**：ECharts
- **路由**：Vue Router
- **HTTP请求**：Axios
- **本地存储**：localStorage

### 1.2 后端技术栈
- **语言**：Node.js
- **框架**：Express
- **数据库**：MongoDB
- **认证**：JWT
- **日志**：Winston
- **测试**：Jest

### 1.3 部署方案
- **前端**：Vercel
- **后端**：Heroku
- **数据库**：MongoDB Atlas

## 2. 系统架构设计

### 2.1 架构图

```
+------------------+     +------------------+     +------------------+
|    前端应用      |     |    后端API       |     |    数据库        |
|  (Vue 3 + Vite)  |<--->|  (Node.js + Exp) |<--->|  (MongoDB Atlas) |
+------------------+     +------------------+     +------------------+
        ^                        ^                        ^
        |                        |                        |
        +------------------------+------------------------+
                      认证与授权 (JWT)
```

### 2.2 核心模块划分

#### 前端模块
1. **用户认证模块**：处理登录、注册、密码重置等功能
2. **宝宝档案模块**：管理宝宝基本信息、成长记录
3. **护理记录模块**：记录喂养、排泄、抚触、清洁、睡眠等数据
4. **数据分析模块**：展示统计图表、趋势分析
5. **提醒模块**：管理各类护理提醒
6. **设置模块**：用户偏好设置、家庭成员管理

#### 后端模块
1. **认证模块**：处理用户认证、JWT生成与验证
2. **用户模块**：管理用户信息、家庭成员关系
3. **宝宝模块**：管理宝宝档案、成长数据
4. **护理记录模块**：管理各类护理记录数据
5. **统计模块**：提供数据统计与分析功能
6. **提醒模块**：管理提醒设置与触发

## 3. 数据库设计

### 3.1 数据模型

#### 用户模型 (users)
```javascript
{
  _id: ObjectId,
  username: String,       // 用户名
  password: String,       // 密码（加密存储）
  email: String,          // 邮箱
  phone: String,          // 手机号
  avatar: String,         // 头像
  role: String,           // 角色（家长、保姆等）
  createdAt: Date,        // 创建时间
  updatedAt: Date         // 更新时间
}
```

#### 宝宝档案模型 (babies)
```javascript
{
  _id: ObjectId,
  userId: ObjectId,       // 关联用户ID
  name: String,           // 宝宝姓名
  gender: String,         // 性别
  birthday: Date,         // 出生日期
  bloodType: String,      // 血型
  avatar: String,         // 头像
  height: Number,         // 身高（cm）
  weight: Number,         // 体重（kg）
  headCircumference: Number, // 头围（cm）
  createdAt: Date,        // 创建时间
  updatedAt: Date         // 更新时间
}
```

#### 喂养记录模型 (feedings)
```javascript
{
  _id: ObjectId,
  babyId: ObjectId,       // 关联宝宝ID
  userId: ObjectId,       // 关联用户ID
  type: String,           // 喂养类型（母乳、配方奶、辅食等）
  amount: Number,         // 喂养量（ml或克）
  startTime: Date,        // 开始时间
  endTime: Date,          // 结束时间
  notes: String,          // 备注
  createdAt: Date,        // 创建时间
  updatedAt: Date         // 更新时间
}
```

#### 排泄记录模型 (excretions)
```javascript
{
  _id: ObjectId,
  babyId: ObjectId,       // 关联宝宝ID
  userId: ObjectId,       // 关联用户ID
  type: String,           // 排泄类型（小便、大便）
  color: String,          // 颜色
  texture: String,        // 质地
  amount: String,         // 量
  notes: String,          // 备注
  time: Date,             // 时间
  createdAt: Date,        // 创建时间
  updatedAt: Date         // 更新时间
}
```

#### 抚触记录模型 (massages)
```javascript
{
  _id: ObjectId,
  babyId: ObjectId,       // 关联宝宝ID
  userId: ObjectId,       // 关联用户ID
  startTime: Date,        // 开始时间
  endTime: Date,          // 结束时间
  duration: Number,       // 持续时长（分钟）
  parts: [String],        // 抚触部位
  notes: String,          // 备注
  photos: [String],       // 照片
  createdAt: Date,        // 创建时间
  updatedAt: Date         // 更新时间
}
```

#### 清洁记录模型 (cleanings)
```javascript
{
  _id: ObjectId,
  babyId: ObjectId,       // 关联宝宝ID
  userId: ObjectId,       // 关联用户ID
  type: String,           // 清洁类型（洗澡、洗脸、洗手、洗脚等）
  time: Date,             // 时间
  notes: String,          // 备注
  photos: [String],       // 照片
  createdAt: Date,        // 创建时间
  updatedAt: Date         // 更新时间
}
```

#### 睡眠记录模型 (sleeps)
```javascript
{
  _id: ObjectId,
  babyId: ObjectId,       // 关联宝宝ID
  userId: ObjectId,       // 关联用户ID
  startTime: Date,        // 开始时间
  endTime: Date,          // 结束时间
  duration: Number,       // 持续时长（分钟）
  quality: String,        // 睡眠质量
  environment: String,    // 睡眠环境
  notes: String,          // 备注
  createdAt: Date,        // 创建时间
  updatedAt: Date         // 更新时间
}
```

#### 健康记录模型 (healths)
```javascript
{
  _id: ObjectId,
  babyId: ObjectId,       // 关联宝宝ID
  userId: ObjectId,       // 关联用户ID
  type: String,           // 记录类型（体温、用药、疫苗、就诊等）
  value: String,          // 记录值
  time: Date,             // 时间
  notes: String,          // 备注
  doctor: String,         // 医生（就诊记录）
  hospital: String,       // 医院（就诊记录）
  createdAt: Date,        // 创建时间
  updatedAt: Date         // 更新时间
}
```

#### 提醒模型 (reminders)
```javascript
{
  _id: ObjectId,
  babyId: ObjectId,       // 关联宝宝ID
  userId: ObjectId,       // 关联用户ID
  type: String,           // 提醒类型（喂养、排泄、睡眠、用药、疫苗等）
  time: String,           // 提醒时间（HH:MM）
  frequency: String,      // 频率（每天、每周等）
  active: Boolean,        // 是否激活
  createdAt: Date,        // 创建时间
  updatedAt: Date         // 更新时间
}
```

### 3.2 索引设计

为了提高查询性能，需要为以下字段创建索引：

1. **用户模型**：`email`、`phone`（唯一索引）
2. **宝宝档案模型**：`userId`（普通索引）
3. **护理记录模型**：`babyId`、`userId`、`startTime`/`time`（普通索引）
4. **提醒模型**：`babyId`、`userId`、`active`（普通索引）

## 4. API设计

### 4.1 认证API

| 路径 | 方法 | 功能 | 请求体 | 响应 |
|------|------|------|--------|------|
| `/api/auth/register` | POST | 注册新用户 | `{ username, email, phone, password }` | `{ token, user }` |
| `/api/auth/login` | POST | 用户登录 | `{ email, password }` | `{ token, user }` |
| `/api/auth/refresh` | POST | 刷新token | `{ token }` | `{ token }` |
| `/api/auth/reset-password` | POST | 重置密码 | `{ email }` | `{ message }` |

### 4.2 用户API

| 路径 | 方法 | 功能 | 请求体 | 响应 |
|------|------|------|--------|------|
| `/api/users` | GET | 获取用户列表 | N/A | `[{ user }]` |
| `/api/users/:id` | GET | 获取用户详情 | N/A | `{ user }` |
| `/api/users/:id` | PUT | 更新用户信息 | `{ username, avatar, role }` | `{ user }` |
| `/api/users/:id` | DELETE | 删除用户 | N/A | `{ message }` |
| `/api/users/:id/change-password` | PUT | 修改密码 | `{ oldPassword, newPassword }` | `{ message }` |

### 4.3 宝宝API

| 路径 | 方法 | 功能 | 请求体 | 响应 |
|------|------|------|--------|------|
| `/api/babies` | GET | 获取宝宝列表 | N/A | `[{ baby }]` |
| `/api/babies` | POST | 创建宝宝档案 | `{ name, gender, birthday, bloodType }` | `{ baby }` |
| `/api/babies/:id` | GET | 获取宝宝详情 | N/A | `{ baby }` |
| `/api/babies/:id` | PUT | 更新宝宝信息 | `{ name, gender, birthday, bloodType, height, weight, headCircumference, avatar }` | `{ baby }` |
| `/api/babies/:id` | DELETE | 删除宝宝档案 | N/A | `{ message }` |

### 4.4 喂养记录API

| 路径 | 方法 | 功能 | 请求体 | 响应 |
|------|------|------|--------|------|
| `/api/feedings` | GET | 获取喂养记录列表 | N/A | `[{ feeding }]` |
| `/api/feedings` | POST | 创建喂养记录 | `{ babyId, type, amount, startTime, endTime, notes }` | `{ feeding }` |
| `/api/feedings/:id` | GET | 获取喂养记录详情 | N/A | `{ feeding }` |
| `/api/feedings/:id` | PUT | 更新喂养记录 | `{ type, amount, startTime, endTime, notes }` | `{ feeding }` |
| `/api/feedings/:id` | DELETE | 删除喂养记录 | N/A | `{ message }` |
| `/api/feedings/baby/:babyId` | GET | 获取指定宝宝的喂养记录 | N/A | `[{ feeding }]` |

### 4.5 排泄记录API

| 路径 | 方法 | 功能 | 请求体 | 响应 |
|------|------|------|--------|------|
| `/api/excretions` | GET | 获取排泄记录列表 | N/A | `[{ excretion }]` |
| `/api/excretions` | POST | 创建排泄记录 | `{ babyId, type, color, texture, amount, notes, time }` | `{ excretion }` |
| `/api/excretions/:id` | GET | 获取排泄记录详情 | N/A | `{ excretion }` |
| `/api/excretions/:id` | PUT | 更新排泄记录 | `{ type, color, texture, amount, notes, time }` | `{ excretion }` |
| `/api/excretions/:id` | DELETE | 删除排泄记录 | N/A | `{ message }` |
| `/api/excretions/baby/:babyId` | GET | 获取指定宝宝的排泄记录 | N/A | `[{ excretion }]` |

### 4.6 抚触记录API

| 路径 | 方法 | 功能 | 请求体 | 响应 |
|------|------|------|--------|------|
| `/api/massages` | GET | 获取抚触记录列表 | N/A | `[{ massage }]` |
| `/api/massages` | POST | 创建抚触记录 | `{ babyId, startTime, endTime, duration, parts, notes, photos }` | `{ massage }` |
| `/api/massages/:id` | GET | 获取抚触记录详情 | N/A | `{ massage }` |
| `/api/massages/:id` | PUT | 更新抚触记录 | `{ startTime, endTime, duration, parts, notes, photos }` | `{ massage }` |
| `/api/massages/:id` | DELETE | 删除抚触记录 | N/A | `{ message }` |
| `/api/massages/baby/:babyId` | GET | 获取指定宝宝的抚触记录 | N/A | `[{ massage }]` |

### 4.7 清洁记录API

| 路径 | 方法 | 功能 | 请求体 | 响应 |
|------|------|------|--------|------|
| `/api/cleanings` | GET | 获取清洁记录列表 | N/A | `[{ cleaning }]` |
| `/api/cleanings` | POST | 创建清洁记录 | `{ babyId, type, time, notes, photos }` | `{ cleaning }` |
| `/api/cleanings/:id` | GET | 获取清洁记录详情 | N/A | `{ cleaning }` |
| `/api/cleanings/:id` | PUT | 更新清洁记录 | `{ type, time, notes, photos }` | `{ cleaning }` |
| `/api/cleanings/:id` | DELETE | 删除清洁记录 | N/A | `{ message }` |
| `/api/cleanings/baby/:babyId` | GET | 获取指定宝宝的清洁记录 | N/A | `[{ cleaning }]` |

### 4.8 睡眠记录API

| 路径 | 方法 | 功能 | 请求体 | 响应 |
|------|------|------|--------|------|
| `/api/sleeps` | GET | 获取睡眠记录列表 | N/A | `[{ sleep }]` |
| `/api/sleeps` | POST | 创建睡眠记录 | `{ babyId, startTime, endTime, duration, quality, environment, notes }` | `{ sleep }` |
| `/api/sleeps/:id` | GET | 获取睡眠记录详情 | N/A | `{ sleep }` |
| `/api/sleeps/:id` | PUT | 更新睡眠记录 | `{ startTime, endTime, duration, quality, environment, notes }` | `{ sleep }` |
| `/api/sleeps/:id` | DELETE | 删除睡眠记录 | N/A | `{ message }` |
| `/api/sleeps/baby/:babyId` | GET | 获取指定宝宝的睡眠记录 | N/A | `[{ sleep }]` |

### 4.9 健康记录API

| 路径 | 方法 | 功能 | 请求体 | 响应 |
|------|------|------|--------|------|
| `/api/healths` | GET | 获取健康记录列表 | N/A | `[{ health }]` |
| `/api/healths` | POST | 创建健康记录 | `{ babyId, type, value, time, notes, doctor, hospital }` | `{ health }` |
| `/api/healths/:id` | GET | 获取健康记录详情 | N/A | `{ health }` |
| `/api/healths/:id` | PUT | 更新健康记录 | `{ type, value, time, notes, doctor, hospital }` | `{ health }` |
| `/api/healths/:id` | DELETE | 删除健康记录 | N/A | `{ message }` |
| `/api/healths/baby/:babyId` | GET | 获取指定宝宝的健康记录 | N/A | `[{ health }]` |

### 4.10 提醒API

| 路径 | 方法 | 功能 | 请求体 | 响应 |
|------|------|------|--------|------|
| `/api/reminders` | GET | 获取提醒列表 | N/A | `[{ reminder }]` |
| `/api/reminders` | POST | 创建提醒 | `{ babyId, type, time, frequency, active }` | `{ reminder }` |
| `/api/reminders/:id` | GET | 获取提醒详情 | N/A | `{ reminder }` |
| `/api/reminders/:id` | PUT | 更新提醒 | `{ type, time, frequency, active }` | `{ reminder }` |
| `/api/reminders/:id` | DELETE | 删除提醒 | N/A | `{ message }` |
| `/api/reminders/baby/:babyId` | GET | 获取指定宝宝的提醒 | N/A | `[{ reminder }]` |

### 4.11 统计API

| 路径 | 方法 | 功能 | 请求体 | 响应 |
|------|------|------|--------|------|
| `/api/statistics/feeding/:babyId` | GET | 获取喂养统计数据 | N/A | `{ statistics }` |
| `/api/statistics/excretion/:babyId` | GET | 获取排泄统计数据 | N/A | `{ statistics }` |
| `/api/statistics/sleep/:babyId` | GET | 获取睡眠统计数据 | N/A | `{ statistics }` |
| `/api/statistics/health/:babyId` | GET | 获取健康统计数据 | N/A | `{ statistics }` |
| `/api/statistics/growth/:babyId` | GET | 获取生长发育统计数据 | N/A | `{ statistics }` |
| `/api/statistics/overview/:babyId` | GET | 获取综合统计数据 | N/A | `{ statistics }` |

## 5. 安全设计

### 5.1 认证与授权
- 使用JWT进行身份验证
- 密码使用bcrypt进行加密存储
- API请求需要携带有效token
- 基于角色的访问控制

### 5.2 数据安全
- HTTPS传输
- 敏感数据加密存储
- 定期数据备份
- 防止SQL注入和XSS攻击

### 5.3 隐私保护
- 用户数据匿名化处理
- 遵循数据最小化原则
- 提供数据删除功能

## 6. 性能优化

### 6.1 前端优化
- 组件懒加载
- 图片优化
- 缓存策略
- 代码分割

### 6.2 后端优化
- 数据库索引优化
- 缓存机制
- 批量处理
- 异步操作

### 6.3 数据库优化
- 合理的索引设计
- 数据分片
- 读写分离
- 查询优化

## 7. 部署方案

### 7.1 前端部署
- 使用Vercel进行部署
- 自动构建和部署
- CDN加速

### 7.2 后端部署
- 使用Heroku进行部署
- 环境变量配置
- 自动缩放

### 7.3 数据库部署
- 使用MongoDB Atlas云服务
- 高可用性配置
- 自动备份

## 8. 监控与日志

### 8.1 前端监控
- 错误监控
- 性能监控
- 用户行为分析

### 8.2 后端监控
- 服务器状态监控
- API请求监控
- 数据库性能监控

### 8.3 日志管理
- 使用Winston进行日志记录
- 分级日志（info, warn, error）
- 日志存储和分析

## 9. 测试策略

### 9.1 前端测试
- 单元测试
- 集成测试
- E2E测试

### 9.2 后端测试
- 单元测试
- API测试
- 性能测试

## 10. 开发流程

### 10.1 开发工具
- 代码版本控制：Git
- 代码审查：GitHub Pull Request
- 项目管理：Jira

### 10.2 开发规范
- 代码风格：ESLint + Prettier
- 提交规范：Conventional Commits
- 分支管理：Git Flow

### 10.3 发布流程
- 测试环境部署
- 预生产环境部署
- 生产环境部署

## 11. 技术风险评估

### 11.1 潜在风险
- 数据量增长导致性能下降
- 安全性问题
- 兼容性问题
- 第三方服务依赖风险

### 11.2 应对措施
- 数据库优化和扩容
- 加强安全措施
- 充分测试确保兼容性
- 备用方案和监控

## 12. 结论

本技术架构设计方案基于产品需求文档，采用现代化的技术栈和架构模式，确保系统的稳定性、安全性和可扩展性。通过合理的模块划分和API设计，实现了宝宝护理平台的核心功能。同时，考虑了性能优化、安全设计和部署方案，为系统的长期发展奠定了基础。

该方案符合产品需求文档中的技术实现要求，能够满足目标用户的需求，为年轻父母提供一个便捷、全面的宝宝护理工具。