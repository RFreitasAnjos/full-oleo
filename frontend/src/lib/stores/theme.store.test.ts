import { describe, it, expect, beforeEach, vi } from 'vitest'
import { get } from 'svelte/store'
import { themeStore } from '$lib/stores/theme.store'

function mockMatchMedia(prefersDark: boolean): void {
	Object.defineProperty(window, 'matchMedia', {
		writable: true,
		value: vi.fn().mockImplementation((query: string) => ({
			matches: prefersDark,
			media: query,
			onchange: null,
			addListener: vi.fn(),
			removeListener: vi.fn(),
			addEventListener: vi.fn(),
			removeEventListener: vi.fn(),
			dispatchEvent: vi.fn()
		}))
	})
}

beforeEach(() => {
	mockMatchMedia(false)
	localStorage.clear()
	document.documentElement.classList.remove('dark')
})

describe('theme.store', () => {
	describe('setTheme', () => {
		it('deve atualizar o valor do store para dark', () => {
			themeStore.setTheme('dark')
			expect(get(themeStore)).toBe('dark')
		})

		it('deve atualizar o valor do store para light', () => {
			themeStore.setTheme('light')
			expect(get(themeStore)).toBe('light')
		})

		it('deve atualizar o valor do store para system', () => {
			themeStore.setTheme('system')
			expect(get(themeStore)).toBe('system')
		})

		it('deve adicionar classe dark ao html ao setar dark', () => {
			themeStore.setTheme('dark')
			expect(document.documentElement.classList.contains('dark')).toBe(true)
		})

		it('deve remover classe dark ao setar light', () => {
			document.documentElement.classList.add('dark')
			themeStore.setTheme('light')
			expect(document.documentElement.classList.contains('dark')).toBe(false)
		})

		it('deve seguir prefers-color-scheme ao setar system (preferência escura)', () => {
			mockMatchMedia(true)
			themeStore.setTheme('system')
			expect(document.documentElement.classList.contains('dark')).toBe(true)
		})

		it('deve remover classe dark ao setar system sem preferência escura', () => {
			document.documentElement.classList.add('dark')
			mockMatchMedia(false)
			themeStore.setTheme('system')
			expect(document.documentElement.classList.contains('dark')).toBe(false)
		})

		it('deve salvar o tema no localStorage', () => {
			themeStore.setTheme('dark')
			expect(localStorage.getItem('theme')).toBe('dark')

			themeStore.setTheme('light')
			expect(localStorage.getItem('theme')).toBe('light')
		})
	})

	describe('init', () => {
		it('deve restaurar tema dark salvo no localStorage', () => {
			localStorage.setItem('theme', 'dark')
			themeStore.init()
			expect(get(themeStore)).toBe('dark')
			expect(document.documentElement.classList.contains('dark')).toBe(true)
		})

		it('deve restaurar tema light salvo no localStorage', () => {
			localStorage.setItem('theme', 'light')
			document.documentElement.classList.add('dark')
			themeStore.init()
			expect(get(themeStore)).toBe('light')
			expect(document.documentElement.classList.contains('dark')).toBe(false)
		})

		it('deve usar system como padrão se localStorage estiver vazio', () => {
			themeStore.init()
			expect(get(themeStore)).toBe('system')
		})

		it('deve aplicar preferência do sistema quando tema for system no init', () => {
			localStorage.setItem('theme', 'system')
			mockMatchMedia(true)
			themeStore.init()
			expect(get(themeStore)).toBe('system')
			expect(document.documentElement.classList.contains('dark')).toBe(true)
		})
	})
})
