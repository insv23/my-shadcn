"use client"

import { ChevronRight, type LucideIcon } from "lucide-react"

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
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
} from "@/components/ui/sidebar"
import { SmartLink } from "@/components/ui/smart-link"

export function NavPrimary({
	items,
}: {
	items: {
		title: string
		url: string
		icon: LucideIcon
		isActive?: boolean
		items?: {
			title: string
			url: string
		}[]
	}[]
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
										<SmartLink to={item.url}>
											<item.icon />
											<span>{item.title}</span>
										</SmartLink>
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
													<SidebarMenuSubButton asChild>
														<SmartLink
															to={subItem.url}
															className={({ isActive }) =>
																isActive ? "bg-sidebar-accent text-sidebar-accent-foreground" : ""
															}
														>
															<span>{subItem.title}</span>
														</SmartLink>
													</SidebarMenuSubButton>
												</SidebarMenuSubItem>
											))}
										</SidebarMenuSub>
									</CollapsibleContent>
								</>
							) : (
								// 无子菜单的情况
								<SidebarMenuButton asChild tooltip={item.title}>
									<SmartLink
										to={item.url}
										className={({ isActive }) =>
											isActive ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium" : ""
										}
									>
										<item.icon />
										<span>{item.title}</span>
									</SmartLink>
								</SidebarMenuButton>
							)}
						</SidebarMenuItem>
					</Collapsible>
				))}
			</SidebarMenu>
		</SidebarGroup>
	)
}
