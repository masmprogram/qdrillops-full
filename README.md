# QDrillOps - 智能钻井过程监控及优化系统

## 📋 项目概述
QDrillOps 是一个专为石油勘探开发设计的实时钻井监控系统，用于监控钻井过程中的数据，分析实时工程参数，提示和指导现场工程师控制钻井参数。

**技术栈**: Fastify + TypeScript + SQLite (后端) + HTML/CSS/JS (前端)  
**部署环境**: 阿里云微型服务器 (2核CPU / 4G内存 / 50G硬盘)

## 🗂️ 项目结构
```
QDrillOps/
├── frontend/           # 前端Web界面代码
└── backend/            # 后端服务代码 (TypeScript + Fastify)
    ├── src/            # 源代码
    ├── public/         # 静态资源 (也可由前端提供)
    ├── data/           # 数据库文件
    ├── logs/           # 日志文件
    ├── nginx/          # Nginx配置
    ├── ssl/            # SSL证书
    ├── scripts/        # 脚本工具
    ├── dist/           # 编译输出
    ├── package.json    # 依赖配置
    ├── tsconfig.json   # TypeScript配置
    └── server.ts       # 主服务器入口
```

## 🚀 快速开始

### 1. 安装后端依赖
```bash
cd backend
npm install
```

### 2. 数据库迁移
```bash
npm run migrate
```

### 3. 开发模式
```bash
# 后端
cd backend
npm run dev

# 前端 (单独服务器)
cd frontend/client
npm start
```

### 4. 生产模式
```bash
# 构建后端
cd backend
npm run build

# 启动后端服务
npm start

# 前端静态文件位于 frontend/ 目录
```

## 📊 API 端点
- `GET /health` - 健康检查
- `GET /api/wells` - 获取井列表
- `POST /api/wells` - 创建新井
- `POST /api/drilling-data` - 接收实时钻井数据
- `GET /api/wells/:wellId/latest` - 获取特定井的最新数据
- `GET /api/wells/:wellId/history` - 获取井的历史数据

## 🏗️ 资源优化特性
- **内存限制**: ~150MB 内存占用
- **连接池**: SQLite 最大连接数 = 5
- **命名规范**: Snake Case (下划线命名)
- **缓存策略**: 业务字典缓存到内存
- **日志管理**: 自动清理90天以上的审计日志

---
**版本**: v1.0.0  
**许可证**: MIT