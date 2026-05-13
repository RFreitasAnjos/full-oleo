<script lang="ts">
	import Sidebar from '$lib/components/layout/sidebar.svelte'
	import Header from '$lib/components/layout/Header.svelte'
	import { themeStore } from '$lib/stores/theme.store'
	import { onMount } from 'svelte'

	let { children } = $props()

	onMount(() => {
		themeStore.init()
	})
</script>

<div class="flex h-screen overflow-hidden bg-background">
	<Sidebar />

	<div class="flex flex-1 flex-col overflow-hidden">
		<Header />

		<main class="flex-1 overflow-y-auto p-4 lg:p-6">
			{@render children()}
		</main>
	</div>
</div>
