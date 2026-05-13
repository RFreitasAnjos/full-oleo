import type { User } from '$lib/types/user.type'

export const usersMock: User[] = [
	{
		id: '1',
		name: 'Ana Souza',
		email: 'ana.souza@example.com',
		role: 'admin',
		status: 'active',
		avatarUrl: undefined,
		createdAt: '2025-01-10T10:00:00Z',
		updatedAt: '2025-01-10T10:00:00Z'
	},
	{
		id: '2',
		name: 'Carlos Mendes',
		email: 'carlos.mendes@example.com',
		role: 'manager',
		status: 'active',
		avatarUrl: undefined,
		createdAt: '2025-02-15T09:30:00Z',
		updatedAt: '2025-03-01T08:00:00Z'
	},
	{
		id: '3',
		name: 'Fernanda Lima',
		email: 'fernanda.lima@example.com',
		role: 'member',
		status: 'pending',
		avatarUrl: undefined,
		createdAt: '2025-04-20T14:00:00Z',
		updatedAt: '2025-04-20T14:00:00Z'
	},
	{
		id: '4',
		name: 'Ricardo Alves',
		email: 'ricardo.alves@example.com',
		role: 'member',
		status: 'inactive',
		avatarUrl: undefined,
		createdAt: '2025-03-05T11:00:00Z',
		updatedAt: '2025-05-01T16:00:00Z'
	},
	{
		id: '5',
		name: 'Juliana Costa',
		email: 'juliana.costa@example.com',
		role: 'manager',
		status: 'active',
		avatarUrl: undefined,
		createdAt: '2025-01-22T08:00:00Z',
		updatedAt: '2025-01-22T08:00:00Z'
	}
]
