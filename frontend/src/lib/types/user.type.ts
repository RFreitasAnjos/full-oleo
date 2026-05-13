export interface User {
	id: string
	name: string
	email: string
	role: UserRole
	status: UserStatus
	avatarUrl?: string
	createdAt: string
	updatedAt: string
}

export type UserRole = 'admin' | 'manager' | 'member'

export type UserStatus = 'active' | 'inactive' | 'pending'

export interface CreateUserDto {
	name: string
	email: string
	role: UserRole
}

export interface UpdateUserDto {
	name?: string
	email?: string
	role?: UserRole
	status?: UserStatus
}
