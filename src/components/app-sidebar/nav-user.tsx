"use client"

import { BadgeCheck, Bell, ChevronsUpDown, CreditCard, LogOut, Sparkles, User } from "lucide-react"
import { useState } from "react"

import { LogoutConfirmDialog } from "@/components/auth/logout-confirm-dialog"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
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
		// 例如：'😭前端'.slice(0, 2) → '😭' (丢失"前")
		//      '前😭端'.slice(0, 2) → '前�' (emoji 被截断显示乱码)
		// 扩展运算符能正确识别 Unicode 字符边界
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
		avatar?: string // 现在是可选的
	} | null
}) {
	const { isMobile } = useSidebar()
	const [showLogoutDialog, setShowLogoutDialog] = useState(false)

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

	// 已登录状态：显示用户信息和下拉菜单
	return (
		<SidebarMenu>
			<SidebarMenuItem>
				<DropdownMenu>
					<DropdownMenuTrigger asChild>
						<SidebarMenuButton
							size="lg"
							className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
						>
							<UserAvatar user={user} className="h-8 w-8 rounded-lg" />
							<div className="flex flex-1 items-center text-left text-sm">
								<span className="truncate font-medium">{user.name}</span>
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
						<DropdownMenuItem
							onSelect={(e) => {
								e.preventDefault()
								setShowLogoutDialog(true)
							}}
						>
							<LogOut />
							退出登录
						</DropdownMenuItem>
					</DropdownMenuContent>
				</DropdownMenu>

				<LogoutConfirmDialog open={showLogoutDialog} onOpenChange={setShowLogoutDialog} />
			</SidebarMenuItem>
		</SidebarMenu>
	)
}
