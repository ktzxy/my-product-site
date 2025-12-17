# Docker 部署指南 - 金丝黄菊官网

## 📋 环境要求

- Docker 20.10+
- Docker Compose 2.0+
- Linux 系统（Ubuntu 20.04+ / CentOS 7+ / Debian 10+）

---

## 🚀 快速部署

### 1. 准备工作

```bash
# 克隆项目到服务器
cd /opt
git clone your-repository-url golden-chrysanthemum
cd golden-chrysanthemum/my-product-site

# 或者通过 FTP/SFTP 上传项目文件
```

### 2. 配置环境变量

创建 `.env.production` 文件：

```bash
cat > .env.production << 'EOF'
# MySQL 数据库配置
DB_HOST=mysql
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_strong_password_here
DB_NAME=product_website

# 邮件配置
SMTP_HOST=smtp.qq.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=your_email@qq.com
SMTP_PASS=your_smtp_authorization_code
NOTIFY_EMAIL=notify@example.com

# 网站配置
NEXT_PUBLIC_SITE_URL=https://your-domain.com
NODE_ENV=production
EOF
```

**重要**：修改以上配置中的敏感信息！

### 3. 创建 Dockerfile

在项目根目录创建 `Dockerfile`：

```dockerfile
# 多阶段构建 - 构建阶段
FROM node:18-alpine AS builder

WORKDIR /app

# 复制 package 文件
COPY package*.json ./

# 安装依赖
RUN npm ci --only=production

# 复制源代码
COPY . .

# 构建应用
RUN npm run build

# 生产阶段
FROM node:18-alpine AS runner

WORKDIR /app

# 设置环境变量
ENV NODE_ENV production

# 创建非 root 用户
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# 复制必要文件
COPY --from=builder /app/next.config.mjs ./
COPY --from=builder /app/public ./public
COPY --from=builder /app/package.json ./package.json

# 复制构建产物
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

# 切换用户
USER nextjs

# 暴露端口
EXPOSE 3000

# 设置启动命令
CMD ["node", "server.js"]
```

### 4. 创建 docker-compose.yml

```yaml
version: '3.8'

services:
  # Web 应用
  web:
    build:
      context: .
      dockerfile: Dockerfile
    container_name: golden-chrysanthemum-web
    restart: unless-stopped
    ports:
      - "3000:3000"
    env_file:
      - .env.production
    depends_on:
      mysql:
        condition: service_healthy
    networks:
      - app-network
    healthcheck:
      test: ["CMD", "wget", "--quiet", "--tries=1", "--spider", "http://localhost:3000"]
      interval: 30s
      timeout: 10s
      retries: 3

  # MySQL 数据库
  mysql:
    image: mysql:8.0
    container_name: golden-chrysanthemum-mysql
    restart: unless-stopped
    environment:
      MYSQL_ROOT_PASSWORD: ${DB_PASSWORD}
      MYSQL_DATABASE: ${DB_NAME}
      MYSQL_CHARACTER_SET_SERVER: utf8mb4
      MYSQL_COLLATION_SERVER: utf8mb4_unicode_ci
    volumes:
      - mysql-data:/var/lib/mysql
      - ./database/init.sql:/docker-entrypoint-initdb.d/init.sql:ro
    ports:
      - "3306:3306"
    networks:
      - app-network
    healthcheck:
      test: ["CMD", "mysqladmin", "ping", "-h", "localhost", "-u", "root", "-p${DB_PASSWORD}"]
      interval: 10s
      timeout: 5s
      retries: 5

  # Nginx 反向代理（可选）
  nginx:
    image: nginx:alpine
    container_name: golden-chrysanthemum-nginx
    restart: unless-stopped
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf:ro
      - ./ssl:/etc/nginx/ssl:ro
      - nginx-cache:/var/cache/nginx
    depends_on:
      - web
    networks:
      - app-network

volumes:
  mysql-data:
    driver: local
  nginx-cache:
    driver: local

networks:
  app-network:
    driver: bridge
```

