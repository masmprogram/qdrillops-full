# QDrillOps Backend - 智能钻井过程监控及优化系统

## 📋 项目概述
QDrillOps 后端服务是专为石油勘探开发设计的实时钻井监控系统，用于监控钻井过程中的数据，分析实时工程参数，提示和指导现场工程师控制钻井参数。

**技术栈**: Fastify + TypeScript + SQLite  
**部署环境**: 阿里云微型服务器 (2核CPU / 4G内存 / 50G硬盘)

## 🗂️ 数据库结构

根据《QDrillOps 系统基础数据库建模指南 (v1.0)》，系统包含以下表结构：

### 🔐 身份与访问控制域 (Auth & RBAC)
- `sys_user` - 用户实体（钻井总监、司钻、泥浆工程师等）
- `sys_role` - 角色实体（角色编码和名称）
- `sys_user_role` - 用户角色多对多关联表

### 🌍 全球化钻井标准域 (I18n & Dimension)
- `sys_i18n` - 国际化字典（支持多语言）
- `sys_dimension` - 量纲与单位换算（公英制热切换）

### ⚙️ 业务配置与监控域 (Config & Audit)
- `sys_dict` - 业务字典（钻井参数枚举）
- `sys_log_audit` - 审计日志（关键作业指令记录）

### 🛢️ 核心业务域
- `wells` - 井信息表
- `drilling_data` - 钻井实时数据表

## 🚀 快速开始

### 1. 安装依赖
```bash
npm install
```

### 2. 数据库迁移
```bash
npm run migrate
```

### 3. 开发模式
```bash
npm run dev
```

### 4. 生产模式
```bash
npm run build
pm2 start ecosystem.config.js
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

## 📁 项目结构
```
src/
├── models/              # 数据模型定义
├── database/           # 数据库管理
├── services/           # 业务逻辑服务
├── routes/             # API路由
└── server.ts           # 主服务器入口
scripts/
└── migrate-db.ts       # 数据库迁移脚本
```

## 🤝 贡献指南
欢迎提交 Issue 和 Pull Request！

---
**版本**: v1.0.0  
**许可证**: MIT