<script lang="ts">
	import type { ChartDataPoint } from '$lib/types/dashboard.type'

	interface Props {
		title: string
		data: ChartDataPoint[]
		color?: string
		valuePrefix?: string
		valueSuffix?: string
	}

	let {
		title,
		data,
		color = 'bg-primary',
		valuePrefix = '',
		valueSuffix = ''
	}: Props = $props()

	const max = $derived(Math.max(...data.map((d) => d.value)))

	function getHeight(value: number): string {
		const pct = Math.round((value / max) * 100)
		return `${Math.max(pct, 4)}%`
	}

	function formatValue(value: number): string {
		if (value >= 1000) {
			return `${valuePrefix}${(value / 1000).toFixed(1).replace('.', ',')}k${valueSuffix}`
		}
		return `${valuePrefix}${value}${valueSuffix}`
	}
</script>

<div class="rounded-xl border border-border bg-card shadow-sm">
	<div class="border-b border-border px-5 py-4">
		<h3 class="text-sm font-semibold text-foreground">{title}</h3>
	</div>

	<div class="px-5 pb-5 pt-4">
		<!-- Bar chart -->
		<div class="flex h-36 items-end gap-1.5">
			{#each data as point (point.label)}
				<div class="group flex flex-1 flex-col items-center gap-1">
					<div class="relative w-full">
						<!-- Tooltip -->
						<div
							class="pointer-events-none absolute bottom-full left-1/2 mb-1 -translate-x-1/2 whitespace-nowrap rounded bg-foreground px-1.5 py-0.5 text-[10px] text-background opacity-0 shadow transition-opacity group-hover:opacity-100"
						>
							{formatValue(point.value)}
						</div>
					</div>
					<div
						class="w-full rounded-sm {color} opacity-80 transition-all duration-300 hover:opacity-100"
						style="height: {getHeight(point.value)}"
					></div>
				</div>
			{/each}
		</div>

		<!-- Labels -->
		<div class="mt-2 flex gap-1.5">
			{#each data as point (point.label)}
				<div class="flex-1 text-center text-[10px] text-muted-foreground">{point.label}</div>
			{/each}
		</div>

		<!-- Summary -->
		<div class="mt-4 flex items-center justify-between border-t border-border pt-3">
			<span class="text-xs text-muted-foreground">Último mês</span>
			<span class="text-sm font-semibold text-foreground">
				{formatValue(data[data.length - 1]?.value ?? 0)}
			</span>
		</div>
	</div>
</div>