### 5. 修改 next.config.mjs（启用 standalone）

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'standalone', // 启用 standalone 模式
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
```

### 6. 创建 Nginx 配置（可选）

创建 `nginx.conf`：

```nginx
events {
    worker_connections 1024;
}

http {
    upstream nextjs {
        server web:3000;
    }

    # 缓存配置
    proxy_cache_path /var/cache/nginx levels=1:2 keys_zone=STATIC:10m inactive=7d use_temp_path=off;

    server {
        listen 80;
        server_name your-domain.com;

        # 重定向到 HTTPS（如果有 SSL）
        # return 301 https://$server_name$request_uri;

        location / {
            proxy_pass http://nextjs;
            proxy_http_version 1.1;
            proxy_set_header Upgrade $http_upgrade;
            proxy_set_header Connection 'upgrade';
            proxy_set_header Host $host;
            proxy_cache_bypass $http_upgrade;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
        }

        # 静态资源缓存
        location /_next/static {
            proxy_cache STATIC;
            proxy_pass http://nextjs;
            add_header Cache-Control "public, max-age=31536000, immutable";
        }

        location /images {
            proxy_cache STATIC;
            proxy_pass http://nextjs;
            add_header Cache-Control "public, max-age=86400";
        }
    }

    # HTTPS 配置（如果有 SSL 证书）
    # server {
    #     listen 443 ssl http2;
    #     server_name your-domain.com;
    #
    #     ssl_certificate /etc/nginx/ssl/cert.pem;
    #     ssl_certificate_key /etc/nginx/ssl/key.pem;
    #     ssl_protocols TLSv1.2 TLSv1.3;
    #     ssl_ciphers HIGH:!aNULL:!MD5;
    #
    #     location / {
    #         proxy_pass http://nextjs;
    #         # ... 其他配置同上
    #     }
    # }
}
```

---

## 🔧 部署步骤

### 一键部署

```bash
# 1. 构建并启动所有服务
docker-compose up -d --build

# 2. 查看日志
docker-compose logs -f

# 3. 检查服务状态
docker-compose ps
```

### 分步部署

```bash
# 1. 构建镜像
docker-compose build

# 2. 启动 MySQL
docker-compose up -d mysql

# 3. 等待 MySQL 启动完成（约 30 秒）
docker-compose logs -f mysql

# 4. 启动 Web 应用
docker-compose up -d web

# 5. （可选）启动 Nginx
docker-compose up -d nginx
```

---

## 📊 验证部署

### 1. 检查容器状态

```bash
# 查看所有容器
docker-compose ps

# 应该看到所有服务都是 Up 状态
```

### 2. 测试网站访问

```bash
# 本地测试
curl http://localhost:3000

# 或在浏览器访问
http://your-server-ip:3000
```

### 3. 测试数据库连接

```bash
# 进入 MySQL 容器
docker-compose exec mysql mysql -uroot -p

# 输入密码后查看数据库
SHOW DATABASES;
USE product_website;
SHOW TABLES;
```

### 4. 测试表单提交

访问网站，填写表单提交，检查：
- 数据是否存入数据库
- 是否收到邮件通知

---

## 🔄 常用操作

### 查看日志

```bash
# 查看所有服务日志
docker-compose logs -f

# 查看特定服务日志
docker-compose logs -f web
docker-compose logs -f mysql

# 查看最近 100 行日志
docker-compose logs --tail=100 web
```

### 重启服务

```bash
# 重启所有服务
docker-compose restart

# 重启特定服务
docker-compose restart web
docker-compose restart mysql
```

### 停止和删除

```bash
# 停止所有服务
docker-compose stop

# 停止并删除容器（保留数据卷）
docker-compose down

# 停止并删除所有内容（包括数据卷）
docker-compose down -v
```

### 更新部署

```bash
# 1. 拉取最新代码
git pull

# 2. 重新构建并启动
docker-compose up -d --build

# 3. 查看日志确认
docker-compose logs -f web
```

---

## 🗄️ 数据备份

### 数据库备份

```bash
# 创建备份目录
mkdir -p backups

# 备份数据库
docker-compose exec mysql mysqldump -uroot -p${DB_PASSWORD} product_website > backups/backup_$(date +%Y%m%d_%H%M%S).sql

