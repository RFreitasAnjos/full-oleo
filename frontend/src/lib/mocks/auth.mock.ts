import type { AuthUser } from '$lib/types/auth.type'

export const authUserMock: AuthUser = {
	id: '1',
	name: 'Ana Souza',
	email: 'ana.souza@example.com',
	role: 'admin',
	avatarUrl: undefined
}

export const mockCredentials = {
	email: 'ana.souza@example.com',
	password: 'password123'
}
