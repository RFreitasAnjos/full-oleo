import { writable, derived } from 'svelte/store'
import type { AuthUser, Session } from '$lib/types/auth.type'

function createAuthStore() {
	const { subscribe, set, update } = writable<Session>({
		user: null,
		isAuthenticated: false
	})

	return {
		subscribe,
		setUser: (user: AuthUser): void => {
			set({ user, isAuthenticated: true })
		},
		clearUser: (): void => {
			set({ user: null, isAuthenticated: false })
		},
		updateUser: (partial: Partial<AuthUser>): void => {
			update((state) => ({
				...state,
				user: state.user ? { ...state.user, ...partial } : null
			}))
		}
	}
}

export const authStore = createAuthStore()

export const currentUser = derived(authStore, ($auth) => $auth.user)
export const isAuthenticated = derived(authStore, ($auth) => $auth.isAuthenticated)
