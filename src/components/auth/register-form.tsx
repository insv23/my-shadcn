import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { EmailInput } from "@/components/ui/email-input"
import { Label } from "@/components/ui/label"
import { NameInput } from "@/components/ui/name-input"
import { PasswordInputConfirm } from "@/components/ui/password-input-confirm"
import { PasswordInputWithStrength } from "@/components/ui/password-input-with-strength"
import { TermsCheckbox } from "@/components/ui/terms-checkbox"
import { useAuth } from "@/lib/auth"
import { cn } from "@/lib/utils"
import { useCallback, useId, useState } from "react"
import { toast } from "sonner"

export function RegisterForm({ className, ...props }: React.ComponentProps<"div">) {
	const { register } = useAuth()

	// Generate unique IDs for form fields
	const nameId = useId()
	const emailId = useId()
	const passwordId = useId()
	const confirmPasswordId = useId()
	const termsId = useId()

	// Form data
	const [formData, setFormData] = useState({
		email: "",
		name: "",
		password: "",
	})

	// Form validation states
	const [validationState, setValidationState] = useState({
		emailValid: false,
		nameValid: false,
		nameFocused: false,
		passwordScore: 0,
		passwordsMatch: false,
		termsAccepted: false,
	})

	const [isSubmitting, setIsSubmitting] = useState(false)

	// Destructure for easier access
	const { email, name, password } = formData
	const { emailValid, nameValid, nameFocused, passwordScore, passwordsMatch, termsAccepted } =
		validationState

	// Calculate if form is valid
	const isFormValid =
		nameValid && emailValid && passwordScore >= 2 && passwordsMatch && termsAccepted

	// Input change handlers
	const handleNameChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
		setFormData((prev) => ({ ...prev, name: e.target.value }))
	}, [])

	const handleEmailChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
		setFormData((prev) => ({ ...prev, email: e.target.value }))
	}, [])

	const handlePasswordChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
		setFormData((prev) => ({ ...prev, password: e.target.value }))
	}, [])

	// Validation change handlers
	const handleNameValidationChange = useCallback((isValid: boolean) => {
		setValidationState((prev) => ({ ...prev, nameValid: isValid }))
	}, [])

	const handleNameFocus = useCallback(() => {
		setValidationState((prev) => ({ ...prev, nameFocused: true }))
	}, [])

	const handleEmailValidationChange = useCallback((isValid: boolean) => {
		setValidationState((prev) => ({ ...prev, emailValid: isValid }))
	}, [])

	const handlePasswordStrengthChange = useCallback((score: number) => {
		setValidationState((prev) => ({ ...prev, passwordScore: score }))
	}, [])

	const handlePasswordsMatchChange = useCallback((match: boolean) => {
		setValidationState((prev) => ({ ...prev, passwordsMatch: match }))
	}, [])

	const handleTermsChange = useCallback((checked: boolean) => {
		setValidationState((prev) => ({ ...prev, termsAccepted: checked }))
	}, [])

	const handleSubmit = useCallback(
		async (e: React.FormEvent) => {
			e.preventDefault()
			if (!isFormValid) return

			setIsSubmitting(true)
			try {
				await register(name, email, password)
				toast.success("注册成功！您现在已登录。")
			} catch (error) {
				const errorMessage = error instanceof Error ? error.message : "发生未知错误"
				toast.error(`注册失败: ${errorMessage}`)
			} finally {
				setIsSubmitting(false)
			}
		},
		[register, name, email, password, isFormValid],
	)

	return (
		<div className={cn("flex flex-col gap-6", className)} {...props}>
			<Card>
				<CardHeader>
					<CardTitle>Create your account</CardTitle>
					<CardDescription>Sign up with your email address</CardDescription>
				</CardHeader>
				<CardContent>
					<form onSubmit={handleSubmit} className="space-y-4">
						<div className="flex flex-col gap-6">
							<div className="grid gap-3">
								<Label htmlFor={nameId}>Name</Label>
								<NameInput
									id={nameId}
									name="name"
									value={name}
									onChange={handleNameChange}
									onValidationChange={handleNameValidationChange}
									onFocus={handleNameFocus}
									focused={nameFocused}
									required
								/>
							</div>
							<div className="grid gap-3">
								<Label htmlFor={emailId}>Email</Label>
								<EmailInput
									id={emailId}
									name="email"
									placeholder="m@example.com"
									autoComplete="email"
									required
									onValidationChange={handleEmailValidationChange}
									onChange={handleEmailChange}
								/>
							</div>
							<div className="grid gap-3">
								<Label htmlFor={passwordId}>Password</Label>
								<PasswordInputWithStrength
									id={passwordId}
									name="password"
									showStrengthIndicator={true}
									value={password}
									onChange={handlePasswordChange}
									onStrengthChange={handlePasswordStrengthChange}
									autoComplete="new-password"
									required
								/>
							</div>
							<div className="grid gap-3">
								<Label htmlFor={confirmPasswordId}>Confirm Password</Label>
								<PasswordInputConfirm
									id={confirmPasswordId}
									name="confirmPassword"
									password={password}
									onValidationChange={handlePasswordsMatchChange}
									autoComplete="new-password"
									required
								/>
							</div>

							<TermsCheckbox
								id={termsId}
								name="terms"
								checked={termsAccepted}
								onCheckedChange={handleTermsChange}
							/>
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
								aria-label={
									!isFormValid && !isSubmitting
										? !nameValid
											? "Cannot submit: Please enter a valid name (at least 2 characters)"
											: !emailValid
												? "Cannot submit: Please enter a valid email address"
												: passwordScore < 2
													? "Cannot submit: Password must be stronger (at least 'Good')"
													: !passwordsMatch
														? "Cannot submit: Passwords do not match"
														: !termsAccepted
															? "Cannot submit: Please accept the terms and conditions"
															: "Cannot submit: Please complete the form"
										: isSubmitting
											? "Creating account, please wait"
											: "Submit registration form"
								}
							>
								{isSubmitting
									? "Creating Account..."
									: isFormValid
										? "Create Account"
										: "Complete the form above"}
							</Button>
						</div>
					</form>

					<div className="mt-4 text-center text-sm">
						Already have an account?{" "}
						<a href="/login" className="underline underline-offset-4 hover:text-primary">
							Sign in
						</a>
					</div>
				</CardContent>
			</Card>
		</div>
	)
}
