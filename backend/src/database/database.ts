import Database from 'better-sqlite3';
import * as path from 'path';
import * as fs from 'fs';

/**
 * 数据库管理类
 * 为微型服务器优化的SQLite配置
 */
export class DatabaseManager {
  private static instance: DatabaseManager;
  private db: any;

  private constructor() {
    // 确保数据目录存在
    const dataDir = path.join(__dirname, '../../data');
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }

    const dbPath = path.join(dataDir, 'qdrill-ops.db');
    
    this.db = new Database(dbPath);

    // 优化设置
    this.db.pragma('journal_mode = WAL');
    this.db.pragma('synchronous = NORMAL');
    this.db.pragma('cache_size = 10000'); // 40MB cache
    this.db.pragma('temp_store = MEMORY');

    this.initializeTables();
  }

  public static getInstance(): DatabaseManager {
    if (!DatabaseManager.instance) {
      DatabaseManager.instance = new DatabaseManager();
    }
    return DatabaseManager.instance;
  }

  private initializeTables(): void {
    // 身份与访问控制域
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS sys_user (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT NOT NULL UNIQUE,
        password TEXT NOT NULL,
        real_name TEXT,
        dept_id INTEGER,
        is_active INTEGER DEFAULT 1,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    this.db.exec(`
      CREATE TABLE IF NOT EXISTS sys_role (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        role_code TEXT NOT NULL UNIQUE,
        role_name TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    this.db.exec(`
      CREATE TABLE IF NOT EXISTS sys_user_role (
        user_id INTEGER,
        role_id INTEGER,
        PRIMARY KEY (user_id, role_id),
        FOREIGN KEY (user_id) REFERENCES sys_user(id),
        FOREIGN KEY (role_id) REFERENCES sys_role(id)
      )
    `);

    // 全球化钻井标准域
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS sys_i18n (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        msg_key TEXT NOT NULL,
        locale TEXT NOT NULL,
        content TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    this.db.exec(`
      CREATE TABLE IF NOT EXISTS sys_dimension (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        category TEXT NOT NULL,
        unit_code TEXT NOT NULL UNIQUE,
        is_base INTEGER DEFAULT 0,
        factor_a REAL NOT NULL,
        factor_b REAL DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // 业务配置与监控域
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS sys_dict (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        dict_type TEXT NOT NULL,
        dict_value TEXT NOT NULL,
        parent_id INTEGER,
        is_active INTEGER DEFAULT 1,
        sort_order INTEGER DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    this.db.exec(`
      CREATE TABLE IF NOT EXISTS sys_log_audit (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        operator_id INTEGER,
        action_type TEXT NOT NULL,
        target_data TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // 核心业务数据
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS wells (
        well_id TEXT PRIMARY KEY,
        well_name TEXT NOT NULL,
        latitude REAL,
        longitude REAL,
        target_depth REAL,
        current_depth REAL,
        formation TEXT,
        operator TEXT,
        start_date DATETIME,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    this.db.exec(`
      CREATE TABLE IF NOT EXISTS drilling_data (
        id TEXT PRIMARY KEY,
        well_id TEXT NOT NULL,
        timestamp DATETIME NOT NULL,
        weight_on_bit REAL,
        torque REAL,
        rotary_speed REAL,
        pump_pressure REAL,
        flow_rate REAL,
        depth REAL,
        rate_of_penetration REAL,
        mud_density REAL,
        mud_viscosity REAL,
        hook_load REAL,
        standpipe_pressure REAL,
        status TEXT,
        alerts TEXT,
        recommendations TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // 创建索引优化查询性能
    this.db.exec(`
      CREATE INDEX IF NOT EXISTS idx_drilling_well_time 
      ON drilling_data(well_id, timestamp)
    `);
    
    this.db.exec(`
      CREATE INDEX IF NOT EXISTS idx_i18n_locale_key 
      ON sys_i18n(locale, msg_key)
    `);
    
    this.db.exec(`
      CREATE INDEX IF NOT EXISTS idx_audit_operator_time 
      ON sys_log_audit(operator_id, created_at)
    `);
  }

  public getDatabase(): any {
    return this.db;
  }

  public close(): void {
    this.db.close();
  }
}