<script lang="ts">
	import type { Component } from 'svelte'
	import { TrendingUp, TrendingDown } from '@lucide/svelte'

	interface Props {
		label: string
		value: string
		trend: number
		icon: Component
	}

	let { label, value, trend, icon: Icon }: Props = $props()

	const isPositive = $derived(trend >= 0)
</script>

<div class="rounded-xl border border-border bg-card p-5 shadow-sm transition-shadow hover:shadow-md">
	<div class="flex items-start justify-between">
		<div class="flex flex-col gap-1">
			<p class="text-sm font-medium text-muted-foreground">{label}</p>
			<p class="text-2xl font-bold tracking-tight text-foreground">{value}</p>
		</div>
		<div class="rounded-lg bg-muted p-2">
			<Icon class="h-4 w-4 text-muted-foreground" />
		</div>
	</div>

	<div class="mt-3 flex items-center gap-1">
		{#if isPositive}
			<TrendingUp class="h-3.5 w-3.5 text-emerald-500" />
			<span class="text-xs font-medium text-emerald-500">+{trend}%</span>
		{:else}
			<TrendingDown class="h-3.5 w-3.5 text-destructive" />
			<span class="text-xs font-medium text-destructive">{trend}%</span>
		{/if}
		<span class="text-xs text-muted-foreground">em relação ao mês anterior</span>
	</div>
</div>
