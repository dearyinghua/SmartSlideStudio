---
name: 前端设计
description: 创建组件、创建页面，基于React + Tailwind CSS的现代化前端开发，支持shadcn/ui组件库
---

# 前端设计

## 描述
前端设计技能用于在SmartSlide Studio项目中构建用户界面、创建交互组件、实现页面布局和用户体验。该技能基于React 18.3.1、TypeScript 5.2.2和Tailwind CSS 4.1.18技术栈，支持shadcn/ui组件库集成，能够快速构建现代化的课件制作工具界面。

## 使用场景
当需要：
1. 创建新的页面组件（如首页、模板管理、课件编辑等）
2. 设计和实现UI组件（如按钮、卡片、对话框等）
3. 集成CodeMirror编辑器用于代码编辑
4. 实现响应式布局和主题切换
5. 构建基于模板的课件编辑界面

## 指令
### 页面开发步骤
1. **需求分析**：理解页面功能需求和交互逻辑
2. **布局设计**：设计页面布局和响应式策略
3. **组件选择**：选择合适的shadcn/ui组件或创建自定义组件
4. **状态管理**：配置Zustand状态管理方案
5. **路由配置**：在src/renderer/router.tsx中配置页面路由
6. **数据集成**：连接数据服务获取和展示数据
7. **样式实现**：使用Tailwind CSS实现样式
8. **测试优化**：测试页面功能和性能优化

### 组件创建步骤
1. **基础组件**：使用shadcn/ui MCP创建基础UI组件
   - 调用`mcp_shadcn-ui_get_project_registries`获取项目注册表
   - 调用`mcp_shadcn-ui_list_items_in_registries`查看可用组件
   - 调用`mcp_shadcn-ui_get_add_command_for_items`获取添加命令

2. **自定义组件**：
   - 创建组件文件（.tsx）在src/renderer/components/目录
   - 定义TypeScript接口和Props类型
   - 实现组件逻辑和Tailwind CSS样式
   - 集成到页面中使用

3. **编辑器组件**：
   - 基于CodeMirror 6创建代码编辑器组件
   - 配置语法高亮和主题支持
   - 实现编辑器与状态的双向绑定

### 样式实现步骤
1. **主题配置**：在tailwind.config.ts中配置主题色和设计系统
2. **响应式设计**：使用Tailwind的响应式前缀（sm:, md:, lg:）
3. **类名管理**：使用clsx和tailwind-merge管理复杂类名
4. **组件样式**：为组件添加合适的Tailwind类名

### 状态管理步骤
1. **创建Store**：在src/renderer/store/目录创建Zustand store
2. **定义状态**：定义需要管理的全局状态
3. **实现Actions**：实现状态更新的actions
4. **使用Store**：在组件中使用useStore()钩子访问状态

### 路由配置步骤
1. **导入路由**：导入React Router DOM组件
2. **定义路由**：在router.tsx中定义页面路由
3. **嵌套路由**：配置嵌套路由和布局
4. **导航链接**：在组件中使用Link组件创建导航

## 示例（可选）
### 创建Button组件示例
**输入**：
```typescript
// 调用shadcn/ui MCP获取Button组件
mcp_shadcn-ui_get_add_command_for_items(['@shadcn/button'])
```

**输出**：
```bash
# 执行命令添加Button组件
npx shadcn-ui add button

# 创建后的组件文件：src/renderer/components/ui/button.tsx
import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/renderer/utils/cn"

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
```

### 创建页面示例
**输入**：
```typescript
// 创建HomePage.tsx页面
```

**输出**：
```typescript
// src/renderer/pages/HomePage.tsx
import React from 'react'
import { Button } from '@/renderer/components/ui/button'
import { Card } from '@/renderer/components/ui/card'

function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-foreground mb-8">
          SmartSlide Studio
        </h1>

        {/* 快速开始区域 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Button className="w-full h-24 text-lg">
            新建课件
          </Button>
          <Button variant="outline" className="w-full h-24 text-lg">
            模板管理
          </Button>
          <Button variant="secondary" className="w-full h-24 text-lg">
            新建模板
          </Button>
        </div>

        {/* 最近使用的模板区域 */}
        <h2 className="text-xl font-semibold mb-4">
          最近使用的模板
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6 hover:border-primary transition-colors">
            <h3 className="font-semibold mb-2">数学课件模板</h3>
            <p className="text-sm text-muted-foreground mb-4">适用于数学公式和图表展示</p>
            <p className="text-xs text-muted-foreground">最后使用：2026-01-26</p>
          </Card>
          <Card className="p-6 hover:border-primary transition-colors">
            <h3 className="font-semibold mb-2">语文课件模板</h3>
            <p className="text-sm text-muted-foreground mb-4">适用于文本分析和阅读理解</p>
            <p className="text-xs text-muted-foreground">最后使用：2026-01-25</p>
          </Card>
          <Card className="p-6 hover:border-primary transition-colors">
            <h3 className="font-semibold mb-2">科学实验模板</h3>
            <p className="text-sm text-muted-foreground mb-4">适用于实验步骤和数据展示</p>
            <p className="text-xs text-muted-foreground">最后使用：2026-01-24</p>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default HomePage
```