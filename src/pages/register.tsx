import { RegisterForm } from "@/components/auth/register-form"
import { useAuth } from "@/lib/auth"
import { Navigate } from "react-router-dom"

export default function RegisterPage() {
	const { user, status } = useAuth()

	// If user is already logged in, redirect to home
	if (status === "authenticated" && user) {
		return <Navigate to="/" replace />
	}

	return (
		<div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
			<div className="w-full max-w-sm">
				<RegisterForm />
			</div>
		</div>
	)
}
