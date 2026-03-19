import { createClient, Client } from '@libsql/client';
import * as fs from 'fs';
import * as path from 'path';

// 数据库文件路径（故意放在可访问目录用于教学）
const DB_PATH = path.join(process.cwd(), 'data', 'app.db');
const DB_DIR = path.join(process.cwd(), 'data');

let client: Client | null = null;

// 初始化数据库连接
export function getDb(): Client {
  if (!client) {
    // 确保数据目录存在
    if (!fs.existsSync(DB_DIR)) {
      fs.mkdirSync(DB_DIR, { recursive: true });
    }
    
    client = createClient({
      url: `file:${DB_PATH}`,
    });
  }
  return client;
}

// 初始化数据库表结构
export async function initDatabase() {
  const db = getDb();
  
  // 用户表（故意使用明文存储密码用于教学）
  await db.execute(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      student_id TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      password TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      department TEXT NOT NULL,
      grade TEXT NOT NULL,
      role TEXT DEFAULT 'student',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // 任务表
  await db.execute(`
    CREATE TABLE IF NOT EXISTS tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      category TEXT NOT NULL,
      difficulty TEXT NOT NULL,
      hints TEXT,
      flag TEXT NOT NULL,
      order_index INTEGER DEFAULT 0
    )
  `);

  // 用户任务进度表
  await db.execute(`
    CREATE TABLE IF NOT EXISTS user_progress (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      task_id INTEGER NOT NULL,
      completed_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      attempts INTEGER DEFAULT 0,
      FOREIGN KEY (user_id) REFERENCES users(id),
      FOREIGN KEY (task_id) REFERENCES tasks(id),
      UNIQUE(user_id, task_id)
    )
  `);

  // 敏感信息表（故意暴露的数据）
  await db.execute(`
    CREATE TABLE IF NOT EXISTS sensitive_info (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      type TEXT NOT NULL,
      content TEXT NOT NULL,
      location TEXT NOT NULL,
      description TEXT NOT NULL
    )
  `);

  // 攻击日志表（用于教学复盘）
  await db.execute(`
    CREATE TABLE IF NOT EXISTS attack_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER,
      attack_type TEXT NOT NULL,
      target TEXT NOT NULL,
      payload TEXT,
      timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
      is_successful BOOLEAN DEFAULT FALSE,
      FOREIGN KEY (user_id) REFERENCES users(id)
    )
  `);

  // 系统配置表（故意包含敏感配置）
  await db.execute(`
    CREATE TABLE IF NOT EXISTS system_config (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      config_key TEXT UNIQUE NOT NULL,
      config_value TEXT NOT NULL,
      is_sensitive BOOLEAN DEFAULT FALSE
    )
  `);

  console.log('数据库初始化完成');
}

// 插入初始数据
export async function seedDatabase() {
  const db = getDb();
  
  // 检查是否已有数据
  const result = await db.execute('SELECT COUNT(*) as count FROM users');
  const count = (result.rows[0] as { count: number }).count;
  
  if (count > 0) {
    console.log('数据库已有数据，跳过初始化');
    return;
  }

  // 插入示例用户（包含故意设计的弱密码）
  await db.execute(`
    INSERT INTO users (student_id, name, password, email, phone, department, grade, role) VALUES
    ('2024001', '张三', '123456', 'zhangsan@example.edu.cn', '13800138001', '计算机学院', '2024', 'student'),
    ('2024002', '李四', 'password', 'lisi@example.edu.cn', '13800138002', '计算机学院', '2024', 'student'),
    ('2024003', '王五', 'admin123', 'wangwu@example.edu.cn', '13800138003', '软件学院', '2024', 'student'),
    ('admin001', '管理员', 'admin888', 'admin@example.edu.cn', '13800138000', '信息中心', 'staff', 'admin')
  `);

  // 插入任务数据
  await db.execute(`
    INSERT INTO tasks (title, description, category, difficulty, hints, flag, order_index) VALUES
    ('信息泄露初探', '网站似乎有些信息暴露在不恰当的地方，你能找到它们吗？', '信息泄露', 'easy', '["检查页面源代码", "看看URL参数", "注意隐藏的元素"]', 'FLAG{info_leak_001}', 1),
    ('SQL注入入门', '登录框似乎有些问题，尝试绕过认证', 'SQL注入', 'easy', '["尝试特殊字符", "思考SQL语句构造", "万能密码是什么"]', 'FLAG{sql_inject_001}', 2),
    ('XSS攻击体验', '留言板没有过滤输入，你能执行脚本吗？', 'XSS攻击', 'medium', '["尝试script标签", "事件处理器", "DOM操作"]', 'FLAG{xss_attack_001}', 3),
    ('逻辑漏洞挖掘', '修改响应包可能有意想不到的效果', '逻辑漏洞', 'medium', '["抓包分析", "修改返回数据", "客户端验证不可靠"]', 'FLAG{logic_bug_001}', 4),
    ('敏感文件发现', '有些文件不应该被访问，但你或许能找到', '目录遍历', 'hard', '["robots.txt", "备份文件", "配置文件"]', 'FLAG{file_expose_001}', 5)
  `);

  // 插入故意暴露的敏感信息
  await db.execute(`
    INSERT INTO sensitive_info (type, content, location, description) VALUES
    ('api_key', 'sk-live-51234567890abcdef', '/api/config', 'API密钥泄露'),
    ('password', 'admin:supersecret123', '/backup/credentials.txt', '管理员密码备份'),
    ('config', 'DB_PASSWORD=production_db_pass_2024', '/config/database.yml', '数据库配置泄露'),
    ('backup', 'user_data_backup_2024.sql', '/backup/', '数据库备份文件')
  `);

  // 插入系统配置（故意包含敏感信息）
  await db.execute(`
    INSERT INTO system_config (config_key, config_value, is_sensitive) VALUES
    ('site_name', '智慧校园服务平台', FALSE),
    ('maintenance_mode', 'false', FALSE),
    ('jwt_secret', 'my-super-secret-jwt-key-12345', TRUE),
    ('db_connection_string', 'mysql://admin:password123@localhost:3306/school_db', TRUE),
    ('admin_backdoor', '/admin-panel-secret', TRUE)
  `);

  console.log('初始数据插入完成');
}
