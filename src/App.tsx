import { Outlet } from "react-router-dom"

import { AppSidebar } from "@/components/app-sidebar"
import { navigationData } from "@/components/app-sidebar/navigation-config"
import { SidebarInset, SidebarProvider, SidebarTrigger, useSidebar } from "@/components/ui/sidebar"

function MainContent() {
	const { open, isMobile } = useSidebar()
	// 主内容区触发器显示条件：移动端始终显示，或桌面端收起时显示
	const showTrigger = !(!isMobile && open)
	const { appInfo } = navigationData

	return (
		<SidebarInset>
			<header className="flex h-14 items-center gap-2 border-b px-4">
				{showTrigger && (
					<SidebarTrigger className="size-9 rounded-lg hover:bg-accent hover:text-accent-foreground transition-colors" />
				)}
				<div className="flex-1">
					<h1 className="text-lg font-semibold">{appInfo.name}</h1>
				</div>
			</header>
			<main className="flex-1 p-6">
				{/* 路由出口 */}
				<Outlet />
			</main>
		</SidebarInset>
	)
}

function App() {
	return (
		<SidebarProvider>
			<AppSidebar />
			<MainContent />
		</SidebarProvider>
	)
}

export default App
