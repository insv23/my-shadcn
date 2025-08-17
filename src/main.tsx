import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { RouterProvider, createBrowserRouter } from "react-router-dom"

import App from "./App.tsx"
import { AuthProvider } from "./lib/auth"
import "./index.css"

import { PlaceholderPage } from "./components/PlaceholderPage"
// 导入页面组件
import { AnalyticsDashboard } from "./pages/AnalyticsDashboard"
import { AvatarTest } from "./pages/AvatarTest"
import { DataTable } from "./pages/DataTable"
import { MonitoringDashboard } from "./pages/MonitoringDashboard"
import LoginPage from "./pages/login"
import RegisterPage from "./pages/register"

const router = createBrowserRouter([
	// 认证相关路由（不需要布局）
	{
		path: "/login",
		element: <LoginPage />,
	},
	{
		path: "/register",
		element: <RegisterPage />,
	},
	// 主应用路由（需要布局）
	{
		path: "/",
		element: <App />,
		children: [
			{
				path: "/",
				element: <PlaceholderPage title="欢迎" />,
			},
			// 仪表板路由
			{
				path: "/pages/analytics-dashboard",
				element: <AnalyticsDashboard />,
			},
			{
				path: "/pages/monitoring-dashboard",
				element: <MonitoringDashboard />,
			},
			{
				path: "/pages/sales-overview",
				element: <PlaceholderPage title="销售概览" />,
			},
			// 数据管理路由
			{
				path: "/pages/data-table",
				element: <DataTable />,
			},
			{
				path: "/pages/import-export",
				element: <PlaceholderPage title="数据导入导出" />,
			},
			{
				path: "/pages/batch-operations",
				element: <PlaceholderPage title="批量操作" />,
			},
			// 内容管理路由
			{
				path: "/pages/editor",
				element: <PlaceholderPage title="文章编辑器" />,
			},
			{
				path: "/pages/media-library",
				element: <PlaceholderPage title="媒体库" />,
			},
			{
				path: "/pages/comments",
				element: <PlaceholderPage title="评论管理" />,
			},
			// 系统设置路由
			{
				path: "/pages/general-settings",
				element: <PlaceholderPage title="基础设置" />,
			},
			{
				path: "/pages/team",
				element: <PlaceholderPage title="团队管理" />,
			},
			{
				path: "/pages/permissions",
				element: <PlaceholderPage title="权限配置" />,
			},
			{
				path: "/pages/api-keys",
				element: <PlaceholderPage title="API密钥" />,
			},
			// 示例项目路由
			{
				path: "/examples/admin-system",
				element: <PlaceholderPage title="完整管理系统" />,
			},
			{
				path: "/examples/e-commerce",
				element: <PlaceholderPage title="电商平台" />,
			},
			{
				path: "/examples/map-app",
				element: <PlaceholderPage title="地图应用" />,
			},
			// 测试页面
			{
				path: "/test/avatar",
				element: <AvatarTest />,
			},
		],
	},
])

const root = createRoot(document.getElementById("root")!)

root.render(
	<StrictMode>
		<AuthProvider>
			<RouterProvider router={router} />
		</AuthProvider>
	</StrictMode>,
)
