import {
	AlertCircle,
	CheckCircle2,
	Clock,
	Cpu,
	HardDrive,
	MemoryStick,
	Server,
	XCircle,
} from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

export function MonitoringDashboard() {
	return (
		<div className="space-y-4">
			{/* 页面标题 */}
			<div className="flex items-center justify-between">
				<h2 className="text-3xl font-bold tracking-tight">系统监控面板</h2>
				<Badge variant="outline" className="text-sm">
					<Clock className="mr-1 h-3 w-3" />
					实时更新
				</Badge>
			</div>

			{/* 系统状态警报 */}
			<Alert>
				<CheckCircle2 className="h-4 w-4" />
				<AlertTitle>系统状态</AlertTitle>
				<AlertDescription>所有服务运行正常，无异常检测。</AlertDescription>
			</Alert>

			{/* 服务状态网格 */}
			<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
				<Card>
					<CardHeader className="pb-3">
						<CardTitle className="text-sm font-medium">
							<Server className="mr-2 h-4 w-4 inline" />
							Web 服务器
						</CardTitle>
					</CardHeader>
					<CardContent>
						<div className="flex items-center justify-between">
							<Badge className="bg-green-500">运行中</Badge>
							<span className="text-sm text-muted-foreground">99.9%</span>
						</div>
						<Progress value={99.9} className="mt-2" />
					</CardContent>
				</Card>

				<Card>
					<CardHeader className="pb-3">
						<CardTitle className="text-sm font-medium">
							<HardDrive className="mr-2 h-4 w-4 inline" />
							数据库
						</CardTitle>
					</CardHeader>
					<CardContent>
						<div className="flex items-center justify-between">
							<Badge className="bg-green-500">运行中</Badge>
							<span className="text-sm text-muted-foreground">98.5%</span>
						</div>
						<Progress value={98.5} className="mt-2" />
					</CardContent>
				</Card>

				<Card>
					<CardHeader className="pb-3">
						<CardTitle className="text-sm font-medium">
							<Cpu className="mr-2 h-4 w-4 inline" />
							API 服务
						</CardTitle>
					</CardHeader>
					<CardContent>
						<div className="flex items-center justify-between">
							<Badge className="bg-yellow-500">警告</Badge>
							<span className="text-sm text-muted-foreground">95.2%</span>
						</div>
						<Progress value={95.2} className="mt-2" />
					</CardContent>
				</Card>

				<Card>
					<CardHeader className="pb-3">
						<CardTitle className="text-sm font-medium">
							<MemoryStick className="mr-2 h-4 w-4 inline" />
							缓存服务
						</CardTitle>
					</CardHeader>
					<CardContent>
						<div className="flex items-center justify-between">
							<Badge className="bg-green-500">运行中</Badge>
							<span className="text-sm text-muted-foreground">100%</span>
						</div>
						<Progress value={100} className="mt-2" />
					</CardContent>
				</Card>
			</div>

			{/* 性能指标 */}
			<div className="grid gap-4 md:grid-cols-2">
				<Card>
					<CardHeader>
						<CardTitle>CPU 使用率</CardTitle>
						<CardDescription>过去24小时的CPU使用情况</CardDescription>
					</CardHeader>
					<CardContent>
						<div className="space-y-3">
							<div className="flex items-center justify-between">
								<span className="text-sm">当前使用率</span>
								<span className="text-2xl font-bold">45%</span>
							</div>
							<Progress value={45} />
							<div className="grid grid-cols-3 gap-2 text-center text-sm">
								<div>
									<p className="text-muted-foreground">最低</p>
									<p className="font-medium">12%</p>
								</div>
								<div>
									<p className="text-muted-foreground">平均</p>
									<p className="font-medium">38%</p>
								</div>
								<div>
									<p className="text-muted-foreground">最高</p>
									<p className="font-medium">78%</p>
								</div>
							</div>
						</div>
					</CardContent>
				</Card>

				<Card>
					<CardHeader>
						<CardTitle>内存使用率</CardTitle>
						<CardDescription>系统内存使用情况</CardDescription>
					</CardHeader>
					<CardContent>
						<div className="space-y-3">
							<div className="flex items-center justify-between">
								<span className="text-sm">当前使用率</span>
								<span className="text-2xl font-bold">68%</span>
							</div>
							<Progress value={68} />
							<div className="grid grid-cols-3 gap-2 text-center text-sm">
								<div>
									<p className="text-muted-foreground">已用</p>
									<p className="font-medium">10.9 GB</p>
								</div>
								<div>
									<p className="text-muted-foreground">可用</p>
									<p className="font-medium">5.1 GB</p>
								</div>
								<div>
									<p className="text-muted-foreground">总计</p>
									<p className="font-medium">16 GB</p>
								</div>
							</div>
						</div>
					</CardContent>
				</Card>
			</div>

			{/* 最近事件日志 */}
			<Card>
				<CardHeader>
					<CardTitle>最近事件</CardTitle>
					<CardDescription>系统最近的活动和警报</CardDescription>
				</CardHeader>
				<CardContent>
					<div className="space-y-4">
						<div className="flex items-start space-x-4">
							<CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5" />
							<div className="flex-1 space-y-1">
								<p className="text-sm font-medium">数据库备份完成</p>
								<p className="text-sm text-muted-foreground">2分钟前</p>
							</div>
						</div>
						<div className="flex items-start space-x-4">
							<AlertCircle className="h-5 w-5 text-yellow-500 mt-0.5" />
							<div className="flex-1 space-y-1">
								<p className="text-sm font-medium">API 响应时间增加</p>
								<p className="text-sm text-muted-foreground">15分钟前</p>
							</div>
						</div>
						<div className="flex items-start space-x-4">
							<CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5" />
							<div className="flex-1 space-y-1">
								<p className="text-sm font-medium">SSL 证书已更新</p>
								<p className="text-sm text-muted-foreground">1小时前</p>
							</div>
						</div>
						<div className="flex items-start space-x-4">
							<XCircle className="h-5 w-5 text-red-500 mt-0.5" />
							<div className="flex-1 space-y-1">
								<p className="text-sm font-medium">登录尝试失败 (已阻止)</p>
								<p className="text-sm text-muted-foreground">3小时前</p>
							</div>
						</div>
					</div>
				</CardContent>
			</Card>
		</div>
	)
}
