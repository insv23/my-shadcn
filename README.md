# My Shadcn UI 

直接能用的 UI 组件，会有自己的自定义修改

## Sidebar 组件

一个功能完整、可高度自定义的侧边栏组件，基于 shadcn/ui 的 sidebar 组件扩展而来。
参考: https://ui.shadcn.com/blocks/sidebar#sidebar-08

### 特性
- 🎨 完全响应式设计（桌面/移动端自适应）
- 🔄 可折叠/展开状态
- 💾 状态持久化（使用 Cookie 保存）
- ⌨️ 键盘快捷键支持（Cmd/Ctrl + B）
- 📱 移动端使用 Sheet 组件展示
- 🎯 支持多级菜单和分组
- ✨ 平滑的动画过渡效果

### 文件组织结构

```
src/
├── components/
│   ├── ui/
│   │   └── sidebar.tsx              # shadcn/ui 基础 sidebar 组件
│   └── app-sidebar/
│       ├── index.tsx                 # 主 Sidebar 组件入口
│       ├── navigation-config.ts      # 导航数据配置
│       ├── nav-primary.tsx          # 主导航区域
│       ├── nav-quick-access.tsx     # 快速访问区域
│       ├── nav-auxiliary.tsx        # 辅助功能区域
│       └── nav-user.tsx             # 用户信息区域
├── hooks/
│   └── use-mobile.tsx               # 响应式检测 Hook
└── pages/
    ├── Dashboard.tsx                # 示例页面
    ├── Projects.tsx
    └── AnalyticsDashboard.tsx
```

### 如何集成到项目

#### 1. 路由集成（React Router v6 嵌套路由）

```tsx
// main.tsx - 路由配置
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import App from "./App"
import { AnalyticsDashboard } from "./pages/AnalyticsDashboard"

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,  // App 作为布局组件
    children: [
      {
        path: "/",
        element: <WelcomePage />,
      },
      {
        path: "/pages/analytics-dashboard",
        element: <AnalyticsDashboard />,
      },
      // 更多子路由...
    ],
  },
])

root.render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
)

// App.tsx - 布局组件（包含 Sidebar）
import { Outlet } from "react-router-dom"
import { AppSidebar } from "@/components/app-sidebar"
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"

function App() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-14 items-center gap-2 border-b px-4">
          <SidebarTrigger />
          <h1 className="text-lg font-semibold">应用标题</h1>
        </header>
        <main className="flex-1 p-6">
          <Outlet />  {/* 子路由渲染位置 */}
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
```

#### 2. 导航配置

在 `navigation-config.ts` 中配置你的导航结构：

```typescript
export const navigationData = {
  user: {
    name: "用户名",
    email: "user@example.com",
    avatar: "/avatar.jpg"
  },
  
  // 主导航
  primaryLinks: [
    {
      title: "Dashboard",
      url: "/",
      icon: LayoutDashboard,
      isActive: true
    },
    // 更多导航项...
  ],
  
  // 快速访问
  quickAccess: [
    {
      name: "项目 A",
      url: "/projects/a",
      icon: Folder
    },
    // 更多项目...
  ],
  
  // 辅助功能
  auxiliaryItems: [
    {
      name: "支持",
      url: "/support",
      icon: LifeBuoy
    },
    // 更多功能...
  ]
}
```

### 复用到其他项目

**⚠️ 重要提示**：由于我们对 shadcn/ui 基础组件进行了自定义修改和优化，请**直接复制所有文件**，不要使用 `npx shadcn@latest add` 命令，否则会丢失所有自定义修改。

#### 复制步骤：

1. **复制所有必要文件**：
   ```bash
   # 复制所有 UI 基础组件（包含自定义修改）
   cp -r src/components/ui/sidebar.tsx your-project/src/components/ui/
   cp -r src/components/ui/sheet.tsx your-project/src/components/ui/
   cp -r src/components/ui/button.tsx your-project/src/components/ui/
   cp -r src/components/ui/skeleton.tsx your-project/src/components/ui/
   cp -r src/components/ui/tooltip.tsx your-project/src/components/ui/
   cp -r src/components/ui/separator.tsx your-project/src/components/ui/
   cp -r src/components/ui/input.tsx your-project/src/components/ui/
   cp -r src/components/ui/avatar.tsx your-project/src/components/ui/
   cp -r src/components/ui/dropdown-menu.tsx your-project/src/components/ui/
   cp -r src/components/ui/collapsible.tsx your-project/src/components/ui/
   
   # 复制应用侧边栏
   cp -r src/components/app-sidebar your-project/src/components/
   
   # 复制工具函数和 Hook
   cp src/lib/utils.ts your-project/src/lib/
   cp src/hooks/use-mobile.tsx your-project/src/hooks/
   ```

2. **安装必要的依赖**：
   ```bash
   # Radix UI 原语
   npm install @radix-ui/react-slot @radix-ui/react-dialog 
   npm install @radix-ui/react-tooltip @radix-ui/react-separator
   npm install @radix-ui/react-avatar @radix-ui/react-dropdown-menu
   npm install @radix-ui/react-collapsible
   
   # 工具库
   npm install lucide-react
   npm install class-variance-authority clsx tailwind-merge
   
   # 路由（如果使用）
   npm install react-router-dom
   ```

3. **复制样式配置**：
   从 `src/index.css` 中复制所有 CSS 变量定义和 sidebar 相关样式到你的项目样式文件中

4. **配置路径别名**（如果尚未配置）：
   在 `tsconfig.json` 或 `vite.config.ts` 中配置 `@/` 路径别名指向 `src/` 目录

### 自定义样式

侧边栏使用 CSS 变量控制样式，可以在 `src/index.css` 中调整：

```css
:root {
  --sidebar-background: 0 0% 98%;
  --sidebar-foreground: 240 5.3% 26.1%;
  --sidebar-primary: 240 5.9% 10%;
  --sidebar-primary-foreground: 0 0% 98%;
  /* 更多变量... */
}
```

### API 参考

#### SidebarProvider Props

| 属性 | 类型 | 默认值 | 描述 |
|-----|------|--------|------|
| `defaultOpen` | `boolean` | `true` | 初始展开状态 |
| `open` | `boolean` | - | 受控的展开状态 |
| `onOpenChange` | `(open: boolean) => void` | - | 状态变化回调 |

#### 键盘快捷键

- `Cmd/Ctrl + B` - 切换侧边栏展开/折叠状态(仅桌面端有效)

### 注意事项

- 移动端会自动切换为 Sheet 组件展示
- 侧边栏状态会保存在 Cookie 中，有效期 7 天
- 支持暗色模式，通过 `.dark` 类名自动切换

基础组件: https://ui.shadcn.com/docs/components/sidebar
参考 block: https://ui.shadcn.com/blocks/sidebar#sidebar-08

## Auth

### 安装依赖
```bash
npm install react-hook-form @hookform/resolvers zod consola @t3-oss/env-core
```

- 复制 src/components/auth 目录
- 复制 src/lib 目录，同时调整实际的登录/注册端点的调用逻辑
- 添加 .env 中 VITE_AUTH_API_URL=
- 在 main.tsx 中添加 `import { AuthProvider } from "./lib/auth";` 
- 在 src/pages/ 中添加 login.tsx 和 register.tsx，并在 React router 路由部分添加对应

# TODO

- [ ] [https://ui.shadcn.com/blocks/login ](https://ui.shadcn.com/blocks/login)中代码示例能切换桌面/平板/手机 是怎么做的