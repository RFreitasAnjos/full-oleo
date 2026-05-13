import { describe, it, expect } from 'vitest'
import { login, register, logout } from '$lib/services/auth.service'

describe('auth.service', () => {
	describe('login', () => {
		it('deve retornar token e usuário com credenciais válidas', async () => {
			const result = await login({ email: 'ana.souza@example.com', password: 'password123' })

			expect(result.accessToken).toBeDefined()
			expect(result.accessToken.length).toBeGreaterThan(0)
			expect(result.user.email).toBe('ana.souza@example.com')
			expect(result.user.name).toBe('Ana Souza')
			expect(result.user.role).toBe('admin')
		})

		it('deve lançar erro com e-mail incorreto', async () => {
			await expect(
				login({ email: 'wrong@example.com', password: 'password123' })
			).rejects.toThrow('Credenciais inválidas')
		})

		it('deve lançar erro com senha incorreta', async () => {
			await expect(
				login({ email: 'ana.souza@example.com', password: 'wrongpass' })
			).rejects.toThrow('Credenciais inválidas')
		})

		it('deve lançar erro com ambas as credenciais incorretas', async () => {
			await expect(login({ email: 'x@x.com', password: 'x' })).rejects.toThrow()
		})
	})

	describe('register', () => {
		it('deve retornar novo usuário com dados válidos', async () => {
			const result = await register({
				name: 'João Silva',
				email: 'joao@test.com',
				password: '123456',
				passwordConfirm: '123456'
			})

			expect(result.user.name).toBe('João Silva')
			expect(result.user.email).toBe('joao@test.com')
			expect(result.user.role).toBe('member')
			expect(result.accessToken).toBeDefined()
		})

		it('deve lançar erro quando as senhas não coincidem', async () => {
			await expect(
				register({
					name: 'João',
					email: 'joao@test.com',
					password: '123456',
					passwordConfirm: 'diferente'
				})
			).rejects.toThrow('As senhas não coincidem')
		})

		it('deve gerar um id único para o novo usuário', async () => {
			const result = await register({
				name: 'Maria',
				email: 'maria@test.com',
				password: 'abc123',
				passwordConfirm: 'abc123'
			})

			expect(result.user.id).toBeDefined()
			expect(result.user.id.length).toBeGreaterThan(0)
		})
	})

	describe('logout', () => {
		it('deve resolver sem erros', async () => {
			await expect(logout()).resolves.toBeUndefined()
		})
	})
})
