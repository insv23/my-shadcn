export const PlaceholderPage = ({ title }: { title: string }) => (
	<div className="space-y-4">
		<h1 className="text-2xl font-bold">{title}</h1>
		<p className="text-muted-foreground">这是 {title} 的展示页面。组件实现即将添加。</p>
	</div>
)
