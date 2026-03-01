import { DatabaseManager } from './database';

// 测试数据库初始化
async function testDatabase() {
  try {
    const dbManager = DatabaseManager.getInstance();
    const db = dbManager.getDatabase();
    
    // 测试所有表是否存在
    const tables = [
      'sys_user',
      'sys_role', 
      'sys_user_role',
      'sys_i18n',
      'sys_dimension',
      'sys_dict',
      'sys_log_audit',
      'wells',
      'drilling_data'
    ];
    
    console.log('🔍 检查数据库表结构...');
    for (const table of tables) {
      const exists = db.prepare(`SELECT name FROM sqlite_master WHERE type='table' AND name=?`).get(table);
      if (exists) {
        console.log(`✅ 表 ${table} 已创建`);
      } else {
        console.log(`❌ 表 ${table} 未找到`);
      }
    }
    
    // 测试插入示例数据
    console.log('\n🧪 测试插入示例数据...');
    
    // 插入角色
    const roleStmt = db.prepare(`
      INSERT OR IGNORE INTO sys_role (id, role_code, role_name) 
      VALUES (?, ?, ?)
    `);
    roleStmt.run(1, 'driller', '司钻');
    roleStmt.run(2, 'mud_engineer', '泥浆工程师');
    console.log('✅ 角色数据插入完成');
    
    // 插入用户
    const userStmt = db.prepare(`
      INSERT OR IGNORE INTO sys_user (id, username, password, real_name, dept_id, is_active)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
    userStmt.run(1, 'admin', 'hashed_password', '系统管理员', 1, 1);
    console.log('✅ 用户数据插入完成');
    
    // 插入用户角色关联
    const userRoleStmt = db.prepare(`
      INSERT OR IGNORE INTO sys_user_role (user_id, role_id)
      VALUES (?, ?)
    `);
    userRoleStmt.run(1, 1);
    console.log('✅ 用户角色关联插入完成');
    
    // 插入国际化字典
    const i18nStmt = db.prepare(`
      INSERT OR IGNORE INTO sys_i18n (msg_key, locale, content)
      VALUES (?, ?, ?)
    `);
    i18nStmt.run('well.status.drilling', 'zh-CN', '正钻');
    i18nStmt.run('well.status.drilling', 'en-US', 'Drilling');
    console.log('✅ 国际化字典插入完成');
    
    // 插入量纲单位
    const dimensionStmt = db.prepare(`
      INSERT OR IGNORE INTO sys_dimension (category, unit_code, is_base, factor_a, factor_b)
      VALUES (?, ?, ?, ?, ?)
    `);
    dimensionStmt.run('Pressure', 'MPa', 1, 1.0, 0.0);
    dimensionStmt.run('Pressure', 'psi', 0, 0.0689476, 0.0);
    dimensionStmt.run('Length', 'm', 1, 1.0, 0.0);
    dimensionStmt.run('Length', 'ft', 0, 3.28084, 0.0);
    console.log('✅ 量纲单位数据插入完成');
    
    // 插入业务字典
    const dictStmt = db.prepare(`
      INSERT OR IGNORE INTO sys_dict (dict_type, dict_value, parent_id, sort_order)
      VALUES (?, ?, ?, ?)
    `);
    dictStmt.run('bit_type', 'PDC', null, 1);
    dictStmt.run('bit_type', 'Tricone', null, 2);
    console.log('✅ 业务字典插入完成');
    
    console.log('\n🎉 数据库初始化测试完成！');
    
  } catch (error) {
    console.error('❌ 数据库测试失败:', error);
  }
}

testDatabase();