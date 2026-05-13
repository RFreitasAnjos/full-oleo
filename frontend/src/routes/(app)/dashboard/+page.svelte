<script lang="ts">
	import type { Component } from 'svelte'
	import { Users, DollarSign, UserPlus, TrendingUp } from '@lucide/svelte'
	import StatsCard from '$lib/components/dashboard/StatsCard.svelte'
	import RecentActivity from '$lib/components/dashboard/RecentActivity.svelte'
	import LineChart from '$lib/components/dashboard/LineChart.svelte'
	import { currentUser } from '$lib/stores/auth.store'
	import type { PageData } from './$types'

	let { data }: { data: PageData } = $props()

	const iconMap: Record<string, Component> = {
		Users,
		DollarSign,
		UserPlus,
		TrendingUp
	}

	function getGreeting(): string {
		const h = new Date().getHours()
		if (h < 12) return 'Bom dia'
		if (h < 18) return 'Boa tarde'
		return 'Boa noite'
	}
   
</script>

<div class="space-y-6">
	<!-- Header -->
	<div>
		<h2 class="text-2xl font-bold tracking-tight text-foreground">
			{getGreeting()}{$currentUser ? `, ${$currentUser.name.split(' ')[0]}` : ''}!
		</h2>
		<p class="text-sm text-muted-foreground">
			{data.title ? `Aqui está o resumo do que está acontecendo hoje.` : ''}
		</p>
	</div>
   <!-- Charts row -->
   <div class="grid gap-4 lg:grid-cols-2">
      <LineChart
         title="Crescimento de usuários"
         data={data.dashboard.userGrowth}
         strokeColor="var(--muted-foreground)"
      />
      <LineChart
         title="Receita mensal (R$)"
         data={data.dashboard.revenueByMonth}
         strokeColor="var(--muted-foreground)"
         valuePrefix="R$ "
      />
   </div>

	<!-- Stats grid -->
	<div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
		{#each data.dashboard.stats as stat (stat.id)}
			<StatsCard
				label={stat.label}
				value={stat.value}
				trend={stat.trend}
				icon={iconMap[stat.icon] ?? TrendingUp}
			/>
		{/each}
	</div>


	<!-- Activity -->
	<RecentActivity items={data.dashboard.recentActivity} />
</div>
