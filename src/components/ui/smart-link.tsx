import { type ComponentPropsWithoutRef, forwardRef } from "react"
import { NavLink, type NavLinkProps } from "react-router-dom"
import { cn } from "@/lib/utils"

type SmartLinkProps = {
	to: string
	children: React.ReactNode
	className?:
		| string
		| ((props: { isActive: boolean; isPending: boolean; isTransitioning: boolean }) => string)
} & Omit<ComponentPropsWithoutRef<"a">, "href" | "className"> &
	Partial<
		Pick<
			NavLinkProps,
			| "end"
			| "caseSensitive"
			| "replace"
			| "state"
			| "preventScrollReset"
			| "relative"
			| "viewTransition"
		>
	>

export const SmartLink = forwardRef<HTMLAnchorElement, SmartLinkProps>(
	({ to, children, className, ...props }, ref) => {
		// 外部链接：以 http:// 或 https:// 或 // 开头
		if (to.startsWith("http://") || to.startsWith("https://") || to.startsWith("//")) {
			const finalClassName =
				typeof className === "function"
					? className({ isActive: false, isPending: false, isTransitioning: false })
					: className

			return (
				<a
					href={to}
					target="_blank"
					rel="noopener noreferrer"
					className={cn(finalClassName)}
					ref={ref}
					{...props}
				>
					{children}
				</a>
			)
		}

		// 锚点链接：以 # 开头
		if (to.startsWith("#")) {
			const finalClassName =
				typeof className === "function"
					? className({ isActive: false, isPending: false, isTransitioning: false })
					: className

			return (
				<a href={to} className={cn(finalClassName)} ref={ref} {...props}>
					{children}
				</a>
			)
		}

		// 内部路由：使用 React Router 的 NavLink
		// NavLink 支持函数式 className 来处理 active 状态
		return (
			<NavLink to={to} className={className as NavLinkProps["className"]} ref={ref} {...props}>
				{children}
			</NavLink>
		)
	},
)

SmartLink.displayName = "SmartLink"
