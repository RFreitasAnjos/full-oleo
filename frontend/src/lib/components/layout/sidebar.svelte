<script lang="ts">
	import type { Component } from 'svelte'
	import { page } from '$app/stores'
	import { goto } from '$app/navigation'
	import {
		LayoutDashboard,
		Users,
      Box,
		Settings,
		ChevronLeft,
		ChevronRight,
		LogOut,
		Droplets,
		X
	} from '@lucide/svelte'
	import { Button } from '$lib/components/ui/button'
	import * as Sheet from '$lib/components/ui/sheet'
	import { sidebarCollapsed, mobileSidebarOpen } from '$lib/stores/ui.store'
	import { authStore } from '$lib/stores/auth.store'
	import { logout } from '$lib/services/auth.service'
	import { ROUTES } from '$lib/constants/app.constants'

	interface NavItem {
		label: string
		href: string
		icon: Component
	}

	const navItems: NavItem[] = [
		{ label: 'Dashboard', href: ROUTES.DASHBOARD, icon: LayoutDashboard },
		{ label: 'Usuários', href: ROUTES.USERS, icon: Users },
      { label: 'Produtos', href: ROUTES.PRODUCTS, icon: Box },
		{ label: 'Configurações', href: ROUTES.SETTINGS, icon: Settings }
	]

	function isActive(href: string): boolean {
		return $page.url.pathname.startsWith(href)
	}

	async function handleLogout(): Promise<void> {
		await logout()
		authStore.clearUser()
		mobileSidebarOpen.set(false)
		goto(ROUTES.LOGIN)
	}

	function toggleCollapse(): void {
		sidebarCollapsed.update((v) => !v)
	}

	function handleNavClick(): void {
		mobileSidebarOpen.set(false)
	}
</script>

{#snippet navList(collapsed: boolean, onClickNav: () => void)}
	{#each navItems as item}
		<a
			href={item.href}
			onclick={onClickNav}
			class="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors
				{isActive(item.href)
				? 'bg-accent text-accent-foreground'
				: 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'}
				{collapsed ? 'justify-center px-2' : ''}"
			title={collapsed ? item.label : undefined}
		>
			<item.icon class="h-4 w-4 shrink-0" />
			{#if !collapsed}
				<span>{item.label}</span>
			{/if}
		</a>
	{/each}
{/snippet}

{#snippet logoutBtn(collapsed: boolean)}
	<button
		onclick={handleLogout}
		class="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive
			{collapsed ? 'justify-center px-2' : ''}"
		title={collapsed ? 'Sair' : undefined}
	>
		<LogOut class="h-4 w-4 shrink-0" />
		{#if !collapsed}
			<span>Sair</span>
		{/if}
	</button>
{/snippet}

<!-- Desktop sidebar -->
<aside
	class="relative hidden h-screen shrink-0 flex-col border-r border-border bg-card transition-all duration-300 lg:flex {$sidebarCollapsed
		? 'w-16'
		: 'w-60'}"
>
	<!-- Logo -->
	<div class="flex h-14 items-center border-b border-border px-4">
		{#if !$sidebarCollapsed}
			<div class="flex items-center gap-2">
				<div class="flex h-7 w-7 items-center justify-center rounded-lg bg-primary">
					<Droplets class="h-4 w-4 text-primary-foreground" />
				</div>
				<span class="font-semibold tracking-tight text-foreground">Fulloleo</span>
			</div>
		{:else}
			<div class="mx-auto flex h-7 w-7 items-center justify-center rounded-lg bg-primary">
				<Droplets class="h-4 w-4 text-primary-foreground" />
			</div>
		{/if}
	</div>

	<!-- Nav -->
	<nav class="flex flex-1 flex-col gap-1 overflow-y-auto p-2">
		{@render navList($sidebarCollapsed, () => {})}
	</nav>

	<!-- Footer -->
	<div class="border-t border-border p-2">
		{@render logoutBtn($sidebarCollapsed)}
	</div>

	<!-- Collapse toggle -->
	<Button
		variant="outline"
		size="icon"
		class="absolute -right-3 top-[54px] z-10 h-6 w-6 rounded-full border bg-background shadow-sm"
		onclick={toggleCollapse}
	>
		{#if $sidebarCollapsed}
			<ChevronRight class="h-3 w-3" />
		{:else}
			<ChevronLeft class="h-3 w-3" />
		{/if}
	</Button>
</aside>

<!-- Mobile sidebar (Sheet) -->
<Sheet.Root bind:open={$mobileSidebarOpen}>
	<Sheet.Portal>
		<Sheet.Overlay />
		<Sheet.Content side="left" class="w-60 p-0">
			<div class="flex h-full flex-col">
				<div class="flex h-14 items-center justify-between border-b border-border px-4">
					<div class="flex items-center gap-2">
						<div class="flex h-7 w-7 items-center justify-center rounded-lg bg-primary">
							<Droplets class="h-4 w-4 text-primary-foreground" />
						</div>
						<span class="font-semibold tracking-tight text-foreground">Fulloleo</span>
					</div>
					<Sheet.Close class="rounded-sm opacity-70 transition-opacity hover:opacity-100">
						<X class="h-4 w-4" />
					</Sheet.Close>
				</div>

				<nav class="flex flex-1 flex-col gap-1 overflow-y-auto p-2">
					{@render navList(false, handleNavClick)}
				</nav>

				<div class="border-t border-border p-2">
					{@render logoutBtn(false)}
				</div>
			</div>
		</Sheet.Content>
	</Sheet.Portal>
</Sheet.Root>
