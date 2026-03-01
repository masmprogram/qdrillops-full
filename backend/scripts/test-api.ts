import { DatabaseManager } from '../src/database/database';
import { createToken } from '../src/utils/jwt';
import { hashPassword } from '../src/utils/password';

// 初始化数据库
const db = DatabaseManager.getInstance().getDatabase();

console.log('🚀 开始API功能测试...');

// 1. 测试用户注册和登录
console.log('\n1. 测试用户注册和登录...');
try {
  // 清理测试数据
  db.exec('DELETE FROM sys_user WHERE username = "test_driller"');
  
  // 创建测试用户
  const hashedPassword = hashPassword('test123');
  const stmt = db.prepare(`
    INSERT INTO sys_user (username, password, real_name, dept_id, is_active)
    VALUES (?, ?, ?, ?, ?)
  `);
  stmt.run('test_driller', hashedPassword, '测试司钻', 1, 1);
  
  console.log('✅ 用户创建成功');
  
  // 测试登录
  const user = db.prepare('SELECT * FROM sys_user WHERE username = ?').get('test_driller') as any;
  if (user) {
    const token = createToken({
      id: user.id,
      username: user.username,
      deptId: user.dept_id,
      roleCode: 'driller'
    });
    console.log('✅ JWT Token生成成功');
    console.log('Token:', token.substring(0, 50) + '...');
  }
} catch (error) {
  console.error('❌ 用户测试失败:', error);
}

// 2. 测试国际化字典
console.log('\n2. 测试国际化字典...');
try {
  // 插入测试数据
  const i18nStmt = db.prepare(`
    INSERT OR REPLACE INTO sys_i18n (msg_key, locale, content)
    VALUES (?, ?, ?)
  `);
  i18nStmt.run('well.status.drilling', 'zh-CN', '正钻');
  i18nStmt.run('well.status.drilling', 'en-US', 'Drilling');
  
  const dict = db.prepare('SELECT * FROM sys_i18n WHERE locale = ?').all('zh-CN');
  console.log('✅ 国际化字典测试完成，条目数:', dict.length);
} catch (error) {
  console.error('❌ 国际化测试失败:', error);
}

// 3. 测试量纲单位
console.log('\n3. 测试量纲单位...');
try {
  const dimStmt = db.prepare(`
    INSERT OR REPLACE INTO sys_dimension (category, unit_code, is_base, factor_a, factor_b)
    VALUES (?, ?, ?, ?, ?)
  `);
  dimStmt.run('Pressure', 'MPa', 1, 1, 0);
  dimStmt.run('Pressure', 'psi', 0, 145.038, 0);
  
  const dimensions = db.prepare('SELECT * FROM sys_dimension WHERE category = ?').all('Pressure');
  console.log('✅ 量纲单位测试完成，条目数:', dimensions.length);
} catch (error) {
  console.error('❌ 量纲测试失败:', error);
}

// 4. 测试业务字典
console.log('\n4. 测试业务字典...');
try {
  const dictStmt = db.prepare(`
    INSERT OR REPLACE INTO sys_dict (dict_type, dict_value, parent_id)
    VALUES (?, ?, ?)
  `);
  dictStmt.run('bit_type', 'PDC', null);
  dictStmt.run('bit_type', 'Tricone', null);
  
  const dicts = db.prepare('SELECT * FROM sys_dict WHERE dict_type = ?').all('bit_type');
  console.log('✅ 业务字典测试完成，条目数:', dicts.length);
} catch (error) {
  console.error('❌ 业务字典测试失败:', error);
}

console.log('\n🎉 API功能测试完成！');