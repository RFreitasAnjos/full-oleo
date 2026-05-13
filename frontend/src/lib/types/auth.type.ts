export interface AuthUser {
	id: string
	name: string
	email: string
	role: string
	avatarUrl?: string
}

export interface LoginDto {
	email: string
	password: string
}

export interface RegisterDto {
	name: string
	email: string
	password: string
	passwordConfirm: string
}

export interface AuthResponse {
	accessToken: string
	user: AuthUser
}

export interface Session {
	user: AuthUser | null
	isAuthenticated: boolean
}
