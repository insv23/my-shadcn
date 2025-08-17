import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useAuth } from "@/lib/auth"
import { cn } from "@/lib/utils"
import { useCallback, useId, useState } from "react"
import { toast } from "sonner"

export function LoginForm({ className, ...props }: React.ComponentProps<"div">) {
	const { login } = useAuth()
	const emailId = useId()
	const passwordId = useId()

	const [formData, setFormData] = useState({
		email: "",
		password: "",
	})

	const [isSubmitting, setIsSubmitting] = useState(false)

	const { email, password } = formData

	const handleEmailChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
		setFormData((prev) => ({ ...prev, email: e.target.value }))
	}, [])

	const handlePasswordChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
		setFormData((prev) => ({ ...prev, password: e.target.value }))
	}, [])

	const handleSubmit = useCallback(
		async (e: React.FormEvent) => {
			e.preventDefault()
			if (!email || !password) return

			setIsSubmitting(true)
			try {
				await login(email, password)
				toast.success("登录成功！")
			} catch (error) {
				const errorMessage = error instanceof Error ? error.message : "发生未知错误"
				toast.error(`登录失败: ${errorMessage}`)
			} finally {
				setIsSubmitting(false)
			}
		},
		[login, email, password],
	)

	const isFormValid = email.length > 0 && password.length > 0

	return (
		<div className={cn("flex flex-col gap-6", className)} {...props}>
			<Card>
				<CardHeader>
					<CardTitle>Welcome back</CardTitle>
					<CardDescription>Sign in to your account</CardDescription>
				</CardHeader>
				<CardContent>
					<form onSubmit={handleSubmit} className="space-y-4">
						<div className="flex flex-col gap-6">
							<div className="grid gap-3">
								<Label htmlFor={emailId}>Email</Label>
								<Input
									id={emailId}
									name="email"
									type="email"
									placeholder="m@example.com"
									autoComplete="email"
									value={email}
									onChange={handleEmailChange}
									required
								/>
							</div>
							<div className="grid gap-3">
								<div className="flex items-center">
									<Label htmlFor={passwordId}>Password</Label>
									<a
										href="/forgot-password"
										className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
									>
										Forgot your password?
									</a>
								</div>
								<Input
									id={passwordId}
									name="password"
									type="password"
									value={password}
									onChange={handlePasswordChange}
									autoComplete="current-password"
									required
								/>
							</div>
						</div>

						<div className="mt-6">
							<Button
								type="submit"
								className={cn(
									"w-full transition-all",
									isFormValid && !isSubmitting
										? "bg-primary hover:bg-primary/90"
										: "bg-gray-300 cursor-not-allowed text-gray-500",
								)}
								disabled={!isFormValid || isSubmitting}
							>
								{isSubmitting
									? "Signing in..."
									: isFormValid
										? "Sign In"
										: "Enter email and password"}
							</Button>
						</div>
					</form>

					<div className="mt-4 text-center text-sm">
						Don't have an account?{" "}
						<a href="/register" className="underline underline-offset-4 hover:text-primary">
							Sign up
						</a>
					</div>
				</CardContent>
			</Card>
		</div>
	)
}
