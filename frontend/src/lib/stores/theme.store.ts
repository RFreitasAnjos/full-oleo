import { writable } from 'svelte/store'

export type Theme = 'light' | 'dark' | 'system'

function createThemeStore() {
	const { subscribe, set } = writable<Theme>('system')

	return {
		subscribe,
		setTheme: (theme: Theme): void => {
			set(theme)
			if (typeof document !== 'undefined') {
				const root = document.documentElement
				if (theme === 'dark') {
					root.classList.add('dark')
				} else if (theme === 'light') {
					root.classList.remove('dark')
				} else {
					const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
					root.classList.toggle('dark', prefersDark)
				}
				localStorage.setItem('theme', theme)
			}
		},
		init: (): void => {
			if (typeof localStorage === 'undefined') return
			const saved = localStorage.getItem('theme') as Theme | null
			const theme: Theme = saved ?? 'system'
			set(theme)
			const root = document.documentElement
			if (theme === 'dark') {
				root.classList.add('dark')
			} else if (theme === 'light') {
				root.classList.remove('dark')
			} else {
				const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
				root.classList.toggle('dark', prefersDark)
			}
		}
	}
}

export const themeStore = createThemeStore()
