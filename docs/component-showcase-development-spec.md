# 组件展示平台开发需求规格文档

**版本:** 2.0
**日期:** 2025-08-17
**更新:** 采用 shadcn/ui sidebar-08 模板实现高级侧边栏系统

## 1. 概述

### 1.1. 项目目标

本项目旨在构建一个专业的复杂组件展示平台，展示如何组合多个 shadcn/ui 基础组件来创建功能完整的业务页面。平台采用 shadcn sidebar-08 模板实现高级侧边栏导航系统，提供可折叠菜单、快速访问、用户管理等企业级功能。

### 1.2. 核心功能

*   **高级侧边栏系统**: 基于 shadcn sidebar-08 模板，包含5个模块化组件
*   **多级导航支持**: 支持可折叠的子菜单，清晰组织复杂页面结构
*   **智能触发器**: 侧边栏展开时显示在顶部，收起时作为悬浮按钮
*   **响应式设计**: 桌面端默认展开，移动端自动收起为抽屉模式
*   **路由集成**: 与 React Router 深度集成，支持激活状态高亮
*   **用户系统**: 包含用户信息展示和下拉菜单功能

## 2. 技术栈

*   **框架:** React 19+
*   **构建工具:** Vite
*   **语言:** TypeScript
*   **路由:** `react-router-dom`
*   **UI 组件库:** `shadcn/ui` (New York 样式)
*   **图标:** `lucide-react`
*   **样式:** Tailwind CSS v4

## 3. 开发步骤详解

### 3.1. 准备工作

#### 3.1.1 安装必要依赖

```bash
# 安装路由
npm install react-router-dom

# 安装 shadcn/ui 必需组件
npx shadcn@latest add sidebar
npx shadcn@latest add collapsible
npx shadcn@latest add dropdown-menu
npx shadcn@latest add avatar
npx shadcn@latest add separator
```

#### 3.1.2 清理默认文件

1. **清理 `App.tsx`**: 删除 Vite 默认的计数器相关代码
2. **清理 `App.css`**: 清空所有样式（将使用 Tailwind）

### 3.2. 创建侧边栏组件系统

在 `src/components` 目录下创建 `app-sidebar` 文件夹，用于存放所有侧边栏相关组件。

#### 3.2.1 文件结构

```
src/
├── components/
│   └── app-sidebar/          # 侧边栏系统（完全自包含模块）
│       ├── index.tsx             # 主侧边栏容器
│       ├── navigation-config.ts  # 导航配置
│       ├── nav-primary.tsx      # 主导航（可折叠）
│       ├── nav-quick-access.tsx # 快速访问
│       ├── nav-auxiliary.tsx    # 辅助导航
│       └── nav-user.tsx         # 用户信息
└── pages/                    # 复杂页面组件
```

### 3.3. 导航配置数据结构

在侧边栏模块内创建 `navigation-config.ts` 文件，定义支持多级菜单的导航结构：

