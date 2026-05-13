<script lang="ts">
	import type { Component } from 'svelte'
	import { page } from '$app/stores'
	import { Sun, Moon, Monitor, Bell, Search, Menu } from '@lucide/svelte'
	import { Button } from '$lib/components/ui/button'
	import * as DropdownMenu from '$lib/components/ui/dropdown-menu'
	import { themeStore, type Theme } from '$lib/stores/theme.store'
	import { currentUser } from '$lib/stores/auth.store'
	import { mobileSidebarOpen } from '$lib/stores/ui.store'

	const routeLabels: Record<string, string> = {
		'/dashboard': 'Dashboard',
		'/users': 'Usuários',
		'/settings': 'Configurações'
	}

	function getPageTitle(): string {
		const path = $page.url.pathname

		for (const [key, label] of Object.entries(routeLabels)) {
			if (path.startsWith(key)) return label
		}

		return 'Fulloleo'
	}

	const themeOptions: { value: Theme; label: string; icon: Component }[] = [
		{ value: 'light', label: 'Claro', icon: Sun },
		{ value: 'dark', label: 'Escuro', icon: Moon },
		{ value: 'system', label: 'Sistema', icon: Monitor }
	]

	function getUserInitials(name: string): string {
		return name
			.split(' ')
			.slice(0, 2)
			.map((n) => n[0])
			.join('')
			.toUpperCase()
	}

	let searchInput = $state<HTMLInputElement | null>(null)
	let searchValue = $state('')
	let searchOpen = $state(false)

	function focusSearch(): void {
		searchOpen = true

		requestAnimationFrame(() => {
			searchInput?.focus()
		})
	}

	function handleSearchKeydown(e: KeyboardEvent): void {
		if (e.key === 'Escape') {
			searchValue = ''
			searchOpen = false
			searchInput?.blur()
		}
	}

	function handleGlobalKeydown(e: KeyboardEvent): void {
		if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
			e.preventDefault()
			focusSearch()
		}
	}
</script>

<svelte:window onkeydown={handleGlobalKeydown} />

<header class="flex h-14 items-center justify-between border-b border-border bg-card px-4 lg:px-6">
	<div class="flex items-center gap-3">
		<!-- Mobile menu button -->
		<Button
			variant="ghost"
			size="icon"
			class="h-8 w-8 lg:hidden"
			onclick={() => mobileSidebarOpen.set(true)}
		>
			<Menu class="h-4 w-4 text-muted-foreground" />
		</Button>

		<h1 class="text-sm font-semibold text-foreground">
			{getPageTitle()}
		</h1>
	</div>

	<div class="flex items-center gap-2">
		<!-- Search -->
		<div class="hidden sm:block">
			<div
				class="flex h-8 items-center gap-1.5 overflow-hidden rounded-md border px-2.5 transition-[width,border-color,background-color,box-shadow] duration-300 ease-in-out {searchOpen
					? 'border-border bg-background'
					: 'cursor-pointer border-input hover:bg-accent'}"
				style="width: {searchOpen ? '224px' : '130px'}"
				onclick={() => {
					if (!searchOpen) focusSearch()
				}}
			>
				<Search class="h-3.5 w-3.5 shrink-0 text-muted-foreground" />

				{#if searchOpen}
					<input
						bind:this={searchInput}
						bind:value={searchValue}
						onkeydown={handleSearchKeydown}
						onblur={() => {
							if (!searchValue) searchOpen = false
						}}
						type="text"
						placeholder="Buscar..."
						class="min-w-0 flex-1 border-0 bg-transparent text-xs text-foreground outline-none ring-0 focus:border-0 focus:outline-none focus:ring-0 placeholder:text-muted-foreground"
					/>

					<kbd
						class="pointer-events-none ml-1 shrink-0 select-none rounded border border-border bg-muted px-1 font-mono text-[10px] text-muted-foreground"
					>
						esc
					</kbd>
				{:else}
					<span class="flex-1 text-xs text-muted-foreground">
						Buscar...
					</span>

					<kbd
						class="pointer-events-none ml-1 shrink-0 select-none rounded border border-border bg-muted px-1 font-mono text-[10px] text-muted-foreground"
					>
						⌘+K
					</kbd>
				{/if}
			</div>
		</div>

		<!-- Notifications -->
		<Button variant="ghost" size="icon" class="h-8 w-8">
			<Bell class="h-4 w-4 text-muted-foreground" />
		</Button>

		<!-- Theme toggle -->
		<DropdownMenu.Root>
			<DropdownMenu.Trigger>
				{#snippet child({ props })}
					<Button variant="ghost" size="icon" class="h-8 w-8" {...props}>
						<Sun
							class="h-4 w-4 rotate-0 scale-100 text-muted-foreground transition-all dark:-rotate-90 dark:scale-0"
						/>

						<Moon
							class="absolute h-4 w-4 rotate-90 scale-0 text-muted-foreground transition-all dark:rotate-0 dark:scale-100"
						/>
					</Button>
				{/snippet}
			</DropdownMenu.Trigger>

			<DropdownMenu.Content align="end">
				{#each themeOptions as opt}
					<DropdownMenu.Item onclick={() => themeStore.setTheme(opt.value)}>
						<opt.icon class="mr-2 h-4 w-4" />
						{opt.label}
					</DropdownMenu.Item>
				{/each}
			</DropdownMenu.Content>
		</DropdownMenu.Root>

		<!-- User avatar -->
		{#if $currentUser}
			<div
				class="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground"
			>
				{getUserInitials($currentUser.name)}
			</div>
		{/if}
	</div>
</header>