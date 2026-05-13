import type { DashboardData } from '$lib/types/dashboard.type'

export const dashboardMock: DashboardData = {
	stats: [
		{
			id: 'active-users',
			label: 'Usuários ativos',
			value: '1.284',
			rawValue: 1284,
			trend: 12,
			icon: 'Users'
		},
		{
			id: 'monthly-revenue',
			label: 'Receita mensal',
			value: 'R$ 48.295',
			rawValue: 48295,
			trend: 8,
			icon: 'DollarSign'
		},
		{
			id: 'new-signups',
			label: 'Novos cadastros',
			value: '342',
			rawValue: 342,
			trend: -3,
			icon: 'UserPlus'
		},
		{
			id: 'retention',
			label: 'Taxa de retenção',
			value: '94,2%',
			rawValue: 94.2,
			trend: 2,
			icon: 'TrendingUp'
		}
	],
	recentActivity: [
		{
			id: '1',
			type: 'user_created',
			description: 'Novo usuário cadastrado',
			user: 'Fernanda Lima',
			timestamp: '2026-05-12T20:30:00Z'
		},
		{
			id: '2',
			type: 'login',
			description: 'Login realizado',
			user: 'Carlos Mendes',
			timestamp: '2026-05-12T19:15:00Z'
		},
		{
			id: '3',
			type: 'payment',
			description: 'Pagamento processado — R$ 299,00',
			user: 'Ana Souza',
			timestamp: '2026-05-12T18:45:00Z'
		},
		{
			id: '4',
			type: 'settings_changed',
			description: 'Configurações da conta atualizadas',
			user: 'Juliana Costa',
			timestamp: '2026-05-12T17:00:00Z'
		},
		{
			id: '5',
			type: 'user_updated',
			description: 'Perfil atualizado',
			user: 'Ricardo Alves',
			timestamp: '2026-05-12T15:30:00Z'
		},
		{
			id: '6',
			type: 'payment',
			description: 'Pagamento processado — R$ 149,00',
			user: 'Carlos Mendes',
			timestamp: '2026-05-12T14:10:00Z'
		},
		{
			id: '7',
			type: 'user_created',
			description: 'Novo usuário cadastrado',
			user: 'Pedro Santos',
			timestamp: '2026-05-12T13:05:00Z'
		}
	],
	userGrowth: [
		{ label: 'Nov', value: 820 },
		{ label: 'Dez', value: 940 },
		{ label: 'Jan', value: 1020 },
		{ label: 'Fev', value: 1080 },
		{ label: 'Mar', value: 1150 },
		{ label: 'Abr', value: 1210 },
		{ label: 'Mai', value: 1284 }
	],
	revenueByMonth: [
		{ label: 'Nov', value: 32400 },
		{ label: 'Dez', value: 38700 },
		{ label: 'Jan', value: 41200 },
		{ label: 'Fev', value: 39800 },
		{ label: 'Mar', value: 43500 },
		{ label: 'Abr', value: 46100 },
		{ label: 'Mai', value: 48295 }
	]
}