```typescript
// src/components/app-sidebar/navigation-config.ts
import { 
  LayoutDashboard, 
  Database, 
  FileText, 
  Settings,
  BarChart3,
  Users,
  Calendar,
  Table,
  Layers,
  Palette,
  Building,
  ShoppingCart,
  MapPin,
  LifeBuoy,
  Github,
  MessageSquare,
  type LucideIcon 
} from "lucide-react";

// 主导航项类型
export interface NavMainItem {
  title: string;
  url: string;
  icon: LucideIcon;
  isActive?: boolean;
  items?: {
    title: string;
    url: string;
  }[];
}

// 快速访问项类型
export interface QuickAccessItem {
  name: string;
  url: string;
  icon: LucideIcon;
}

// 辅助导航项类型
export interface AuxiliaryItem {
  title: string;
  url: string;
  icon: LucideIcon;
}

// 用户信息类型
export interface UserData {
  name: string;
  email: string;
  avatar: string;
}

// 导航数据配置
export const navigationData = {
  // 主导航 - 展示复杂页面组件
  navMain: [
    {
      title: "仪表板",
      url: "#",
      icon: LayoutDashboard,
      isActive: true,
      items: [
        {
          title: "数据分析",
          url: "/pages/analytics-dashboard",
        },
        {
          title: "监控面板",
          url: "/pages/monitoring-dashboard",
        },
        {
          title: "销售概览",
          url: "/pages/sales-overview",
        },
      ],
    },
    {
      title: "数据管理",
      url: "#",
      icon: Database,
      items: [
        {
          title: "高级表格",
          url: "/pages/data-table",
        },
        {
          title: "数据导入导出",
          url: "/pages/import-export",
        },
        {
          title: "批量操作",
          url: "/pages/batch-operations",
        },
      ],
    },
    {
      title: "内容管理",
      url: "#",
      icon: FileText,
      items: [
        {
          title: "文章编辑器",
          url: "/pages/editor",
        },
        {
          title: "媒体库",
          url: "/pages/media-library",
        },
        {
          title: "评论管理",
          url: "/pages/comments",
        },
      ],
    },
    {
      title: "系统设置",
      url: "#",
      icon: Settings,
      items: [
        {
          title: "基础设置",
          url: "/pages/general-settings",
        },
        {
          title: "团队管理",
          url: "/pages/team",
        },
        {
          title: "权限配置",
          url: "/pages/permissions",
        },
        {
          title: "API密钥",
          url: "/pages/api-keys",
        },
      ],
    },
  ],
  
  // 快速访问 - 常用功能或完整示例
  quickAccess: [
    {
      name: "完整管理系统",
      url: "/examples/admin-system",
      icon: Building,
    },
    {
      name: "电商平台",
      url: "/examples/e-commerce",
      icon: ShoppingCart,
    },
    {
      name: "地图应用",
      url: "/examples/map-app",
      icon: MapPin,
    },
  ],
  
  // 辅助导航 - 帮助和资源
  auxiliary: [
    {
      title: "帮助文档",
      url: "#",
      icon: LifeBuoy,
    },
    {
      title: "GitHub",
      url: "https://github.com",
      icon: Github,
    },
    {
      title: "反馈建议",
      url: "#",
      icon: MessageSquare,
    },
  ],
  
  // 用户信息
  user: {
    name: "开发者",
    email: "dev@example.com",
    avatar: "/avatars/default.jpg",
  },
};
```

### 3.4. 实现侧边栏组件

#### 3.4.1 主侧边栏容器 (index.tsx)

```typescript
// src/components/app-sidebar/index.tsx
"use client"

import * as React from "react";
import { Command } from "lucide-react";

import { NavPrimary } from "./nav-primary";
import { NavQuickAccess } from "./nav-quick-access";
import { NavAuxiliary } from "./nav-auxiliary";
import { NavUser } from "./nav-user";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import { navigationData } from "./navigation-config";

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { state } = useSidebar();
  const isSidebarOpen = state === "expanded";

  return (
    <>
      <Sidebar variant="inset" {...props}>
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton size="lg" asChild>
                <a href="/">
                  <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
                    <Command className="size-4" />
                  </div>
                  <div className="grid flex-1 text-left text-sm leading-tight">
                    <span className="truncate font-medium">组件展示平台</span>
                    <span className="truncate text-xs">专业版</span>
                  </div>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
          {isSidebarOpen && (
            <div className="flex justify-end px-2 pb-2">
              <SidebarTrigger />
            </div>
          )}
        </SidebarHeader>
        
        <SidebarContent>
          <NavPrimary items={navigationData.navMain} />
          <NavQuickAccess items={navigationData.quickAccess} />
          <NavAuxiliary items={navigationData.auxiliary} className="mt-auto" />
        </SidebarContent>
        
        <SidebarFooter>
          <NavUser user={navigationData.user} />
        </SidebarFooter>
      </Sidebar>
      
      {/* 悬浮触发器 - 侧边栏收起时显示 */}
      {!isSidebarOpen && (
        <SidebarTrigger className="fixed left-4 bottom-4 z-50 size-12 rounded-full shadow-lg bg-primary text-primary-foreground hover:bg-primary/90" />
      )}
    </>
  );
}
```

#### 3.4.2 主导航组件 (nav-primary.tsx)

