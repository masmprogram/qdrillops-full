#!/usr/bin/env ts-node

import { DatabaseManager } from '../src/database/database';

/**
 * 数据库迁移脚本
 * 用于在生产环境中初始化所有表结构
 */
async function migrateDatabase() {
  console.log('🚀 开始数据库迁移...');
  
  try {
    // 初始化数据库管理器（会自动创建所有表）
    const dbManager = DatabaseManager.getInstance();
    const db = dbManager.getDatabase();
    
    // 验证所有表是否存在
    const tables = [
      'sys_user', 'sys_role', 'sys_user_role',
      'sys_i18n', 'sys_dimension', 'sys_dict', 'sys_log_audit',
      'wells', 'drilling_data'
    ];
    
    for (const table of tables) {
      const exists = db.prepare(
        `SELECT name FROM sqlite_master WHERE type='table' AND name=?`
      ).get(table);
      
      if (!exists) {
        throw new Error(`❌ 表 ${table} 未创建`);
      }
    }
    
    console.log('✅ 所有表结构已验证');
    console.log('🎉 数据库迁移完成！');
    
    // 关闭数据库连接
    dbManager.close();
    
  } catch (error) {
    console.error('❌ 数据库迁移失败:', error);
    process.exit(1);
  }
}

// 如果直接运行此脚本
if (require.main === module) {
  migrateDatabase();
}