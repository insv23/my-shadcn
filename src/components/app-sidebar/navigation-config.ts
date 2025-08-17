import {
	Building,
	Command,
	Database,
	FileText,
	LayoutDashboard,
	LifeBuoy,
	type LucideIcon,
	MapPin,
	MessageSquare,
	Settings,
	ShoppingCart,
} from "lucide-react"
import { LuGithub } from "react-icons/lu"

// 主导航项类型
export interface NavMainItem {
	title: string
	url: string
	icon: LucideIcon
	isActive?: boolean
	items?: {
		title: string
		url: string
	}[]
}

// 快速访问项类型
export interface QuickAccessItem {
	name: string
	url: string
	icon: LucideIcon
}

// 辅助导航项类型
export interface AuxiliaryItem {
	title: string
	url: string
	icon: LucideIcon
}

// 用户信息类型
export interface UserData {
	name: string
	email: string
	avatar: string
}

// 应用信息类型
export interface AppInfo {
	name: string
	version: string
	icon: LucideIcon
	url: string
}

// 导航数据配置
export const navigationData = {
	// 应用信息
	appInfo: {
		name: "组件展示平台",
		version: "专业版",
		icon: Command,
		url: "/",
	} as AppInfo,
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
			icon: LuGithub as unknown as LucideIcon, // 类型断言以兼容 LucideIcon
		},
		{
			title: "反馈建议",
			url: "#",
			icon: MessageSquare,
		},
	],

	// 用户信息
}
