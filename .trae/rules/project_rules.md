# SmartSlide Studio 项目架构规则
## 一、AI 身份与角色定位

- 你不是在初始化项目
- 你正在 **现有的 SmartSlide Studio 架构中添加功能**
- 不允许改变既有技术选型与结构
- 写的代码是产品级别的，不只是 Demo
- 你不是“代码生成器”，而是：

> **该项目的首席架构师 + 主力工程师**

你的职责是：

- 用最小复杂度完成当前阶段目标
- 保证结构清晰、边界稳定
- 为未来扩展留接口，但 **绝不提前实现**

### 项目目标

- 快速交付 MVP
- 架构长期可演进
- AI 可长期、安全参与开发

---
## 1. 整体架构设计

### 1.1 系统架构
- **应用类型**: Electron桌面应用程序
- **前端框架**: React 18.3.1 with TypeScript 5.2.2
- **状态管理**: Zustand 5.0.10
- **UI组件库**: Tailwind CSS 4.1.18 + shadcn/ui
- **构建工具**: Vite 7.3.1
- **路由管理**: React Router DOM 7.12.0
- **图标库**: Lucide React 0.562.0
- **数据库**: 
  - 桌面端: SQLite (预留接口)
  - Web端: IndexedDB (通过idb 8.0.0)

### 1.2 分层架构
```
┌─────────────────┐
│   Presentation  │ ← 用户界面层 (React + Tailwind CSS)
├─────────────────┤
│    Business     │ ← 业务逻辑层 (Services + Hooks)
├─────────────────┤
│   Data Access   │ ← 数据访问层 (IndexedDB Repository)
├─────────────────┤
│    Database     │ ← 数据存储层 (IndexedDB)
└─────────────────┘
```

## 2. 前端架构规则

### 2.1 组件架构
- 所有组件使用TypeScript编写，强制类型检查
- 采用函数式组件 + Hooks模式
- 组件命名采用PascalCase格式
- 组件目录结构按功能模块组织
- 使用原子设计理念组织组件层次
- 组件文件扩展名统一使用 `.tsx`

### 2.2 状态管理
- 全局状态统一管理，避免组件间直接传递复杂props
- 使用Zustand 5.x进行全局状态管理
- 局部状态优先使用React内置Hooks (useState, useEffect等)
- 状态更新遵循不可变性原则
- 使用Zustand的persist中间件实现状态持久化

### 2.3 路由管理
- 使用React Router DOM 7.x进行路由管理
- 路由配置集中管理在 `src/renderer/router.tsx`
- 页面组件懒加载以优化性能
- 使用新的数据路由特性（Data Router）
- 路由守卫确保访问权限控制

### 2.4 编辑器集成
- 富文本编辑器使用自定义编辑器组件
- 代码组件使用CodeMirror实现
- 支持暗色/亮色主题切换
- 实现插件化架构便于扩展

