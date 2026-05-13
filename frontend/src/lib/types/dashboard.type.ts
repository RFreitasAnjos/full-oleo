export interface DashboardStat {
	id: string
	label: string
	value: string
	rawValue: number
	trend: number
	icon: string
}

export interface ActivityItem {
	id: string
	type: ActivityType
	description: string
	user: string
	timestamp: string
}

export type ActivityType = 'user_created' | 'user_updated' | 'login' | 'settings_changed' | 'payment'

export interface ChartDataPoint {
	label: string
	value: number
}

export interface DashboardData {
	stats: DashboardStat[]
	recentActivity: ActivityItem[]
	userGrowth: ChartDataPoint[]
	revenueByMonth: ChartDataPoint[]
}
