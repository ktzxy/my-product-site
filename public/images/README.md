# 📸 图片替换指南

## 当前状态

✅ 网站现在使用 **Unsplash 临时图片**，可以直接运行查看效果！

## 🎯 如何替换为本地图片

### 方法一：下载并替换（推荐）

1. **下载图片**
   - 访问 [下载图片指南.md](../../下载图片指南.md) 查看详细下载步骤
   - 或直接访问 https://unsplash.com 搜索并下载

2. **重命名图片**
   - 将下载的图片重命名为：
     - `hero1.jpg` (1920x1080)
     - `hero2.jpg` (1920x1080)  
     - `hero3.jpg` (1920x1080)
     - `product.jpg` (800x800)
     - `wechat-qr.png` (400x400)

3. **放入文件夹**
   - 将图片复制到 `public/images/` 文件夹（当前目录）

4. **修改代码**
   - 打开 `pages/index.tsx`，修改第 8-12 行：
   ```tsx
   const carouselImages = [
     '/images/hero1.jpg',
     '/images/hero2.jpg',
     '/images/hero3.jpg',
   ];
   ```

   - 打开 `components/ProductSection.tsx`，修改第 58 行：
   ```tsx
   src="/images/product.jpg"
   ```

   - 打开 `components/ContactForm.tsx`，修改第 76-82 行：
   ```tsx
   <div className="relative w-64 h-64 mx-auto bg-gray-100 rounded-2xl overflow-hidden">
     <Image
       src="/images/wechat-qr.png"
       alt="微信二维码"
       fill
       className="object-contain p-4"
     />
   </div>
   ```

   - 打开 `pages/story.tsx`，修改第 22 行和第 59 行：
   ```tsx
   src="/images/hero1.jpg"  // 第 22 行
   src="/images/product.jpg"  // 第 59 行
   ```

5. **重启开发服务器**
   ```bash
   # 按 Ctrl+C 停止服务器
   npm run dev
   ```

---

## 📥 快速下载链接

### Unsplash（推荐）

**轮播图1 - 黄色花田**
https://unsplash.com/s/photos/yellow-flower-field

**轮播图2 - 茶与花**
https://unsplash.com/s/photos/tea-flowers

**轮播图3 - 日落花朵**
https://unsplash.com/s/photos/golden-sunset-flowers

**产品图 - 菊花茶**
https://unsplash.com/s/photos/chrysanthemum-tea

### Pexels（备选）

https://www.pexels.com/search/chrysanthemum/
https://www.pexels.com/search/yellow%20flowers/

---

## 🎨 图片要求

| 文件 | 尺寸 | 格式 | 主题 |
|------|------|------|------|
| hero1.jpg | 1920x1080 | JPG | 菊花田/日出日落 |
| hero2.jpg | 1920x1080 | JPG | 菊花特写/细节 |
| hero3.jpg | 1920x1080 | JPG | 茶具生活场景 |
| product.jpg | 800x800 | JPG | 产品特写/俯拍 |
| wechat-qr.png | 400x400 | PNG | 您的微信二维码 |

---

## ✅ 检查清单

替换完成后，确认：

- [ ] 5张图片都已放入 `public/images/` 文件夹
- [ ] 图片文件名正确（hero1.jpg, hero2.jpg 等）
- [ ] 代码中的图片路径已修改为本地路径
- [ ] 已重启开发服务器
- [ ] 网站可以正常显示图片

---

## 💡 提示

- Unsplash 和 Pexels 的图片都是**免费商用**的
- 下载后建议用 TinyPNG 压缩图片
- 金黄色调的图片效果最佳
- 微信二维码可在微信 APP 中保存
