import {
	ArrowUpDown,
	Download,
	Edit,
	Eye,
	Filter,
	MoreHorizontal,
	Search,
	Trash2,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import {
	Table,
	TableBody,
	TableCaption,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table"

// 模拟数据
const data = [
	{
		id: "INV001",
		status: "已支付",
		email: "ken99@yahoo.com",
		amount: 316.0,
		date: "2024-01-15",
	},
	{
		id: "INV002",
		status: "待处理",
		email: "abe45@gmail.com",
		amount: 242.0,
		date: "2024-01-14",
	},
	{
		id: "INV003",
		status: "未支付",
		email: "monserrat44@gmail.com",
		amount: 837.0,
		date: "2024-01-13",
	},
	{
		id: "INV004",
		status: "已支付",
		email: "silas22@gmail.com",
		amount: 874.0,
		date: "2024-01-12",
	},
	{
		id: "INV005",
		status: "已支付",
		email: "carmella@hotmail.com",
		amount: 721.0,
		date: "2024-01-11",
	},
]

export function DataTable() {
	return (
		<div className="space-y-4">
			{/* 页面标题 */}
			<div className="flex items-center justify-between">
				<h2 className="text-3xl font-bold tracking-tight">高级数据表格</h2>
			</div>

			{/* 工具栏 */}
			<div className="flex items-center justify-between">
				<div className="flex items-center space-x-2">
					<div className="relative">
						<Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
						<Input placeholder="搜索..." className="pl-8 w-[250px]" />
					</div>
					<Button variant="outline" size="sm">
						<Filter className="mr-2 h-4 w-4" />
						筛选
					</Button>
				</div>
				<div className="flex items-center space-x-2">
					<Button variant="outline" size="sm">
						<Download className="mr-2 h-4 w-4" />
						导出
					</Button>
					<Button size="sm">添加新记录</Button>
				</div>
			</div>

			{/* 数据表格 */}
			<div className="rounded-md border">
				<Table>
					<TableCaption>最近的交易记录列表</TableCaption>
					<TableHeader>
						<TableRow>
							<TableHead className="w-[50px]">
								<Checkbox />
							</TableHead>
							<TableHead>
								<Button variant="ghost" className="p-0 h-auto font-medium">
									订单号
									<ArrowUpDown className="ml-2 h-4 w-4" />
								</Button>
							</TableHead>
							<TableHead>状态</TableHead>
							<TableHead>
								<Button variant="ghost" className="p-0 h-auto font-medium">
									邮箱
									<ArrowUpDown className="ml-2 h-4 w-4" />
								</Button>
							</TableHead>
							<TableHead>
								<Button variant="ghost" className="p-0 h-auto font-medium">
									金额
									<ArrowUpDown className="ml-2 h-4 w-4" />
								</Button>
							</TableHead>
							<TableHead>
								<Button variant="ghost" className="p-0 h-auto font-medium">
									日期
									<ArrowUpDown className="ml-2 h-4 w-4" />
								</Button>
							</TableHead>
							<TableHead className="text-right">操作</TableHead>
						</TableRow>
					</TableHeader>
					<TableBody>
						{data.map((row) => (
							<TableRow key={row.id}>
								<TableCell>
									<Checkbox />
								</TableCell>
								<TableCell className="font-medium">{row.id}</TableCell>
								<TableCell>
									<Badge
										variant={
											row.status === "已支付"
												? "default"
												: row.status === "待处理"
													? "secondary"
													: "destructive"
										}
									>
										{row.status}
									</Badge>
								</TableCell>
								<TableCell>{row.email}</TableCell>
								<TableCell>¥{row.amount.toFixed(2)}</TableCell>
								<TableCell>{row.date}</TableCell>
								<TableCell className="text-right">
									<DropdownMenu>
										<DropdownMenuTrigger asChild>
											<Button variant="ghost" className="h-8 w-8 p-0">
												<span className="sr-only">打开菜单</span>
												<MoreHorizontal className="h-4 w-4" />
											</Button>
										</DropdownMenuTrigger>
										<DropdownMenuContent align="end">
											<DropdownMenuLabel>操作</DropdownMenuLabel>
											<DropdownMenuItem>
												<Eye className="mr-2 h-4 w-4" />
												查看详情
											</DropdownMenuItem>
											<DropdownMenuItem>
												<Edit className="mr-2 h-4 w-4" />
												编辑
											</DropdownMenuItem>
											<DropdownMenuSeparator />
											<DropdownMenuItem className="text-red-600">
												<Trash2 className="mr-2 h-4 w-4" />
												删除
											</DropdownMenuItem>
										</DropdownMenuContent>
									</DropdownMenu>
								</TableCell>
							</TableRow>
						))}
					</TableBody>
				</Table>
			</div>

			{/* 分页 */}
			<div className="flex items-center justify-between">
				<p className="text-sm text-muted-foreground">
					显示 <strong>1-5</strong> 条，共 <strong>100</strong> 条记录
				</p>
				<div className="flex items-center space-x-2">
					<Button variant="outline" size="sm" disabled>
						上一页
					</Button>
					<Button variant="outline" size="sm">
						下一页
					</Button>
				</div>
			</div>
		</div>
	)
}
