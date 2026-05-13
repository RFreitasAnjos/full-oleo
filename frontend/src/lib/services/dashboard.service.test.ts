import { describe, it, expect } from 'vitest'
import { getDashboardData } from '$lib/services/dashboard.service'

describe('dashboard.service', () => {
	describe('getDashboardData', () => {
		it('deve retornar objeto com todas as propriedades esperadas', async () => {
			const data = await getDashboardData()

			expect(data).toHaveProperty('stats')
			expect(data).toHaveProperty('recentActivity')
			expect(data).toHaveProperty('userGrowth')
			expect(data).toHaveProperty('revenueByMonth')
		})

		it('stats deve ser um array não vazio', async () => {
			const { stats } = await getDashboardData()

			expect(stats).toBeInstanceOf(Array)
			expect(stats.length).toBeGreaterThan(0)
		})

		it('cada stat deve ter as propriedades obrigatórias', async () => {
			const { stats } = await getDashboardData()

			for (const stat of stats) {
				expect(stat).toHaveProperty('id')
				expect(stat).toHaveProperty('label')
				expect(stat).toHaveProperty('value')
				expect(stat).toHaveProperty('rawValue')
				expect(stat).toHaveProperty('trend')
				expect(stat).toHaveProperty('icon')
				expect(typeof stat.rawValue).toBe('number')
				expect(typeof stat.trend).toBe('number')
			}
		})

		it('recentActivity deve ser um array não vazio', async () => {
			const { recentActivity } = await getDashboardData()

			expect(recentActivity).toBeInstanceOf(Array)
			expect(recentActivity.length).toBeGreaterThan(0)
		})

		it('cada item de atividade deve ter as propriedades obrigatórias', async () => {
			const { recentActivity } = await getDashboardData()

			for (const item of recentActivity) {
				expect(item).toHaveProperty('id')
				expect(item).toHaveProperty('type')
				expect(item).toHaveProperty('user')
				expect(item).toHaveProperty('description')
				expect(item).toHaveProperty('timestamp')
			}
		})

		it('userGrowth deve conter pontos de dados com label e value', async () => {
			const { userGrowth } = await getDashboardData()

			expect(userGrowth).toBeInstanceOf(Array)
			expect(userGrowth.length).toBeGreaterThan(0)
			for (const point of userGrowth) {
				expect(point).toHaveProperty('label')
				expect(point).toHaveProperty('value')
				expect(typeof point.value).toBe('number')
			}
		})

		it('revenueByMonth deve conter pontos de dados com label e value', async () => {
			const { revenueByMonth } = await getDashboardData()

			expect(revenueByMonth).toBeInstanceOf(Array)
			for (const point of revenueByMonth) {
				expect(point).toHaveProperty('label')
				expect(point).toHaveProperty('value')
				expect(typeof point.value).toBe('number')
			}
		})
	})
})