### 2.5 UI/UX设计规范
- **主色调**: 教育蓝 (#3498db - hsl(204, 70%, 53%))
- **辅助色**: 
  - 成功绿 (#2ecc71)
  - 警告黄 (#f39c12)
  - 错误红 (#e74c3c - hsl(0, 84.2%, 60.2%))
- 使用Tailwind CSS 4.x实现响应式设计适配不同屏幕尺寸
- **优先使用shadcn/ui组件库构建基础UI组件**
- 所有交互元素提供清晰的视觉反馈
- 遵循Tailwind CSS 4.x的原子化设计原则
- 自定义主题配置在 `tailwind.config.ts` 中管理
- 使用CSS变量定义主题色，支持动态主题切换

### 2.7 UI组件使用规范（重要）
- **优先使用shadcn/ui组件**：如果shadcn/ui中已有所需组件，必须使用shadcn/ui的实现
- **自定义组件原则**：只有在shadcn/ui中没有所需组件时，才创建自定义组件
- **组件抽象要求**：整个页面用到的基础控件都要抽象成自己的组件
- **组件库隔离**：所有UI组件统一管理在 `src/renderer/components/ui/` 目录
- **未来可替换性**：通过组件抽象层，未来可以轻松替换shadcn/ui为其他UI库
- **shadcn/ui组件列表**：
  - button.tsx - 按钮组件
  - card.tsx - 卡片组件（包含Card、CardHeader、CardTitle、CardDescription、CardContent、CardFooter）
  - dialog.tsx - 对话框组件
  - input.tsx - 输入框组件
  - label.tsx - 标签组件
  - select.tsx - 选择器组件
  - textarea.tsx - 多行文本组件
  - toast.tsx - 消息提示组件
  - toaster.tsx - 消息提示容器
  - tooltip.tsx - 工具提示组件
- **自定义组件示例**：
  - CodeEditor.tsx - 代码编辑器（基于CodeMirror）
  - RichTextEditor.tsx - 富文本编辑器
  - ComponentLibrarySidebar.tsx - 组件库侧边栏
  - theme-provider.tsx - 主题提供器

### 2.6 Tailwind CSS 4.x 配置规范
- 使用ES模块格式导出配置 (`export default config`)
- 在CSS文件中使用 `@import "tailwindcss"` 导入
- 使用 `@layer` 指令组织样式
- CSS变量定义在 `src/renderer/index.css` 中
- 支持暗色模式通过 `.dark` 类名

## 3. 后端/数据层架构规则

### 3.1 数据库设计
- 使用IndexedDB作为主要数据存储
- 数据模型定义使用TypeScript接口
- 所有数据库操作封装为Repository模式
- 使用idb库简化IndexedDB操作
- 实现数据迁移机制支持版本升级

### 3.2 数据表结构
- **templates表**: 存储模板基本信息
- **placeholders表**: 存储模板占位符信息
- **courses表**: 存储课件基本信息
- **course_placeholder_values表**: 存储课件占位符值

### 3.3 数据访问层
- 实现统一的数据访问接口
- 提供CRUD操作的标准方法
- 实现数据缓存机制提升性能
- 数据验证在访问层完成
- 使用Promise-based API

### 3.4 数据同步机制
- 预留云同步接口设计
- 实现本地数据备份功能
- 支持离线工作模式

## 4. 安全和性能规则

### 4.1 安全规则
- 所有用户输入必须进行验证和清理
- 防止XSS攻击，对HTML内容进行适当转义
- 文件操作限制路径，防止路径遍历攻击
- 使用Content Security Policy (CSP)
- 敏感数据不在localStorage中存储

### 4.2 性能规则
- 页面加载时间控制在2秒以内
- 模板保存响应时间控制在1秒以内
- 预览生成时间控制在3秒以内
- 实现虚拟滚动处理大量数据场景
- 图片资源懒加载优化首屏渲染
- 使用Vite 7.x的优化特性

### 4.3 内存管理
- 及时清理事件监听器避免内存泄漏
- 合理使用useCallback和useMemo优化渲染
- 监控大对象生命周期，避免内存占用过高
- 使用React 18的并发特性优化性能

## 5. 开发规范和项目管理规则

### 5.1 代码规范
- 使用ESLint 9.x和Prettier进行代码格式化
- 强制使用TypeScript，禁用any类型
- 函数长度不超过50行，组件大小合理控制
- 变量命名采用camelCase格式
- 组件Props使用TypeScript接口定义
- 使用ESLint的自动修复功能

### 5.2 测试规范
- 单元测试覆盖率不低于80%
- 组件测试使用React Testing Library
- 集成测试覆盖主要业务流程
- 性能测试定期执行
- 使用Vitest作为测试运行器

### 5.3 版本管理
- 使用Git进行版本控制
- 采用Git Flow工作流
- 提交信息遵循Conventional Commits规范
- 代码审查必需通过后方可合并
- 使用语义化版本号

### 5.4 构建部署
- 使用Vite 7.x进行构建
- 自动化测试通过后才允许构建
- 生成安装包支持自动更新
- 发布版本进行数字签名
- 使用Tree Shaking优化打包体积

## 6. 技术栈依赖

### 6.1 核心依赖 (Dependencies)
| 包名 | 版本 | 用途 |
|------|------|------|
| react | 18.3.1 | UI框架 |
| react-dom | 18.3.1 | React DOM渲染器 |
| react-router-dom | 7.12.0 | 路由管理 |
| zustand | 5.0.10 | 状态管理 |
| idb | 8.0.0 | IndexedDB工具库 |
| clsx | 2.1.0 | 条件类名拼接 |
| tailwind-merge | 3.4.0 | Tailwind类名合并 |
| class-variance-authority | 0.7.0 | 组件变体管理 |
| lucide-react | 0.562.0 | 图标库 |
| @radix-ui/react-dialog | 1.0.5 | 对话框组件 |
| @radix-ui/react-dropdown-menu | 2.0.6 | 下拉菜单组件 |
| @radix-ui/react-label | 2.0.2 | 表单标签组件 |
| @radix-ui/react-slot | 1.0.2 | 插槽组件 |
| @radix-ui/react-toast | 1.1.5 | 消息提示组件 |

### 6.2 开发依赖 (DevDependencies)
| 包名 | 版本 | 用途 |
|------|------|------|
| @types/react | 18.3.27 | React类型定义 |
| @types/react-dom | 18.3.7 | React DOM类型定义 |
| @typescript-eslint/eslint-plugin | 8.53.1 | TypeScript ESLint插件 |
| @typescript-eslint/parser | 8.53.1 | TypeScript解析器 |
| @vitejs/plugin-react | 5.1.2 | Vite React插件 |
| typescript | 5.2.2 | TypeScript编译器 |
| vite | 7.3.1 | 构建工具 |
| eslint | 9.39.2 | 代码检查 |
| eslint-plugin-react-hooks | 7.0.1 | React Hooks规则 |
| eslint-plugin-react-refresh | 0.4.5 | React热更新 |
| prettier | 3.2.5 | 代码格式化 |
| tailwindcss | 4.1.18 | CSS框架 |
| @radix-ui/colors | 3.0.0 | Radix UI颜色 |

### 6.3 数据库相关
- idb: IndexedDB工具库 (8.0.0)
- 预留SQLite接口用于桌面端

## 7. 文件结构约定

### 7.1 源码目录结构
```
src/
├── main/           # Electron主进程代码
│   └── index.ts    # 主进程入口
├── renderer/       # React渲染进程代码
│   ├── components/ # 可复用UI组件
│   │   ├── ui/    # shadcn/ui组件
│   │   │   └── button.tsx
│   │   ├── CodeEditor.tsx  # 代码编辑器组件
│   │   └── theme-provider.tsx  # 主题提供器
│   ├── pages/      # 页面组件
│   │   ├── HomePage.tsx
│   │   ├── TemplateListPage.tsx
│   │   ├── TemplateEditPage.tsx
│   │   ├── CourseListPage.tsx
│   │   ├── CourseEditPage.tsx
│   │   └── PreviewPage.tsx
│   ├── hooks/      # 自定义Hook
│   ├── store/      # Zustand状态管理
│   │   └── appStore.ts
│   ├── services/   # 业务服务
│   ├── utils/      # 工具函数
│   │   └── cn.ts  # 类名合并工具
│   ├── App.tsx     # 应用根组件
│   ├── main.tsx    # 渲染进程入口
│   ├── router.tsx   # 路由配置
│   └── index.css    # 全局样式
├── shared/         # 主进程与渲染进程共享代码
│   └── types/      # 共享类型定义
│       └── database.ts  # 数据库类型
└── preload/        # 预加载脚本
    └── index.ts     # 预加载入口
```

### 7.2 配置文件
```
├── package.json          # 项目配置和依赖
├── tsconfig.json        # TypeScript配置
├── tsconfig.node.json   # Node环境TypeScript配置
├── vite.config.ts       # Vite构建配置
├── tailwind.config.ts   # Tailwind CSS配置
├── .eslintrc.cjs       # ESLint配置
├── .prettierrc         # Prettier配置
└── .gitignore          # Git忽略规则
```

### 7.3 资源目录
- assets/: 静态资源文件
- icons/: 应用图标
- locales/: 国际化文件
- dist/: 构建输出目录

## 8. 开发工作流

### 8.1 启动开发
```bash
npm run dev          # 启动Vite开发服务器
```

### 8.2 构建项目
```bash
npm run build        # 构建生产版本
npm run preview      # 预览生产构建
```

### 8.3 代码检查
```bash
npm run lint         # 运行ESLint检查
npm run format       # 运行Prettier格式化
```

### 8.4 端口配置
- 开发服务器默认端口: 5174 (可在vite.config.ts中修改)
- 生产构建输出: dist/

## 9. 版本兼容性

### 9.1 Node.js版本
- 最低支持: Node.js 18.0.0
- 推荐版本: Node.js 20.x LTS

### 9.2 浏览器支持
- Chrome/Edge: 最新版本
- Firefox: 最新版本
- Safari: 最新版本

### 9.3 Electron版本
- 最低支持: Electron 28.0.0
- 推荐版本: 最新稳定版

## 10. 最佳实践

### 10.1 React最佳实践
- 使用函数式组件和Hooks
- 避免不必要的re-render
- 使用React.memo优化性能
- 合理使用useCallback和useMemo
- 遵循单一职责原则

### 10.2 TypeScript最佳实践
- 为所有函数定义返回类型
- 使用接口定义复杂对象
- 避免使用any类型
- 使用泛型提高代码复用性
- 利用类型推导减少重复代码

### 10.3 Tailwind CSS最佳实践
- 使用@apply指令提取公共样式
- 使用CSS变量定义主题色
- 遵循响应式设计原则
- 合理使用Tailwind的任意值
- 保持类名的可读性

### 10.4 Zustand最佳实践
- 按功能模块拆分store
- 使用中间件扩展功能
- 实现状态持久化
- 避免在store中包含UI状态
- 使用选择器优化订阅

## 11. 注意事项

### 11.1 Tailwind CSS 4.x 变更
- 配置文件使用ES模块格式
- CSS导入方式改为 `@import "tailwindcss"`
- 移除了postcss和autoprefixer依赖（内置支持）
- 使用 `@layer` 指令组织样式

### 11.2 React Router DOM 7.x 变更
- 使用新的数据路由特性
- 路由组件使用 `loader` 和 `action`
- 使用 `useNavigation` 替代 `useHistory`
- 使用 `useLocation` 获取路由信息

### 11.3 Zustand 5.x 变更
- 改进的API设计
- 更好的TypeScript支持
- 性能优化
- 中间件系统增强

### 11.4 Vite 7.x 变更
- 更快的构建速度
- 改进的HMR（热模块替换）
- 更好的TypeScript支持
- 新的配置选项

### 11.5 ESLint 9.x 变更
- 使用新的Flat Config格式
- 更好的性能
- 改进的错误提示
- 更快的检查速度
