"use client"

import { BadgeCheck, Bell, ChevronsUpDown, CreditCard, LogOut, Sparkles, User } from "lucide-react"
import { useState } from "react"
import { useNavigate } from "react-router-dom"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog"
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
	useSidebar,
} from "@/components/ui/sidebar"
import { SmartLink } from "@/components/ui/smart-link"
import { useAuth } from "@/lib/auth"

// 可复用的用户头像组件
export function UserAvatar({
	user,
	className,
}: {
	user: {
		name: string
		email: string
		avatar?: string
	}
	className?: string
}) {
	// 获取用户名前两个字符作为头像文本
	const getInitials = () => {
		if (!user.name || user.name.trim() === "") {
			return null
		}
		// 使用扩展运算符 [...string] 而不是 string.slice(0, 2)
		// 原因：slice() 按 UTF-16 代码单元切割，会截断 emoji 等多字节字符
		const chars = [...user.name]
		return chars.slice(0, 2).join("")
	}

	return (
		<Avatar className={className}>
			{user.avatar && user.avatar.trim() !== "" && (
				<AvatarImage src={user.avatar} alt={user.name || user.email} />
			)}
			<AvatarFallback className="rounded-lg">
				{getInitials() || <User className="h-4 w-4 text-muted-foreground" />}
			</AvatarFallback>
		</Avatar>
	)
}

export function NavUser({
	user,
}: {
	user: {
		name: string
		email: string
		avatar?: string
	} | null
}) {
	const { isMobile } = useSidebar()
	const navigate = useNavigate()
	const [showLogoutDialog, setShowLogoutDialog] = useState(false)
	const { logout } = useAuth()

	// 未登录状态：显示匿名用户和登录提示
	if (!user) {
		return (
			<SidebarMenu>
				<SidebarMenuItem>
					<SidebarMenuButton
						size="lg"
						asChild
						className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
					>
						<SmartLink to="/login">
							<UserAvatar user={{ name: "", email: "" }} className="h-8 w-8 rounded-lg" />
							<div className="flex flex-1 items-center text-left text-sm">
								<span className="truncate font-medium">请登录</span>
							</div>
							<ChevronsUpDown className="ml-auto size-4" />
						</SmartLink>
					</SidebarMenuButton>
				</SidebarMenuItem>
			</SidebarMenu>
		)
	}

	// 处理登出确认
	const handleLogoutConfirm = () => {
		logout()
		setShowLogoutDialog(false)
		navigate("/login")
	}

	// 处理菜单项点击（占位功能）
	const handleMenuClick = (action: string) => {
		switch (action) {
			case "account":
				// TODO: 导航到账户设置页面
				console.log("Navigate to account settings")
				break
			case "billing":
				// TODO: 导航到账单页面
				console.log("Navigate to billing")
				break
			case "notifications":
				// TODO: 导航到通知设置页面
				console.log("Navigate to notifications")
				break
			case "upgrade":
				// TODO: 导航到升级页面
				console.log("Navigate to upgrade")
				break
			default:
				break
		}
	}

	// 已登录状态：显示用户信息和下拉菜单
	return (
		<>
			<SidebarMenu>
				<SidebarMenuItem>
					<DropdownMenu>
						<DropdownMenuTrigger asChild>
							<SidebarMenuButton
								size="lg"
								className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
							>
								<UserAvatar user={user} className="h-8 w-8 rounded-lg" />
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
									<UserAvatar user={user} className="h-8 w-8 rounded-lg" />
									<div className="grid flex-1 text-left text-sm leading-tight">
										<span className="truncate font-medium">{user.name}</span>
										<span className="truncate text-xs">{user.email}</span>
									</div>
								</div>
							</DropdownMenuLabel>
							<DropdownMenuSeparator />
							<DropdownMenuGroup>
								<DropdownMenuItem onClick={() => handleMenuClick("upgrade")}>
									<Sparkles />
									升级到专业版
								</DropdownMenuItem>
							</DropdownMenuGroup>
							<DropdownMenuSeparator />
							<DropdownMenuGroup>
								<DropdownMenuItem onClick={() => handleMenuClick("account")}>
									<BadgeCheck />
									账户设置
								</DropdownMenuItem>
								<DropdownMenuItem onClick={() => handleMenuClick("billing")}>
									<CreditCard />
									账单管理
								</DropdownMenuItem>
								<DropdownMenuItem onClick={() => handleMenuClick("notifications")}>
									<Bell />
									通知设置
								</DropdownMenuItem>
							</DropdownMenuGroup>
							<DropdownMenuSeparator />
							<DropdownMenuItem
								onClick={() => setShowLogoutDialog(true)}
								className="text-destructive focus:text-destructive"
							>
								<LogOut />
								退出登录
							</DropdownMenuItem>
						</DropdownMenuContent>
					</DropdownMenu>
				</SidebarMenuItem>
			</SidebarMenu>

			{/* 登出确认对话框 */}
			<Dialog open={showLogoutDialog} onOpenChange={setShowLogoutDialog}>
				<DialogContent>
					<DialogHeader>
						<DialogTitle>确认退出</DialogTitle>
						<DialogDescription>
							您确定要退出当前账户吗？退出后您需要重新登录才能访问您的账户。
						</DialogDescription>
					</DialogHeader>
					<DialogFooter>
						<Button variant="outline" onClick={() => setShowLogoutDialog(false)}>
							取消
						</Button>
						<Button variant="destructive" onClick={handleLogoutConfirm}>
							确认退出
						</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>
		</>
	)
}
