# SmartSlide Studio 项目架构规则

## 1. 整体架构设计

### 1.1 系统架构
- **应用类型**: Electron桌面应用程序
- **前端框架**: React 18+ with TypeScript
- **状态管理**: Zustand
- **UI组件库**: Tailwind CSS + shadcn/ui
- **构建工具**: Vite
- **数据库**: 
  - 桌面端: SQLite (通过 node-sqlite3 或 better-sqlite3)
  - Web端: IndexedDB (预留接口)

### 1.2 分层架构
```
┌─────────────────┐
│   Presentation  │ ← 用户界面层
├─────────────────┤
│    Business     │ ← 业务逻辑层
├─────────────────┤
│   Data Access   │ ← 数据访问层
├─────────────────┤
│    Database     │ ← 数据存储层
└─────────────────┘
```

## 2. 前端架构规则

### 2.1 组件架构
- 所有组件使用TypeScript编写，强制类型检查
- 采用函数式组件 + Hooks模式
- 组件命名采用PascalCase格式
- 组件目录结构按功能模块组织
- 使用原子设计理念组织组件层次

### 2.2 状态管理
- 全局状态统一管理，避免组件间直接传递复杂props
- 使用Zustand进行全局状态管理
- 局部状态优先使用React内置Hooks (useState, useEffect等)
- 状态更新遵循不可变性原则

### 2.3 路由管理
- 使用React Router DOM进行路由管理
- 路由配置集中管理
- 页面组件懒加载以优化性能
- 路由守卫确保访问权限控制

### 2.4 编辑器集成
- 富文本编辑器使用CodeMirror 6
- 代码组件使用CodeMirror实现语法高亮
- 支持暗色/亮色主题切换
- 实现插件化架构便于扩展

### 2.5 UI/UX设计规范
- 主色调：教育蓝 (#3498db)
- 辅助色：成功绿 (#2ecc71)、警告黄 (#f39c12)、错误红 (#e74c3c)
- 使用Tailwind CSS实现响应式设计适配不同屏幕尺寸
- 使用shadcn/ui组件库构建基础UI组件
- 所有交互元素提供清晰的视觉反馈
- 遵循Tailwind CSS的原子化设计原则
- 自定义主题配置在tailwind.config.ts中管理

## 3. 后端/数据层架构规则

### 3.1 数据库设计
- 实现抽象数据层，支持SQLite和IndexedDB
- 数据模型定义使用TypeScript接口
- 所有数据库操作封装为Repository模式
- 实现数据迁移机制支持版本升级

### 3.2 数据表结构
- templates表：存储模板基本信息
- placeholders表：存储模板占位符信息
- courses表：存储课件基本信息
- course_placeholder_values表：存储课件占位符值

### 3.3 数据访问层
- 实现统一的数据访问接口
- 提供CRUD操作的标准方法
- 实现数据缓存机制提升性能
- 数据验证在访问层完成

### 3.4 数据同步机制
- 预留云同步接口设计
- 实现本地数据备份功能
- 支持离线工作模式

## 4. 安全和性能规则

### 4.1 安全规则
- 所有用户输入必须进行验证和清理
- 防止XSS攻击，对HTML内容进行适当转义
- 防止SQL注入，使用参数化查询
- 文件操作限制路径，防止路径遍历攻击

### 4.2 性能规则
- 页面加载时间控制在2秒以内
- 模板保存响应时间控制在1秒以内
- 预览生成时间控制在3秒以内
- 实现虚拟滚动处理大量数据场景
- 图片资源懒加载优化首屏渲染

### 4.3 内存管理
- 及时清理事件监听器避免内存泄漏
- 合理使用useCallback和useMemo优化渲染
- 监控大对象生命周期，避免内存占用过高

## 5. 开发规范和项目管理规则

### 5.1 代码规范
- 使用ESLint和Prettier进行代码格式化
- 强制使用TypeScript，禁用any类型
- 函数长度不超过50行，组件大小合理控制
- 变量命名采用camelCase格式

### 5.2 测试规范
- 单元测试覆盖率不低于80%
- 组件测试使用React Testing Library
- 集成测试覆盖主要业务流程
- 性能测试定期执行

### 5.3 版本管理
- 使用Git进行版本控制
- 采用Git Flow工作流
- 提交信息遵循Conventional Commits规范
- 代码审查必需通过后方可合并

### 5.4 构建部署
- 使用GitHub Actions进行CI/CD
- 自动化测试通过后才允许构建
- 生成安装包支持自动更新
- 发布版本进行数字签名

## 6. 技术栈依赖

### 6.1 核心依赖
- Electron: 桌面应用框架
- React: UI框架
- TypeScript: 类型系统
- Vite: 构建工具
- Tailwind CSS: 原子化CSS框架
- shadcn/ui: UI组件库
- Zustand: 状态管理
- React Router DOM: 路由管理
- CodeMirror: 代码编辑器

### 6.2 开发依赖
- ESLint: 代码检查
- Prettier: 代码格式化
- Jest: 测试框架
- Vitest: 快速测试运行器
- React Testing Library: 组件测试

### 6.3 数据库相关
- sqlite3: SQLite数据库驱动
- better-sqlite3: 更好的SQLite绑定
- idb: IndexedDB工具库

## 7. 文件结构约定

### 7.1 源码目录结构
```
src/
├── main/           # Electron主进程代码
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

### 7.2 资源目录
- assets/: 静态资源文件
- icons/: 应用图标
- locales/: 国际化文件