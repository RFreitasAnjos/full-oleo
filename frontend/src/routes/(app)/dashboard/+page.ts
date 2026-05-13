import { getDashboardData } from '$lib/services/dashboard.service'

export async function load() {
	const dashboard = await getDashboardData()

	return { title: 'Dashboard', dashboard }
}
