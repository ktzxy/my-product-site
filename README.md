# 🌼 金丝黄菊产品官网

一个优雅、大气的 Next.js 产品官网，灵感来自 Apple 官网设计风格，专为金丝黄菊产品打造。

![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8)
![MySQL](https://img.shields.io/badge/MySQL-8.0-4479a1)

## ✨ 特性

- 🎨 **优雅设计** - 金色主题配色，高端大气
- 📱 **响应式布局** - 完美适配桌面端和移动端
- 🖼️ **轮播图展示** - 流畅的图片轮播效果
- 📝 **表单系统** - MySQL 数据存储 + 邮件通知
- 🚀 **高性能** - Next.js 14 优化，快速加载
- 💎 **类型安全** - TypeScript 全面支持

## 🖥️ 技术栈

- **框架**: Next.js 14 (Pages Router)
- **语言**: TypeScript
- **样式**: Tailwind CSS
- **数据库**: MySQL 8.0+
- **邮件**: Nodemailer
- **包管理**: npm

## 📦 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 配置环境

复制 `.env.example` 为 `.env.local` 并填写配置：

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=product_website

SMTP_HOST=smtp.qq.com
SMTP_USER=your_email@qq.com
SMTP_PASS=your_smtp_password
NOTIFY_EMAIL=your_notify_email@example.com
```

### 3. 初始化数据库

```bash
mysql -u root -p < database/init.sql
```

### 4. 添加图片

在 `public/images/` 文件夹中添加：
- hero1.jpg, hero2.jpg, hero3.jpg (轮播图)
- product.jpg (产品图)
- wechat-qr.png (微信二维码)

### 5. 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:3000

## 🚀 生产部署

### 构建

```bash
npm run build
```

### 启动

```bash
npm start
```

### 使用 PM2

```bash
npm install -g pm2
pm2 start ecosystem.config.js
pm2 save
```

详细部署指南请查看 [部署指南.md](./部署指南.md)

## 📂 项目结构

```
my-product-site/
├── components/          # React 组件
│   ├── Carousel.tsx    # 轮播图
│   ├── ProductSection.tsx  # 产品介绍
│   └── ContactForm.tsx # 联系表单
├── pages/              # 页面
│   ├── index.tsx       # 首页
│   ├── story.tsx       # 故事页
│   └── api/            # API 路由
│       └── contact.ts  # 表单接口
├── lib/                # 工具库
│   ├── db.ts          # 数据库连接
│   └── mailer.ts      # 邮件发送
├── styles/             # 样式文件
│   └── globals.css    # 全局样式
├── public/             # 静态资源
│   └── images/        # 图片文件
└── database/           # 数据库脚本
    └── init.sql       # 初始化脚本
```

## 🎨 配色方案

- **主金色**: `#DAA520` - 高贵、温暖
- **浅金色**: `#F4D03F` - 明亮、活力
- **深金色**: `#8B6914` - 沉稳、可靠
- **米白色**: `#FFFBF0` - 温暖柔和

## 📝 自定义配置

### 修改网站内容

1. **轮播图文案**: 编辑 `components/Carousel.tsx`
2. **产品介绍**: 编辑 `components/ProductSection.tsx`
3. **品牌故事**: 编辑 `pages/story.tsx`
4. **联系方式**: 编辑 `components/ContactForm.tsx`

### 修改颜色主题

在 `styles/globals.css` 中修改 CSS 变量：

```css
:root {
  --primary-gold: #DAA520;
  --light-gold: #F4D03F;
  --dark-gold: #8B6914;
}
```

## 📚 文档

- [部署指南](./部署指南.md) - 详细的部署步骤和配置
- [优化建议](./优化建议.md) - 性能和视觉优化方案

## 🔧 开发命令

```bash
npm run dev      # 启动开发服务器
npm run build    # 构建生产版本
npm start        # 启动生产服务器
npm run lint     # 代码检查（如果配置了）
```

## 📊 性能指标

- ⚡ Lighthouse 性能分数 > 90
- 🎯 首屏加载时间 < 2s
- 📱 移动端完美适配
- ♿ 可访问性优化

## 🛡️ 安全特性

- ✅ 参数化 SQL 查询（防注入）
- 🔒 环境变量隔离
- 🚫 CORS 保护
- 📧 邮件验证

## 🤝 贡献

欢迎提出问题和建议！

## 📄 许可

MIT License

## 🎯 优化建议

查看 [优化建议.md](./优化建议.md) 了解：
- 视觉设计优化
- 性能提升方案
- SEO 优化技巧
- 功能扩展建议

---

**开发者**: 为金丝黄菊精心打造 🌼

**联系方式**: contact@goldenchrysanthemum.com
