# SmartSlide Studio

SmartSlide Studio是一个面向教师的桌面应用程序，旨在帮助教师轻松创建交互式教学课件。

## 技术栈

- **框架**: Electron + TypeScript + React
- **构建工具**: Vite
- **样式方案**: Tailwind CSS + shadcn/ui
- **状态管理**: Zustand
- **路由**: React Router DOM
- **编辑器**: CodeMirror
- **数据库**: SQLite (桌面端) / IndexedDB (Web端预留)

## 项目结构

```
src/
├── main/           # Electron主进程代码
│   └── database/   # 数据库实现
├── renderer/       # React渲染进程代码
│   ├── components/ # 可复用UI组件
│   │   └── ui/    # shadcn/ui组件
│   ├── pages/      # 页面组件
│   ├── hooks/      # 自定义Hook
│   ├── store/      # Zustand状态管理
│   ├── services/   # 业务服务
│   ├── utils/      # 工具函数
│   └── types/      # 类型定义
├── shared/         # 主进程与渲染进程共享代码
└── preload/        # 预加载脚本
```

## 开发指南

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

### Electron开发模式

```bash
npm run electron:dev
```

### 构建

```bash
npm run build
```

### 构建Electron应用

```bash
npm run electron:build
```

### 代码检查

```bash
npm run lint
```

### 代码格式化

```bash
npm run format
```

## 功能特性

- 📝 模板管理：创建、编辑、删除课件模板
- 📚 课件管理：基于模板创建课件
- 🎨 富文本编辑器：支持多种组件类型
- 💻 代码编辑器：支持语法高亮和代码格式化
- 🔄 占位符系统：支持富文本、文本列表、代码组件
- 👁️ 实时预览：预览课件效果
- 💾 本地存储：SQLite数据库存储

## 开发规范

- 使用TypeScript进行类型检查
- 遵循ESLint和Prettier代码规范
- 使用Zustand进行状态管理
- 使用React Router DOM进行路由管理
- 使用Tailwind CSS进行样式开发

## 许可证

MIT
