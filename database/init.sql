-- 创建数据库
CREATE DATABASE IF NOT EXISTS product_website 
CHARACTER SET utf8mb4 
COLLATE utf8mb4_unicode_ci;

USE product_website;

-- 创建联系表单表
CREATE TABLE IF NOT EXISTS contact_forms (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL COMMENT '姓名',
  phone VARCHAR(20) NOT NULL COMMENT '电话',
  email VARCHAR(100) COMMENT '邮箱',
  region VARCHAR(100) COMMENT '地区',
  message TEXT COMMENT '留言内容',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='联系表单';

-- 查询所有表单数据
-- SELECT * FROM contact_forms ORDER BY created_at DESC;