# 自动化备份脚本
cat > backup.sh << 'EOF'
#!/bin/bash
BACKUP_DIR="/opt/golden-chrysanthemum/backups"
DATE=$(date +%Y%m%d_%H%M%S)
docker-compose exec -T mysql mysqldump -uroot -p${DB_PASSWORD} product_website > ${BACKUP_DIR}/backup_${DATE}.sql
# 保留最近 7 天的备份
find ${BACKUP_DIR} -name "backup_*.sql" -mtime +7 -delete
EOF

chmod +x backup.sh

# 添加到 crontab（每天凌晨 2 点备份）
crontab -e
# 添加：0 2 * * * /opt/golden-chrysanthemum/my-product-site/backup.sh
```

### 恢复数据库

```bash
# 恢复备份
docker-compose exec -T mysql mysql -uroot -p${DB_PASSWORD} product_website < backups/backup_20241217_020000.sql
```

---

## 🔒 安全加固

### 1. 使用环境变量文件权限

```bash
# 设置 .env 文件权限
chmod 600 .env.production
```

### 2. 配置防火墙

```bash
# 只开放必要端口
ufw allow 80/tcp
ufw allow 443/tcp
ufw deny 3306/tcp  # 不对外暴露 MySQL
ufw enable
```

### 3. 定期更新

```bash
# 更新 Docker 镜像
docker-compose pull
docker-compose up -d
```

---

## 🐛 故障排查

### 容器无法启动

```bash
# 查看详细日志
docker-compose logs web

# 检查配置
docker-compose config

# 重新构建
docker-compose up -d --build --force-recreate
```

### 数据库连接失败

```bash
# 检查 MySQL 是否启动
docker-compose ps mysql

# 查看 MySQL 日志
docker-compose logs mysql

# 进入容器检查
docker-compose exec web sh
# 在容器内测试连接
ping mysql
```

### 网站访问缓慢

```bash
# 检查资源使用
docker stats

# 增加容器资源限制（在 docker-compose.yml 中）
services:
  web:
    deploy:
      resources:
        limits:
          cpus: '2'
          memory: 2G
```

---

## 📈 性能优化

### 1. 启用 Gzip 压缩（Nginx）

在 `nginx.conf` 中添加：

```nginx
http {
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css text/xml text/javascript application/x-javascript application/xml+rss application/json;
}
```

### 2. 配置 Redis 缓存（可选）

添加 Redis 服务到 `docker-compose.yml`：

```yaml
services:
  redis:
    image: redis:7-alpine
    container_name: golden-chrysanthemum-redis
    restart: unless-stopped
    ports:
      - "6379:6379"
    networks:
      - app-network
```

---

## 🎯 生产环境建议

1. **使用域名和 HTTPS**
   - 配置域名解析
   - 使用 Let's Encrypt 免费 SSL 证书
   - 强制 HTTPS 访问

2. **监控和日志**
   - 使用 Portainer 管理 Docker
   - 配置日志轮转
   - 设置告警通知

3. **自动化**
   - 配置 CI/CD 自动部署
   - 定时数据库备份
   - 健康检查和自动重启

4. **扩展性**
   - 使用 Docker Swarm 或 Kubernetes
   - 负载均衡
   - 数据库主从复制

---

## 📝 常见问题

**Q: 如何查看容器 IP？**
```bash
docker inspect -f '{{range .NetworkSettings.Networks}}{{.IPAddress}}{{end}}' golden-chrysanthemum-web
```

**Q: 如何进入容器内部？**
```bash
docker-compose exec web sh
```

**Q: 如何清理无用镜像？**
```bash
docker system prune -a
```

**Q: 如何修改端口映射？**
修改 `docker-compose.yml` 中的 ports 配置后重新启动：
```bash
docker-compose up -d
```

---

## 🎉 完成！

您的金丝黄菊官网现在已经通过 Docker 成功部署到 Linux 服务器！

访问：`http://your-server-ip:3000` 查看效果。

如需帮助，请查看日志或联系技术支持。
