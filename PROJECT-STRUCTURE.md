# QDrillOps 项目结构说明

## 项目概述
QDrillOps 是一个专为石油勘探开发设计的实时钻井监控系统，包含完整的前后端实现。

## 目录结构

```
QDrillOps/
├── frontend/           # 前端Web界面代码
│   ├── index.html      # 主页面
│   ├── login.html      # 登录页面  
│   ├── dashboard.html  # 仪表板页面
│   ├── css/            # 样式文件
│   ├── js/             # JavaScript文件
│   └── images/         # 图片资源
│
├── backend/            # 后端服务代码 (TypeScript + Fastify)
│   ├── src/            # 源代码
│   │   ├── server.ts   # 主服务器入口
│   │   ├── routes/     # API路由
│   │   ├── models/     # 数据模型
│   │   ├── services/   # 业务服务
│   │   └── middleware/ # 中间件
│   ├── data/           # 数据库文件
│   ├── logs/           # 日志文件
│   ├── nginx/          # Nginx配置
│   ├── ssl/            # SSL证书
│   ├── scripts/        # 工具脚本
│   ├── dist/           # 编译输出
│   ├── package.json    # 依赖配置
│   ├── tsconfig.json   # TypeScript配置
│   └── ecosystem.config.js # PM2配置
│
├── README.md           # 项目总说明
└── PROJECT-STRUCTURE.md # 项目结构说明（本文档）
```

## 部署说明
- **前端**: 静态文件部署在 `/var/www/html`
- **后端**: 运行在端口 3000，通过 systemd 服务管理
- **数据库**: SQLite 文件存储在 `backend/data/qdrill-ops.db`

## 技术栈
- **前端**: HTML5 + CSS3 + JavaScript (ES6+)
- **后端**: Fastify + TypeScript + SQLite
- **部署**: Nginx + systemd + PM2