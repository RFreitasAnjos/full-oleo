export const APP_NAME = 'Fulloleo'
export const APP_VERSION = '0.1.0'

export const ROUTES = {
	HOME: '/',
	LOGIN: '/login',
	REGISTER: '/register',
	DASHBOARD: '/dashboard',
	USERS: '/users',
	SETTINGS: '/settings',
	PRODUCTS: '/products'
} as const

export const PAGINATION = {
	DEFAULT_PAGE: 1,
	DEFAULT_PER_PAGE: 10,
	PER_PAGE_OPTIONS: [10, 25, 50, 100]
} as const

export const USER_ROLES = {
	ADMIN: 'admin',
	MANAGER: 'manager',
	MEMBER: 'member'
} as const

export const USER_ROLE_LABELS: Record<string, string> = {
	admin: 'Administrador',
	manager: 'Gerente',
	member: 'Membro'
}

export const USER_STATUS_LABELS: Record<string, string> = {
	active: 'Ativo',
	inactive: 'Inativo',
	pending: 'Pendente'
}