```typescript
// src/components/app-sidebar/nav-primary.tsx
"use client"

import { ChevronRight, type LucideIcon } from "lucide-react";
import { NavLink } from "react-router-dom";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";

export function NavPrimary({
  items,
}: {
  items: {
    title: string;
    url: string;
    icon: LucideIcon;
    isActive?: boolean;
    items?: {
      title: string;
      url: string;
    }[];
  }[];
}) {
  return (
    <SidebarGroup>
      <SidebarGroupLabel>平台功能</SidebarGroupLabel>
      <SidebarMenu>
        {items.map((item) => (
          <Collapsible key={item.title} asChild defaultOpen={item.isActive}>
            <SidebarMenuItem>
              {item.items?.length ? (
                // 有子菜单的情况
                <>
                  <SidebarMenuButton asChild tooltip={item.title}>
                    <a href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                  <CollapsibleTrigger asChild>
                    <SidebarMenuAction className="data-[state=open]:rotate-90">
                      <ChevronRight />
                      <span className="sr-only">Toggle</span>
                    </SidebarMenuAction>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <SidebarMenuSub>
                      {item.items?.map((subItem) => (
                        <SidebarMenuSubItem key={subItem.title}>
                          <NavLink to={subItem.url}>
                            {({ isActive }) => (
                              <SidebarMenuSubButton isActive={isActive}>
                                <span>{subItem.title}</span>
                              </SidebarMenuSubButton>
                            )}
                          </NavLink>
                        </SidebarMenuSubItem>
                      ))}
                    </SidebarMenuSub>
                  </CollapsibleContent>
                </>
              ) : (
                // 无子菜单的情况
                <NavLink to={item.url}>
                  {({ isActive }) => (
                    <SidebarMenuButton isActive={isActive} tooltip={item.title}>
                      <item.icon />
                      <span>{item.title}</span>
                    </SidebarMenuButton>
                  )}
                </NavLink>
              )}
            </SidebarMenuItem>
          </Collapsible>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  );
}
```

#### 3.4.3 快速访问组件 (nav-quick-access.tsx)

```typescript
// src/components/app-sidebar/nav-quick-access.tsx
"use client"

import {
  Folder,
  MoreHorizontal,
  Share,
  Trash2,
  type LucideIcon,
} from "lucide-react";
import { NavLink } from "react-router-dom";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

export function NavQuickAccess({
  items,
}: {
  items: {
    name: string;
    url: string;
    icon: LucideIcon;
  }[];
}) {
  const { isMobile } = useSidebar();

  return (
    <SidebarGroup className="group-data-[collapsible=icon]:hidden">
      <SidebarGroupLabel>快速访问</SidebarGroupLabel>
      <SidebarMenu>
        {items.map((item) => (
          <SidebarMenuItem key={item.name}>
            <NavLink to={item.url}>
              {({ isActive }) => (
                <SidebarMenuButton isActive={isActive}>
                  <item.icon />
                  <span>{item.name}</span>
                </SidebarMenuButton>
              )}
            </NavLink>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuAction showOnHover>
                  <MoreHorizontal />
                  <span className="sr-only">更多</span>
                </SidebarMenuAction>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                className="w-48"
                side={isMobile ? "bottom" : "right"}
                align={isMobile ? "end" : "start"}
              >
                <DropdownMenuItem>
                  <Folder className="text-muted-foreground" />
                  <span>查看详情</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Share className="text-muted-foreground" />
                  <span>分享链接</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <Trash2 className="text-muted-foreground" />
                  <span>移除</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        ))}
        <SidebarMenuItem>
          <SidebarMenuButton>
            <MoreHorizontal />
            <span>更多示例</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarGroup>
  );
}
```

#### 3.4.4 辅助导航组件 (nav-auxiliary.tsx)

```typescript
// src/components/app-sidebar/nav-auxiliary.tsx
import * as React from "react";
import { type LucideIcon } from "lucide-react";

import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

export function NavAuxiliary({
  items,
  ...props
}: {
  items: {
    title: string;
    url: string;
    icon: LucideIcon;
  }[];
} & React.ComponentPropsWithoutRef<typeof SidebarGroup>) {
  return (
    <SidebarGroup {...props}>
      <SidebarGroupContent>
        <SidebarMenu>
          {items.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton asChild size="sm">
                <a href={item.url} target={item.url.startsWith("http") ? "_blank" : undefined}>
                  <item.icon />
                  <span>{item.title}</span>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
```

#### 3.4.5 用户信息组件 (nav-user.tsx)

```typescript
// src/components/app-sidebar/nav-user.tsx
"use client"

import {
  BadgeCheck,
  Bell,
  ChevronsUpDown,
  CreditCard,
  LogOut,
  Sparkles,
} from "lucide-react";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

export function NavUser({
  user,
}: {
  user: {
    name: string;
    email: string;
    avatar: string;
  };
}) {
  const { isMobile } = useSidebar();

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
            >
              <Avatar className="h-8 w-8 rounded-lg">
                <AvatarImage src={user.avatar} alt={user.name} />
                <AvatarFallback className="rounded-lg">
                  {user.name.slice(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">{user.name}</span>
                <span className="truncate text-xs">{user.email}</span>
              </div>
              <ChevronsUpDown className="ml-auto size-4" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-[--radix-dropdown-menu-trigger-width] min-w-56 rounded-lg"
            side={isMobile ? "bottom" : "right"}
            align="end"
            sideOffset={4}
          >
            <DropdownMenuLabel className="p-0 font-normal">
              <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                <Avatar className="h-8 w-8 rounded-lg">
                  <AvatarImage src={user.avatar} alt={user.name} />
                  <AvatarFallback className="rounded-lg">
                    {user.name.slice(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-medium">{user.name}</span>
                  <span className="truncate text-xs">{user.email}</span>
                </div>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem>
                <Sparkles />
                升级到专业版
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem>
                <BadgeCheck />
                账户设置
              </DropdownMenuItem>
              <DropdownMenuItem>
                <CreditCard />
                账单管理
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Bell />
                通知设置
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <LogOut />
              退出登录
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
```

