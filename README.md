# 信工102吐槽大会 - The Roast Session

一个用于大学课堂活动的互动式事件仪表板应用。专为信工102班级设计。

## 功能特性

- 📱 **移动端输入页面** (`/`): 学生可以匿名提交吐槽（最多100字）
- 🖥️ **桌面端显示页面** (`/screen`): 包含三个互动模式
  - **流动弹幕墙**: 显示所有提交的吐槽，以彩色卡片形式流动展示
  - **幸运转盘**: 随机选择一个吐槽，带有烟花庆祝效果
  - **词云统计**: 基于提交内容生成词云可视化

## 技术栈

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion (动画效果)
- canvas-confetti (烟花效果)
- Lucide React (图标)

## 安装步骤

1. 安装依赖：
```bash
npm install
```

2. 启动开发服务器：
```bash
npm run dev
```

3. 打开浏览器访问：
- 移动端输入页面: http://localhost:3000
- 桌面端显示页面: http://localhost:3000/screen

## 项目结构

```
├── app/
│   ├── page.tsx          # 移动端输入页面
│   ├── screen/
│   │   └── page.tsx      # 桌面端显示页面
│   ├── layout.tsx        # 根布局
│   ├── providers.tsx     # Context Provider
│   └── globals.css       # 全局样式
├── components/
│   ├── FlowingWall.tsx   # 流动弹幕墙组件
│   ├── LuckyWheel.tsx    # 幸运转盘组件
│   ├── WinnerModal.tsx   # 中奖弹窗组件
│   ├── WordCloud.tsx     # 词云组件
│   └── ControlDock.tsx   # 控制面板组件
└── context/
    └── DataContext.tsx   # 全局状态管理
```

## 数据存储

应用使用 localStorage 来持久化存储提交的吐槽数据，刷新页面后数据不会丢失。

## 注意事项

- 转盘功能需要音频文件：`/public/spin.mp3` 和 `/public/win.mp3`
- 所有卡片使用固定尺寸（w-64 h-32），文本过长会自动截断并显示省略号
- 烟花效果在转盘停止时从屏幕左右两侧向中心发射
- 转盘支持双获胜者模式（左右各选一个）
- 词云使用改进的中文分词，支持常见词组识别

## 部署说明

### 本地开发
```bash
npm install
npm run dev
```

### 局域网访问
- 服务器默认监听 `0.0.0.0`，允许局域网访问
- 手机和电脑需在同一 WiFi
- 访问时使用电脑的 IP 地址（如：`http://192.168.1.100:3000`）

### 部署到生产环境
```bash
npm run build
npm start
```


