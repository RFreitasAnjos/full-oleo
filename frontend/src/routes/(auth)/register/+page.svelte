<script lang="ts">
	import { superForm } from 'sveltekit-superforms'
	import { zodClient } from 'sveltekit-superforms/adapters'
	import { goto } from '$app/navigation'
	import { Droplets, Loader2 } from '@lucide/svelte'
	import { Button } from '$lib/components/ui/button'
	import { Input } from '$lib/components/ui/input'
	import { Label } from '$lib/components/ui/label'
	import { registerSchema } from '$lib/types/schemas'
	import { register } from '$lib/services/auth.service'
	import { authStore } from '$lib/stores/auth.store'
	import { ROUTES } from '$lib/constants/app.constants'
	import type { PageData } from './$types'

	let { data }: { data: PageData } = $props()

	let serverError = $state<string | null>(null)

	const { form, errors, enhance, submitting } = superForm(data.form, {
		validators: zodClient(registerSchema),
		SPA: true,
		onUpdate: async ({ form: f }) => {
			if (!f.valid) return

			serverError = null
			try {
				const response = await register({
					name: f.data.name,
					email: f.data.email,
					password: f.data.password,
					passwordConfirm: f.data.passwordConfirm
				})
				authStore.setUser(response.user)
				goto(ROUTES.DASHBOARD)
			} catch (err) {
				serverError = err instanceof Error ? err.message : 'Erro ao criar conta'
			}
		}
	})
</script>

<div class="flex min-h-screen items-center justify-center bg-background p-4">
	<div class="w-full max-w-sm space-y-6">
		<!-- Logo -->
		<div class="flex flex-col items-center gap-3 text-center">
			<div class="flex h-10 w-10 items-center justify-center rounded-xl bg-primary">
				<Droplets class="h-5 w-5 text-primary-foreground" />
			</div>
			<div>
				<h1 class="text-xl font-bold text-foreground">Criar sua conta</h1>
				<p class="text-sm text-muted-foreground">Preencha os dados para começar</p>
			</div>
		</div>

		<!-- Form -->
		<form method="POST" use:enhance class="space-y-4">
			{#if serverError}
				<div class="rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
					{serverError}
				</div>
			{/if}

			<div class="space-y-1.5">
				<Label for="name">Nome completo</Label>
				<Input
					id="name"
					type="text"
					placeholder="Seu nome"
					bind:value={$form.name}
					aria-invalid={!!$errors.name}
				/>
				{#if $errors.name}
					<p class="text-xs text-destructive">{$errors.name}</p>
				{/if}
			</div>

			<div class="space-y-1.5">
				<Label for="email">E-mail</Label>
				<Input
					id="email"
					type="email"
					placeholder="seu@email.com"
					bind:value={$form.email}
					aria-invalid={!!$errors.email}
				/>
				{#if $errors.email}
					<p class="text-xs text-destructive">{$errors.email}</p>
				{/if}
			</div>

			<div class="space-y-1.5">
				<Label for="password">Senha</Label>
				<Input
					id="password"
					type="password"
					placeholder="••••••••"
					bind:value={$form.password}
					aria-invalid={!!$errors.password}
				/>
				{#if $errors.password}
					<p class="text-xs text-destructive">{$errors.password}</p>
				{/if}
			</div>

			<div class="space-y-1.5">
				<Label for="passwordConfirm">Confirmar senha</Label>
				<Input
					id="passwordConfirm"
					type="password"
					placeholder="••••••••"
					bind:value={$form.passwordConfirm}
					aria-invalid={!!$errors.passwordConfirm}
				/>
				{#if $errors.passwordConfirm}
					<p class="text-xs text-destructive">{$errors.passwordConfirm}</p>
				{/if}
			</div>

			<Button type="submit" class="w-full" disabled={$submitting}>
				{#if $submitting}
					<Loader2 class="mr-2 h-4 w-4 animate-spin" />
					Criando conta...
				{:else}
					Criar conta
				{/if}
			</Button>
		</form>

		<p class="text-center text-sm text-muted-foreground">
			Já tem uma conta?
			<a href={ROUTES.LOGIN} class="font-medium text-foreground underline-offset-4 hover:underline">
				Entrar
			</a>
		</p>
	</div>
</div>
