<script lang="ts">
	import { UserPlus, LogIn, CreditCard, Settings, UserCog, Activity } from '@lucide/svelte'
	import type { Component } from 'svelte'
	import type { ActivityItem, ActivityType } from '$lib/types/dashboard.type'

	interface Props {
		items: ActivityItem[]
	}

	let { items }: Props = $props()

	const activityConfig: Record<ActivityType, { icon: Component; color: string }> = {
		user_created: { icon: UserPlus, color: 'text-emerald-500 bg-emerald-500/10' },
		login: { icon: LogIn, color: 'text-blue-500 bg-blue-500/10' },
		payment: { icon: CreditCard, color: 'text-violet-500 bg-violet-500/10' },
		settings_changed: { icon: Settings, color: 'text-amber-500 bg-amber-500/10' },
		user_updated: { icon: UserCog, color: 'text-orange-500 bg-orange-500/10' }
	}

	function formatTime(timestamp: string): string {
		const date = new Date(timestamp)
		const now = new Date()
		const diffMs = now.getTime() - date.getTime()
		const diffMins = Math.floor(diffMs / 60000)

		if (diffMins < 1) return 'agora mesmo'
		if (diffMins < 60) return `há ${diffMins} min`
		const diffHours = Math.floor(diffMins / 60)
		if (diffHours < 24) return `há ${diffHours}h`
		return date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })
	}

	function getUserInitials(name: string): string {
		return name
			.split(' ')
			.slice(0, 2)
			.map((n) => n[0])
			.join('')
			.toUpperCase()
	}
</script>

<div class="rounded-xl border border-border bg-card shadow-sm">
	<div class="flex items-center justify-between border-b border-border px-5 py-4">
		<div class="flex items-center gap-2">
			<Activity class="h-4 w-4 text-muted-foreground" />
			<h3 class="text-sm font-semibold text-foreground">Atividade recente</h3>
		</div>
		<span class="text-xs text-muted-foreground">{items.length} eventos</span>
	</div>

	<ul class="divide-y divide-border">
		{#each items as item (item.id)}
			{@const config = activityConfig[item.type]}
			<li class="flex items-center gap-3 px-5 py-3.5">
				<div class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full {config.color}">
					<config.icon class="h-3.5 w-3.5" />
				</div>

				<div class="min-w-0 flex-1">
					<p class="truncate text-sm font-medium text-foreground">{item.description}</p>
					<p class="text-xs text-muted-foreground">{item.user}</p>
				</div>

				<div class="flex shrink-0 items-center gap-2">
					<div
						class="flex h-6 w-6 items-center justify-center rounded-full bg-muted text-[10px] font-semibold text-muted-foreground"
					>
						{getUserInitials(item.user)}
					</div>
					<span class="text-xs text-muted-foreground">{formatTime(item.timestamp)}</span>
				</div>
			</li>
		{/each}
	</ul>
</div>
