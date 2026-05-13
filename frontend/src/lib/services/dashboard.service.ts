import { dashboardMock } from '$lib/mocks/dashboard.mock'
import type { DashboardData } from '$lib/types/dashboard.type'

export async function getDashboardData(): Promise<DashboardData> {
	await new Promise((resolve) => setTimeout(resolve, 350))

	return dashboardMock
}
