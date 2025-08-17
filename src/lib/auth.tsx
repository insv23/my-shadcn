import consola from "consola"
import { createContext, useCallback, useContext, useEffect, useState } from "react"
import { z } from "zod"
import { env } from "@/lib/env"

const UserSchema = z.object({
	id: z.string(),
	name: z.string(),
	email: z.email(),
	created: z.iso.datetime(),
	updated: z.iso.datetime(),
	verified: z.boolean(),
	avatar: z.string().optional(),
})
export type User = z.infer<typeof UserSchema>

type AuthState = {
	user: User | null
	token: string | null
	status: "idle" | "loading" | "authenticated" | "unauthenticated"
}

type AuthContextType = AuthState & {
	register: (
		name: string,
		email: string,
		password: string,
	) => Promise<{ user: User; access_token: string }>
	login: (email: string, password: string) => Promise<{ user: User; access_token: string }>
	logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
	const [authState, setAuthState] = useState<AuthState>({
		user: null,
		token: null,
		status: "loading",
	})

	useEffect(() => {
		try {
			const storedToken = localStorage.getItem("authToken")
			const storedUser = localStorage.getItem("authUser")

			if (storedToken && storedUser) {
				const user = UserSchema.parse(JSON.parse(storedUser))
				setAuthState({
					token: storedToken,
					user: user,
					status: "authenticated",
				})
			} else {
				setAuthState((s) => ({ ...s, status: "unauthenticated" }))
			}
		} catch (error) {
			consola.error("AuthProvider error: ", error)
			localStorage.removeItem("authToken")
			localStorage.removeItem("authUser")
			setAuthState((s) => ({ ...s, status: "unauthenticated" }))
		}
	}, [])

	const _handleAuthSuccess = useCallback((data: { user: User; access_token: string }) => {
		const { user, access_token } = data
		localStorage.setItem("authToken", access_token)
		localStorage.setItem("authUser", JSON.stringify(user))
		setAuthState({ user, token: access_token, status: "authenticated" })
		return data
	}, [])

	const register = useCallback(
		async (name: string, email: string, password: string) => {
			const res = await fetch(`${env.VITE_AUTH_API_URL}/auth/register`, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					name,
					email,
					password,
					password_confirm: password,
					email_visibility: true,
				}),
			})
			const data = await res.json()
			if (!res.ok) throw new Error(data.detail || "注册失败")
			return _handleAuthSuccess(data)
		},
		[_handleAuthSuccess],
	)

	const login = useCallback(
		async (email: string, password: string) => {
			const res = await fetch(`${env.VITE_AUTH_API_URL}/auth/login`, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ email, password }),
			})
			const data = await res.json()
			if (!res.ok) throw new Error(data.detail || "登录失败")
			return _handleAuthSuccess(data)
		},
		[_handleAuthSuccess],
	)

	const logout = useCallback(() => {
		localStorage.removeItem("authToken")
		localStorage.removeItem("authUser")
		setAuthState({ user: null, token: null, status: "unauthenticated" })
	}, [])

	const value = { ...authState, register, login, logout }

	return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
	const context = useContext(AuthContext)
	if (context === undefined) {
		throw new Error("useAuth 必须在 AuthProvider 内部使用")
	}
	return context
}
