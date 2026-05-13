import { describe, it, expect, beforeEach } from 'vitest'
import { get } from 'svelte/store'
import { sidebarOpen, sidebarCollapsed, mobileSidebarOpen } from '$lib/stores/ui.store'

beforeEach(() => {
	sidebarOpen.set(true)
	sidebarCollapsed.set(false)
	mobileSidebarOpen.set(false)
})

describe('ui.store', () => {
	describe('sidebarOpen', () => {
		it('deve iniciar como true', () => {
			expect(get(sidebarOpen)).toBe(true)
		})

		it('deve atualizar para false', () => {
			sidebarOpen.set(false)
			expect(get(sidebarOpen)).toBe(false)
		})

		it('deve alternar com update', () => {
			sidebarOpen.update((v) => !v)
			expect(get(sidebarOpen)).toBe(false)
			sidebarOpen.update((v) => !v)
			expect(get(sidebarOpen)).toBe(true)
		})
	})

	describe('sidebarCollapsed', () => {
		it('deve iniciar como false', () => {
			expect(get(sidebarCollapsed)).toBe(false)
		})

		it('deve colapsar com set(true)', () => {
			sidebarCollapsed.set(true)
			expect(get(sidebarCollapsed)).toBe(true)
		})

		it('deve expandir com set(false)', () => {
			sidebarCollapsed.set(true)
			sidebarCollapsed.set(false)
			expect(get(sidebarCollapsed)).toBe(false)
		})

		it('deve alternar com update', () => {
			sidebarCollapsed.update((v) => !v)
			expect(get(sidebarCollapsed)).toBe(true)
			sidebarCollapsed.update((v) => !v)
			expect(get(sidebarCollapsed)).toBe(false)
		})
	})

	describe('mobileSidebarOpen', () => {
		it('deve iniciar como false', () => {
			expect(get(mobileSidebarOpen)).toBe(false)
		})

		it('deve abrir o menu mobile', () => {
			mobileSidebarOpen.set(true)
			expect(get(mobileSidebarOpen)).toBe(true)
		})

		it('deve fechar o menu mobile', () => {
			mobileSidebarOpen.set(true)
			mobileSidebarOpen.set(false)
			expect(get(mobileSidebarOpen)).toBe(false)
		})

		it('deve funcionar independente do sidebarCollapsed', () => {
			sidebarCollapsed.set(true)
			mobileSidebarOpen.set(true)

			expect(get(sidebarCollapsed)).toBe(true)
			expect(get(mobileSidebarOpen)).toBe(true)
		})
	})
})
