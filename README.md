# Birthday Gift Website

这是一个三页生日祝福网页，适合直接部署到 GitHub Pages 或本地静态站点。

## 页面结构

- `index.html` — 首页，带星空背景、生日问候和音乐控制
- `gallery.html` — 清风留影，展示照片和回忆
- `blessing.html` — 特别祝福页，展示祝福信和最终寄语
- `qr.html` — 二维码分享页，扫码或复制链接打开生日祝福

## 资源文件

- 图片：`images/`
  - `cake.png` — 生日蛋糕图
  - `letter.png` — 祝福信图
  - `photo1.jpeg`、`photo2.jpeg`、`photo3.jpeg`、`photo4.jpeg` — 个人照片
- 音乐：`audio/birthday_music.mp3`
- 样式：`styles.css`
- 脚本：`script.js`

## 自定义内容

### 替换文字
- 首页标题文字在 `index.html` 中的 `.home-content h1` 部分
- 副标题、祝福文案和按钮文字也可直接在 `index.html` 中修改

### 替换图片
- 把照片文件替换为目标图片，并保持文件名不变
- 如果替换蛋糕或祝福信图片，也请保持文件名一致

### 自定义背景音乐
- 替换 `audio/birthday_music.mp3`
- 可使用相同格式的 `.mp3` 音乐文件

## 音乐播放说明

页面中已加入自动播放和本地存储逻辑：
- `autoplay` + `loop` 让音乐尝试自动播放和循环播放
- `script.js` 会在页面加载和用户第一次交互时再次尝试播放
- `localStorage` 记录音乐当前时间，让跨页面切换时继续播放
- 页面右下角按钮可手动暂停/继续音乐
- 切换页面后会再次尝试自动播放音乐

注意：
大多数浏览器会限制有声音的自动播放。若自动播放被阻止，用户点击页面或音乐按钮后即可继续播放。

## 部署到 GitHub Pages

1. 将整个文件夹上传到 GitHub 仓库
2. 在仓库设置中启用 GitHub Pages
3. 选择 `main` 或 `master` 分支，并设置发布目录为 `/` 或根目录

## 兼容说明

- 适用于现代浏览器：Chrome、Edge、Safari、Firefox
- 手机浏览器也可访问，但自动播放行为可能受系统策略限制
- 如果出现音乐无法自动播放，请提示用户点击“♫ 播放音乐”按钮
- 网站会尊重系统的“减少动态效果”设置
