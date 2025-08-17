import { UserAvatar } from "@/components/app-sidebar/nav-user"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export function AvatarTest() {
	// 测试用例
	const testCases = [
		{
			title: "无头像无用户名（显示默认图标）",
			description: "没有提供 avatar 字段, 用户名为空字符串",
			user: {
				name: "",
				email: "zhangsan@example.com",
			},
		},
		{
			title: "有效头像 URL",
			description: "提供真实可用的头像地址",
			user: {
				name: "李四",
				email: "lisi@example.com",
				avatar: "https://github.com/shadcn.png",
			},
		},
		{
			title: "无效头像 URL",
			description: "提供错误的头像地址（加载失败）",
			user: {
				name: "王五",
				email: "wangwu@example.com",
				avatar: "https://an-invalid-url-that-does-not-exist.com/avatar.jpg",
			},
		},
		{
			title: "空字符串头像",
			description: "avatar 字段为空字符串",
			user: {
				name: "赵六",
				email: "zhaoliu@example.com",
				avatar: "",
			},
		},
		{
			title: "长名字测试",
			description: "测试长名字的显示效果",
			user: {
				name: "这是一个非常长的用户名用于测试",
				email: "longname@example.com",
			},
		},
		{
			title: "加载缓慢的头像",
			description: "模拟网络缓慢的情况",
			user: {
				name: "测试用户",
				email: "test@example.com",
				avatar: `https://picsum.photos/200?random=${Math.random()}`,
			},
		},
		{
			title: "包含 Emoji 的用户名",
			description: "测试用户名包含表情符号的显示效果",
			user: {
				name: "😭前端开发者",
				email: "frontend@example.com",
			},
		},
		{
			title: "Emoji 在中间的用户名",
			description: "测试用户名包含表情符号的显示效果",
			user: {
				name: "前😭端开发者",
				email: "frontend@example.com",
			},
		},
		{
			title: "纯 Emoji 用户名",
			description: "用户名完全由表情符号组成",
			user: {
				name: "🎨🎯",
				email: "emoji@example.com",
			},
		},
	]

	return (
		<div className="space-y-6">
			<div>
				<h1 className="text-3xl font-bold tracking-tight">用户头像测试</h1>
				<p className="text-muted-foreground">测试各种头像显示场景</p>
			</div>

			<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
				{testCases.map((testCase) => (
					<Card key={testCase.title}>
						<CardHeader>
							<CardTitle className="text-base">{testCase.title}</CardTitle>
							<CardDescription className="text-sm">{testCase.description}</CardDescription>
						</CardHeader>
						<CardContent>
							<div className="flex items-center space-x-4">
								<UserAvatar user={testCase.user} className="h-12 w-12 rounded-lg" />
								<div className="space-y-1">
									<p className="text-sm font-medium">{testCase.user.name}</p>
									<p className="text-xs text-muted-foreground">{testCase.user.email}</p>
									{testCase.user.avatar !== undefined && (
										<p className="text-xs text-muted-foreground">
											avatar: {testCase.user.avatar || '""'}
										</p>
									)}
								</div>
							</div>
						</CardContent>
					</Card>
				))}
			</div>

			<Card>
				<CardHeader>
					<CardTitle>实现说明</CardTitle>
				</CardHeader>
				<CardContent className="space-y-2 text-sm">
					<p>• avatar 字段现在是可选的（avatar?: string）</p>
					<p>• 优先级：有效的 avatar URL → 用户名前两字 → 默认 User 图标</p>
					<p>• 利用 Radix UI AvatarFallback 的 delayMs 特性处理加载状态</p>
					<p>• 用户名前两字支持中文和 Emoji（如"张三"、"🚀前"）</p>
				</CardContent>
			</Card>
		</div>
	)
}