### 3.5. 主布局组件 (App.tsx)

```typescript
// src/App.tsx
import { Outlet } from "react-router-dom";
import { AppSidebar } from "@/components/app-sidebar";
import {
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar";

function App() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-14 items-center gap-2 border-b px-4">
          <div className="flex-1">
            <h1 className="text-lg font-semibold">组件展示平台</h1>
          </div>
        </header>
        <main className="flex-1 p-6">
          {/* 路由出口 */}
          <Outlet />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}

export default App;
```

### 3.6. 路由配置 (main.tsx)

```typescript
// src/main.tsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import App from './App.tsx';
import './index.css';

// 导入页面组件
import { AnalyticsDashboard } from './pages/AnalyticsDashboard';
import { MonitoringDashboard } from './pages/MonitoringDashboard';
import { DataTable } from './pages/DataTable';
// ... 导入其他页面组件

// 临时占位组件
const PlaceholderPage = ({ title }: { title: string }) => (
  <div className="space-y-4">
    <h1 className="text-2xl font-bold">{title}</h1>
    <p className="text-muted-foreground">
      这是 {title} 的展示页面。组件实现即将添加。
    </p>
  </div>
);

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { 
        path: "/", 
        element: <PlaceholderPage title="欢迎" /> 
      },
      // 仪表板路由
      { 
        path: "/pages/analytics-dashboard", 
        element: <AnalyticsDashboard /> 
      },
      { 
        path: "/pages/monitoring-dashboard", 
        element: <MonitoringDashboard /> 
      },
      { 
        path: "/pages/sales-overview", 
        element: <PlaceholderPage title="销售概览" /> 
      },
      // 数据管理路由
      { 
        path: "/pages/data-table", 
        element: <DataTable /> 
      },
      { 
        path: "/pages/import-export", 
        element: <PlaceholderPage title="数据导入导出" /> 
      },
      // 内容管理路由
      { 
        path: "/pages/editor", 
        element: <PlaceholderPage title="文章编辑器" /> 
      },
      { 
        path: "/pages/media-library", 
        element: <PlaceholderPage title="媒体库" /> 
      },
      // 系统设置路由
      { 
        path: "/pages/general-settings", 
        element: <PlaceholderPage title="基础设置" /> 
      },
      { 
        path: "/pages/team", 
        element: <PlaceholderPage title="团队管理" /> 
      },
      // 示例项目路由
      { 
        path: "/examples/admin-system", 
        element: <PlaceholderPage title="完整管理系统" /> 
      },
      { 
        path: "/examples/e-commerce", 
        element: <PlaceholderPage title="电商平台" /> 
      },
    ],
  },
]);

const root = createRoot(document.getElementById('root')!);

root.render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
```

### 3.7. 创建复杂页面组件

每个页面组件展示如何组合多个 shadcn/ui 组件创建完整功能。

#### 示例：数据分析仪表板

