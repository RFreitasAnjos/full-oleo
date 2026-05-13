<script lang="ts">
	import { page } from '$app/stores'
	import { goto } from '$app/navigation'
	import { onMount, onDestroy } from 'svelte'
	import { Button } from '$lib/components/ui/button'
	import { TriangleAlert, House, RotateCcw } from '@lucide/svelte'

	const REDIRECT_SECONDS = 10

	let countdown = $state(REDIRECT_SECONDS)
	let intervalId: ReturnType<typeof setInterval>

	onMount(() => {
		intervalId = setInterval(() => {
			countdown -= 1
			if (countdown <= 0) {
				clearInterval(intervalId)
				goto('/')
			}
		}, 1000)
	})

	onDestroy(() => {
		clearInterval(intervalId)
	})

	function goHome(): void {
		clearInterval(intervalId)
		goto('/')
	}

	function reload(): void {
		clearInterval(intervalId)
		window.location.reload()
	}

	const statusCode = $derived($page.status)
	const message = $derived($page.error?.message ?? 'Ocorreu um erro inesperado.')

	const statusLabels: Record<number, string> = {
		404: 'Página não encontrada',
		500: 'Erro interno do servidor',
		403: 'Acesso negado',
		401: 'Não autorizado'
	}

	const statusLabel = $derived(statusLabels[statusCode] ?? 'Algo deu errado')
</script>

<svelte:head>
	<title>Erro {statusCode} — Fulloleo</title>
</svelte:head>

<div class="flex min-h-screen flex-col items-center justify-center bg-background px-4 text-center">
	<!-- Ícone de erro -->
	<div class="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-destructive/10">
		<TriangleAlert class="h-10 w-10 text-destructive" />
	</div>

	<!-- Código + título -->
	<span class="mb-2 text-sm font-semibold uppercase tracking-widest text-muted-foreground">
		Erro {statusCode}
	</span>
	<h1 class="mb-3 text-3xl font-bold tracking-tight text-foreground">
		{statusLabel}
	</h1>
	<p class="mb-8 max-w-md text-sm text-muted-foreground">
		{message}
	</p>

	<!-- Ações -->
	<div class="flex gap-3">
		<Button variant="outline" onclick={reload} class="gap-2">
			<RotateCcw class="h-4 w-4" />
			Tentar novamente
		</Button>
		<Button onclick={goHome} class="gap-2">
			<House class="h-4 w-4" />
			Ir para o início
		</Button>
	</div>

	<!-- Contador -->
	<p class="mt-8 text-xs text-muted-foreground">
		Redirecionando automaticamente em
		<span class="font-semibold tabular-nums text-foreground">{countdown}s</span>...
	</p>

	<!-- Barra de progresso -->
	<div class="mt-3 h-1 w-48 overflow-hidden rounded-full bg-muted">
		<div
			class="h-full rounded-full bg-primary transition-none"
			style="width: {(countdown / REDIRECT_SECONDS) * 100}%; transition: width 1s linear"
		></div>
	</div>
</div>
