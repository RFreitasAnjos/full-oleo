import { authUserMock, mockCredentials } from '$lib/mocks/auth.mock'
import type { AuthResponse, LoginDto, RegisterDto } from '$lib/types/auth.type'

export async function login(dto: LoginDto): Promise<AuthResponse> {
	await new Promise((resolve) => setTimeout(resolve, 600))

	if (dto.email !== mockCredentials.email || dto.password !== mockCredentials.password) {
		throw new Error('Credenciais inválidas')
	}

	return {
		accessToken: 'mock-access-token-12345',
		user: authUserMock
	}
}

export async function register(dto: RegisterDto): Promise<AuthResponse> {
	await new Promise((resolve) => setTimeout(resolve, 700))

	if (dto.password !== dto.passwordConfirm) {
		throw new Error('As senhas não coincidem')
	}

	return {
		accessToken: 'mock-access-token-new',
		user: {
			id: String(Date.now()),
			name: dto.name,
			email: dto.email,
			role: 'member'
		}
	}
}

export async function logout(): Promise<void> {
	await new Promise((resolve) => setTimeout(resolve, 200))
}
