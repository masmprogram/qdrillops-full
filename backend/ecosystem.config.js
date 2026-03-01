module.exports = {
  apps: [{
    name: 'qdrill-ops',
    script: 'dist/server.js',
    instances: 1, // 单实例，节省内存
    max_memory_restart: '800M', // 内存超过800MB重启
    env: {
      NODE_ENV: 'production',
      PORT: 3000,
      HOST: '0.0.0.0',
      JWT_SECRET: 'qdrill-ops-secret-key-2026'
    },
    // 日志配置
    log_file: './logs/app.log',
    error_file: './logs/error.log',
    out_file: './logs/out.log',
    // 合并日志
    merge_logs: true,
    // 日志轮转
    log_date_format: 'YYYY-MM-DD HH:mm:ss'
  }]
};