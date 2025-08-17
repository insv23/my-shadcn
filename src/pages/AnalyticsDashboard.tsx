import { Activity, CreditCard, DollarSign, Download, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export function AnalyticsDashboard() {
	return (
		<div className="space-y-4">
			{/* 页面标题和操作 */}
			<div className="flex items-center justify-between">
				<h2 className="text-3xl font-bold tracking-tight">数据分析仪表板</h2>
				<div className="flex items-center space-x-2">
					<Button variant="outline">选择日期范围</Button>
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
						<CardTitle className="text-sm font-medium">总收入</CardTitle>
						<DollarSign className="h-4 w-4 text-muted-foreground" />
					</CardHeader>
					<CardContent>
						<div className="text-2xl font-bold">¥45,231.89</div>
						<p className="text-xs text-muted-foreground">+20.1% 较上月</p>
					</CardContent>
				</Card>
				<Card>
					<CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
						<CardTitle className="text-sm font-medium">订阅用户</CardTitle>
						<Users className="h-4 w-4 text-muted-foreground" />
					</CardHeader>
					<CardContent>
						<div className="text-2xl font-bold">+2350</div>
						<p className="text-xs text-muted-foreground">+180.1% 较上月</p>
					</CardContent>
				</Card>
				<Card>
					<CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
						<CardTitle className="text-sm font-medium">销售额</CardTitle>
						<CreditCard className="h-4 w-4 text-muted-foreground" />
					</CardHeader>
					<CardContent>
						<div className="text-2xl font-bold">+12,234</div>
						<p className="text-xs text-muted-foreground">+19% 较上月</p>
					</CardContent>
				</Card>
				<Card>
					<CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
						<CardTitle className="text-sm font-medium">活跃用户</CardTitle>
						<Activity className="h-4 w-4 text-muted-foreground" />
					</CardHeader>
					<CardContent>
						<div className="text-2xl font-bold">+573</div>
						<p className="text-xs text-muted-foreground">+201 较昨日</p>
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
								{/* TODO(human): 在这里实现图表组件 - 可以使用 recharts 或其他图表库 */}
								<div className="h-[300px] flex items-center justify-center text-muted-foreground">
									图表区域 - 待实现
								</div>
							</CardContent>
						</Card>
						<Card className="col-span-3">
							<CardHeader>
								<CardTitle>最近销售</CardTitle>
								<CardDescription>本月完成了 265 笔销售</CardDescription>
							</CardHeader>
							<CardContent>
								<RecentSales />
							</CardContent>
						</Card>
					</div>
				</TabsContent>
				<TabsContent value="analytics">
					<Card>
						<CardHeader>
							<CardTitle>分析</CardTitle>
							<CardDescription>详细的数据分析和趋势</CardDescription>
						</CardHeader>
						<CardContent>
							<div className="h-[400px] flex items-center justify-center text-muted-foreground">
								分析内容 - 待实现
							</div>
						</CardContent>
					</Card>
				</TabsContent>
			</Tabs>
		</div>
	)
}

// 最近销售组件
function RecentSales() {
	const sales = [
		{
			name: "张三",
			email: "zhangsan@example.com",
			amount: "+¥1,999.00",
		},
		{
			name: "李四",
			email: "lisi@example.com",
			amount: "+¥39.00",
		},
		{
			name: "王五",
			email: "wangwu@example.com",
			amount: "+¥299.00",
		},
		{
			name: "赵六",
			email: "zhaoliu@example.com",
			amount: "+¥99.00",
		},
		{
			name: "钱七",
			email: "qianqi@example.com",
			amount: "+¥39.00",
		},
	]

	return (
		<div className="space-y-8">
			{sales.map((sale, index) => (
				<div key={index} className="flex items-center">
					<div className="ml-4 space-y-1">
						<p className="text-sm font-medium leading-none">{sale.name}</p>
						<p className="text-sm text-muted-foreground">{sale.email}</p>
					</div>
					<div className="ml-auto font-medium">{sale.amount}</div>
				</div>
			))}
		</div>
	)
}
