"use client"

import type * as React from "react"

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
} from "@/components/ui/sidebar"
import { SmartLink } from "@/components/ui/smart-link"
import { useAuth } from "@/lib/auth"
import { NavAuxiliary } from "./nav-auxiliary"
import { NavPrimary } from "./nav-primary"
import { NavQuickAccess } from "./nav-quick-access"
import { NavUser } from "./nav-user"
import { navigationData } from "./navigation-config"

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
	const { open, isMobile } = useSidebar()
	const { user } = useAuth()
	const { appInfo } = navigationData
	const AppIcon = appInfo.icon

	return (
		<Sidebar variant="inset" {...props}>
			<SidebarHeader>
				<div className="flex items-center justify-between">
					<SidebarMenu className="flex-1">
						<SidebarMenuItem>
							<SidebarMenuButton size="lg" asChild>
								<SmartLink to={appInfo.url}>
									<div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
										<AppIcon className="size-4" />
									</div>
									<div className="grid flex-1 text-left text-sm leading-tight">
										<span className="truncate font-medium">{appInfo.name}</span>
										<span className="truncate text-xs">{appInfo.version}</span>
									</div>
								</SmartLink>
							</SidebarMenuButton>
						</SidebarMenuItem>
					</SidebarMenu>
					{/* 侧边栏内触发器(用于收起) - 仅在桌面端展开时显示, 因为移动端是 sheet, 点击旁边区域就能收起 */}
					{!isMobile && open && <SidebarTrigger className="mr-2" />}
				</div>
			</SidebarHeader>

			<SidebarContent>
				<NavPrimary items={navigationData.navMain} />
				<NavQuickAccess items={navigationData.quickAccess} />
				<NavAuxiliary items={navigationData.auxiliary} className="mt-auto" />
			</SidebarContent>

			<SidebarFooter>
				<NavUser user={user} />
			</SidebarFooter>
		</Sidebar>
	)
}
