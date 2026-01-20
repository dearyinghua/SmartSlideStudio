# SmartSlide Studio 开发计划 (简化版)

## 技术栈
- **Electron** + **React** + **TypeScript**
- **Quill.js** (富文本编辑器)
- **Prism.js** (代码语法高亮 - 轻量级)
- **clipboard.js** (复制功能)
- **JSZip** (项目文件打包)

## 实施步骤

### 1. 项目初始化
- 创建Electron + React + TypeScript项目结构
- 配置构建工具
- 设置开发环境

### 2. 基础架构
- 实现Electron主进程和渲染进程通信
- 创建主窗口和基础布局
- 实现状态管理系统

### 3. 编辑器界面
- 实现三栏布局(组件选择/预览/属性)
- 实现顶部工具栏
- 实现模板加载和占位符解析

### 4. 组件系统
- **文本组件**: 集成Quill.js富文本编辑器
- **文本列表组件**: 动态富文本框列表
- **代码组件**: Prism.js显示 + 复制按钮 + 主题切换
- **算法动画组件**: 实现参数配置和动画预览

### 5. 算法动画实现
- 排序算法(冒泡、快速、归并、堆)
- 数据结构(二叉树、链表、栈、队列、图)
- 路径查找(BFS、DFS、Dijkstra、A*)
- 使用Canvas + requestAnimationFrame实现动画

### 6. 数据存储
- 模板文件管理(templates/目录)
- 组件配置JSON存储
- 项目文件(.slideproj = zip包)

### 7. 预览和生成
- 实时预览(iframe + postMessage)
- 生成独立HTML文件
- 内联CSS/JS资源

### 8. 打包和发布
- 配置electron-builder
- 生成Windows安装包

## 代码组件特性
- 使用Prism.js实现语法高亮
- 支持行号显示
- 支持暗色/亮色主题
- 右上角复制按钮
- 支持C++和Python