```typescript
// src/pages/AnalyticsDashboard.tsx
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CalendarDateRangePicker } from "@/components/date-range-picker";
import { Overview } from "@/components/overview";
import { RecentSales } from "@/components/recent-sales";
import { 
  Activity, 
  CreditCard, 
  DollarSign, 
  Download, 
  Users 
} from "lucide-react";

export function AnalyticsDashboard() {
  return (
    <div className="space-y-4">
      {/* 页面标题和操作 */}
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight">数据分析仪表板</h2>
        <div className="flex items-center space-x-2">
          <CalendarDateRangePicker />
          <Button>
            <Download className="mr-2 h-4 w-4" />
            下载报告
          </Button>
        </div>
      </div>
      
      {/* 统计卡片 */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              总收入
            </CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">¥45,231.89</div>
            <p className="text-xs text-muted-foreground">
              +20.1% 较上月
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              订阅用户
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+2350</div>
            <p className="text-xs text-muted-foreground">
              +180.1% 较上月
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">销售额</CardTitle>
            <CreditCard className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+12,234</div>
            <p className="text-xs text-muted-foreground">
              +19% 较上月
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">活跃用户</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+573</div>
            <p className="text-xs text-muted-foreground">
              +201 较昨日
            </p>
          </CardContent>
        </Card>
      </div>
      
      {/* 图表和详细数据 */}
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">概览</TabsTrigger>
          <TabsTrigger value="analytics">分析</TabsTrigger>
          <TabsTrigger value="reports">报告</TabsTrigger>
          <TabsTrigger value="notifications">通知</TabsTrigger>
        </TabsList>
        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            <Card className="col-span-4">
              <CardHeader>
                <CardTitle>概览</CardTitle>
              </CardHeader>
              <CardContent className="pl-2">
                <Overview />
              </CardContent>
            </Card>
            <Card className="col-span-3">
              <CardHeader>
                <CardTitle>最近销售</CardTitle>
                <CardDescription>
                  本月完成了 265 笔销售
                </CardDescription>
              </CardHeader>
              <CardContent>
                <RecentSales />
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
```

### 3.8. 页面文件组织

建议的页面文件结构：

```
src/pages/
├── dashboards/
│   ├── AnalyticsDashboard.tsx
│   ├── MonitoringDashboard.tsx
│   └── SalesOverview.tsx
├── data/
│   ├── DataTable.tsx
│   ├── ImportExport.tsx
│   └── BatchOperations.tsx
├── content/
│   ├── Editor.tsx
│   ├── MediaLibrary.tsx
│   └── Comments.tsx
├── settings/
│   ├── GeneralSettings.tsx
│   ├── TeamManagement.tsx
│   ├── Permissions.tsx
│   └── ApiKeys.tsx
└── examples/
    ├── AdminSystem.tsx
    ├── ECommerce.tsx
    └── MapApp.tsx
```

## 4. 关键实现细节

### 4.1. 侧边栏触发器智能显示

触发器根据侧边栏状态自动调整位置：
- **展开状态**: 在侧边栏头部右上角，作为收起按钮
- **收起状态**: 悬浮在左下角，作为展开按钮

### 4.2. 路由激活状态

使用 React Router 的 `NavLink` 组件自动处理激活状态：
```typescript
<NavLink to={item.url}>
  {({ isActive }) => (
    <SidebarMenuButton isActive={isActive}>
      {/* 内容 */}
    </SidebarMenuButton>
  )}
</NavLink>
```

### 4.3. 响应式设计

- 桌面端：侧边栏默认展开，使用 `variant="inset"` 内嵌布局
- 移动端：侧边栏自动收起，通过触发器控制显示

### 4.4. 图标系统

统一使用 `lucide-react` 图标库，确保视觉一致性。

## 5. 开发建议

### 5.1. 组件复用

- 将常用的组合模式抽取为独立组件
- 使用组合而非继承来构建复杂组件
- 保持组件的单一职责原则

### 5.2. 状态管理

- 简单状态使用 React hooks
- 复杂状态考虑使用 Context API 或状态管理库
- 侧边栏状态由 `SidebarProvider` 统一管理

### 5.3. 样式系统

- 优先使用 Tailwind CSS 类
- 使用 CSS 变量实现主题切换
- 保持样式的语义化命名

## 6. 验收标准

- [ ] **环境搭建完成**
  - [ ] 所有依赖正确安装
  - [ ] shadcn/ui 组件配置正确
  - [ ] 项目可以正常启动

- [ ] **侧边栏系统**
  - [ ] 五个组件模块正常工作
  - [ ] 可折叠菜单功能正常
  - [ ] 用户下拉菜单功能正常
  - [ ] 快速访问右键菜单正常

- [ ] **路由系统**
  - [ ] 所有路由正确配置
  - [ ] 页面切换无刷新
  - [ ] 激活状态正确显示

- [ ] **响应式设计**
  - [ ] 桌面端布局正确
  - [ ] 移动端抽屉模式正常
  - [ ] 触发器智能显示

- [ ] **页面组件**
  - [ ] 至少实现3个复杂页面示例
  - [ ] 组件组合使用合理
  - [ ] 交互功能正常

- [ ] **代码质量**
  - [ ] TypeScript 类型定义完整
  - [ ] 代码结构清晰
  - [ ] 遵循项目编码规范

## 7. 后续扩展

- 添加更多复杂页面示例
- 实现真实的数据交互
- 添加主题切换功能
- 集成图表库（如 Recharts）
- 添加国际化支持
- 实现用户认证系统