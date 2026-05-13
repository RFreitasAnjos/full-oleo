import { describe, it, expect, beforeEach } from 'vitest'
import { get } from 'svelte/store'
import { authStore, currentUser, isAuthenticated } from '$lib/stores/auth.store'
import type { AuthUser } from '$lib/types/auth.type'

const mockUser: AuthUser = {
	id: '1',
	name: 'Ana Souza',
	email: 'ana.souza@example.com',
	role: 'admin'
}

describe('auth.store', () => {
	beforeEach(() => {
		authStore.clearUser()
	})

	describe('estado inicial', () => {
		it('deve iniciar sem usuário autenticado', () => {
			expect(get(currentUser)).toBeNull()
		})

		it('deve iniciar com isAuthenticated false', () => {
			expect(get(isAuthenticated)).toBe(false)
		})
	})

	describe('setUser', () => {
		it('deve definir o usuário corretamente', () => {
			authStore.setUser(mockUser)

			expect(get(currentUser)).toEqual(mockUser)
		})

		it('deve marcar como autenticado', () => {
			authStore.setUser(mockUser)

			expect(get(isAuthenticated)).toBe(true)
		})

		it('deve persistir todos os campos do usuário', () => {
			authStore.setUser(mockUser)
			const user = get(currentUser)

			expect(user?.id).toBe('1')
			expect(user?.name).toBe('Ana Souza')
			expect(user?.email).toBe('ana.souza@example.com')
			expect(user?.role).toBe('admin')
		})
	})

	describe('clearUser', () => {
		it('deve remover o usuário', () => {
			authStore.setUser(mockUser)
			authStore.clearUser()

			expect(get(currentUser)).toBeNull()
		})

		it('deve marcar como não autenticado', () => {
			authStore.setUser(mockUser)
			authStore.clearUser()

			expect(get(isAuthenticated)).toBe(false)
		})
	})

	describe('updateUser', () => {
		it('deve atualizar o nome do usuário', () => {
			authStore.setUser(mockUser)
			authStore.updateUser({ name: 'Ana Lima' })

			expect(get(currentUser)?.name).toBe('Ana Lima')
		})

		it('deve manter campos não alterados', () => {
			authStore.setUser(mockUser)
			authStore.updateUser({ name: 'Ana Lima' })

			expect(get(currentUser)?.email).toBe('ana.souza@example.com')
			expect(get(currentUser)?.role).toBe('admin')
		})

		it('deve atualizar múltiplos campos simultaneamente', () => {
			authStore.setUser(mockUser)
			authStore.updateUser({ name: 'Nova', email: 'nova@test.com' })

			expect(get(currentUser)?.name).toBe('Nova')
			expect(get(currentUser)?.email).toBe('nova@test.com')
		})

		it('não deve alterar estado se não há usuário logado', () => {
			authStore.updateUser({ name: 'Qualquer' })

			expect(get(currentUser)).toBeNull()
			expect(get(isAuthenticated)).toBe(false)
		})
	})

	describe('derived stores', () => {
		it('currentUser deve refletir mudanças no store', () => {
			expect(get(currentUser)).toBeNull()

			authStore.setUser(mockUser)
			expect(get(currentUser)).toEqual(mockUser)

			authStore.clearUser()
			expect(get(currentUser)).toBeNull()
		})

		it('isAuthenticated deve refletir estado de autenticação', () => {
			expect(get(isAuthenticated)).toBe(false)

			authStore.setUser(mockUser)
			expect(get(isAuthenticated)).toBe(true)

			authStore.clearUser()
			expect(get(isAuthenticated)).toBe(false)
		})
	})
})
