<script lang="ts">
	import { goto } from '$app/navigation'
	import { onMount } from 'svelte'
	import { ROUTES } from '$lib/constants/app.constants'

	onMount(() => {
		goto(ROUTES.LOGIN)
	})
</script>
