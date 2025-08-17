import { Button } from "@/components/ui/button"
import { ResponsiveDialog } from "@/components/ui/responsive-dialog"
import { useAuth } from "@/lib/auth"
import { LogOut } from "lucide-react"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { toast } from "sonner"

interface LogoutConfirmDialogProps {
	open: boolean
	onOpenChange: (open: boolean) => void
}

export function LogoutConfirmDialog({ open, onOpenChange }: LogoutConfirmDialogProps) {
	const { logout } = useAuth()
	const navigate = useNavigate()
	const [isLoggingOut, setIsLoggingOut] = useState(false)

	const handleLogout = async () => {
		setIsLoggingOut(true)
		try {
			// 执行登出
			logout()

			// 关闭对话框
			onOpenChange(false)

			// 显示成功消息
			toast.success("已成功退出登录")

			// 导航到登录页
			navigate("/login")
		} catch (error) {
			toast.error("退出登录失败，请重试")
			console.error("Logout error:", error)
		} finally {
			setIsLoggingOut(false)
		}
	}

	return (
		<ResponsiveDialog
			open={open}
			onOpenChange={onOpenChange}
			title="确认退出"
			description="您确定要退出登录吗？"
		>
			<div className="flex flex-col gap-4 py-4">
				<div className="flex items-center gap-3 text-muted-foreground">
					<LogOut className="h-5 w-5" />
					<p className="text-sm">退出后需要重新登录才能访问您的账户。</p>
				</div>

				<div className="flex gap-3 justify-end">
					<Button variant="outline" onClick={() => onOpenChange(false)} disabled={isLoggingOut}>
						取消
					</Button>
					<Button variant="destructive" onClick={handleLogout} disabled={isLoggingOut}>
						{isLoggingOut ? "退出中..." : "确认退出"}
					</Button>
				</div>
			</div>
		</ResponsiveDialog>
	)
}
