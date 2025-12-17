import mysql from 'mysql2/promise';

// 创建数据库连接池
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '3306'),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'product_website',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// 初始化数据库表
export async function initDatabase() {
  const connection = await pool.getConnection();
  try {
    // 创建联系表单表
    await connection.query(`
      CREATE TABLE IF NOT EXISTS contact_forms (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        phone VARCHAR(20) NOT NULL,
        email VARCHAR(100),
        region VARCHAR(100),
        message TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        INDEX idx_created_at (created_at)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);
    console.log('数据库表初始化成功');
  } catch (error) {
    console.error('数据库初始化失败:', error);
    throw error;
  } finally {
    connection.release();
  }
}

// 保存联系表单数据
export async function saveContactForm(data: {
  name: string;
  phone: string;
  email?: string;
  region?: string;
  message?: string;
}) {
  try {
    const [result] = await pool.query(
      'INSERT INTO contact_forms (name, phone, email, region, message) VALUES (?, ?, ?, ?, ?)',
      [data.name, data.phone, data.email || null, data.region || null, data.message || null]
    );
    return result;
  } catch (error) {
    console.error('保存表单数据失败:', error);
    throw error;
  }
}

export default pool;
