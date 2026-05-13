import { usersMock } from '$lib/mocks/users.mock'
import type { User, CreateUserDto, UpdateUserDto } from '$lib/types/user.type'
import type { PaginatedResponse } from '$lib/types/api.type'

async function getUsers(): Promise<PaginatedResponse<User>> {
	await new Promise((resolve) => setTimeout(resolve, 400))

	return {
		data: usersMock,
		total: usersMock.length,
		page: 1,
		perPage: 10,
		totalPages: 1
	}
}

async function getUserById(id: string): Promise<User | null> {
	await new Promise((resolve) => setTimeout(resolve, 300))

	return usersMock.find((u) => u.id === id) ?? null
}

async function createUser(dto: CreateUserDto): Promise<User> {
	await new Promise((resolve) => setTimeout(resolve, 500))

	const newUser: User = {
		id: String(Date.now()),
		...dto,
		status: 'pending',
		createdAt: new Date().toISOString(),
		updatedAt: new Date().toISOString()
	}

	usersMock.push(newUser)
	return newUser
}

async function updateUser(id: string, dto: UpdateUserDto): Promise<User> {
	await new Promise((resolve) => setTimeout(resolve, 400))

	const index = usersMock.findIndex((u) => u.id === id)
	if (index === -1) throw new Error('Usuário não encontrado')

	usersMock[index] = {
		...usersMock[index],
		...dto,
		updatedAt: new Date().toISOString()
	}

	return usersMock[index]
}

async function deleteUser(id: string): Promise<void> {
	await new Promise((resolve) => setTimeout(resolve, 400))

	const index = usersMock.findIndex((u) => u.id === id)
	if (index === -1) throw new Error('Usuário não encontrado')

	usersMock.splice(index, 1)
}

export { getUsers, getUserById, createUser, updateUser, deleteUser }