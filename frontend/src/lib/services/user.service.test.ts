import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { getUsers, getUserById, createUser, updateUser, deleteUser } from '$lib/services/user.service'
import { usersMock } from '$lib/mocks/users.mock'

// Salva snapshot do estado original para restaurar após cada teste
const snapshot = JSON.parse(JSON.stringify(usersMock)) as typeof usersMock

afterEach(() => {
	usersMock.splice(0, usersMock.length, ...JSON.parse(JSON.stringify(snapshot)))
})

describe('user.service', () => {
	describe('getUsers', () => {
		it('deve retornar lista paginada de usuários', async () => {
			const result = await getUsers()

			expect(result.data).toBeInstanceOf(Array)
			expect(result.total).toBeGreaterThan(0)
			expect(result.page).toBe(1)
			expect(result.perPage).toBeGreaterThan(0)
		})

		it('cada usuário deve ter as propriedades obrigatórias', async () => {
			const { data } = await getUsers()

			for (const user of data) {
				expect(user).toHaveProperty('id')
				expect(user).toHaveProperty('name')
				expect(user).toHaveProperty('email')
				expect(user).toHaveProperty('role')
				expect(user).toHaveProperty('status')
			}
		})
	})

	describe('getUserById', () => {
		it('deve retornar usuário pelo id', async () => {
			const user = await getUserById('1')

			expect(user).not.toBeNull()
			expect(user?.id).toBe('1')
			expect(user?.name).toBeDefined()
		})

		it('deve retornar null para id inexistente', async () => {
			const user = await getUserById('999')

			expect(user).toBeNull()
		})
	})

	describe('createUser', () => {
		it('deve criar usuário com os dados fornecidos', async () => {
			const dto = {
				name: 'Novo Usuário',
				email: 'novo@test.com',
				role: 'member' as const
			}

			const created = await createUser(dto)

			expect(created.name).toBe(dto.name)
			expect(created.email).toBe(dto.email)
			expect(created.role).toBe(dto.role)
			expect(created.status).toBe('pending')
			expect(created.id).toBeDefined()
		})

		it('deve incrementar a lista de usuários', async () => {
			const before = await getUsers()
			const initialCount = before.total

			await createUser({ name: 'Extra', email: 'extra@test.com', role: 'member' })

			const after = await getUsers()
			expect(after.data.length).toBe(initialCount + 1)
		})
	})

	describe('updateUser', () => {
		it('deve atualizar campos do usuário', async () => {
			const updated = await updateUser('1', { name: 'Ana Editada' })

			expect(updated.id).toBe('1')
			expect(updated.name).toBe('Ana Editada')
		})

		it('deve lançar erro para id inexistente', async () => {
			await expect(updateUser('999', { name: 'Teste' })).rejects.toThrow('Usuário não encontrado')
		})
	})

	describe('deleteUser', () => {
		it('deve remover usuário existente', async () => {
			const before = await getUsers()
			const initialCount = before.total

			await deleteUser('1')

			const after = await getUsers()
			expect(after.data.length).toBe(initialCount - 1)
			expect(after.data.find((u) => u.id === '1')).toBeUndefined()
		})

		it('deve lançar erro para id inexistente', async () => {
			await expect(deleteUser('999')).rejects.toThrow('Usuário não encontrado')
		})
	})
})
