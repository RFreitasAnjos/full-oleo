import { writable } from 'svelte/store'

export const sidebarOpen = writable<boolean>(true)

export const sidebarCollapsed = writable<boolean>(false)

export const mobileSidebarOpen = writable<boolean>(false)
