<script lang="ts">
	import { superForm } from 'sveltekit-superforms'
	import { zodClient } from 'sveltekit-superforms/adapters'
	import { goto } from '$app/navigation'
	import { Droplets, Loader2 } from '@lucide/svelte'
	import { Button } from '$lib/components/ui/button'
	import { Input } from '$lib/components/ui/input'
	import { Label } from '$lib/components/ui/label'
	import { loginSchema } from '$lib/types/schemas'
	import { login } from '$lib/services/auth.service'
	import { authStore } from '$lib/stores/auth.store'
	import { ROUTES } from '$lib/constants/app.constants'
	import type { PageData } from './$types'

	let { data }: { data: PageData } = $props()

	let serverError = $state<string | null>(null)

	const { form, errors, enhance, submitting } = superForm(data.form, {
		validators: zodClient(loginSchema),
		SPA: true,
		onUpdate: async ({ form: f }) => {
			if (!f.valid) return

			serverError = null
			try {
				const response = await login({ email: f.data.email, password: f.data.password })
				authStore.setUser(response.user)
				goto(ROUTES.DASHBOARD)
			} catch (err) {
				serverError = err instanceof Error ? err.message : 'Erro ao fazer login'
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
				<h1 class="text-xl font-bold text-foreground">Entrar na sua conta</h1>
				<p class="text-sm text-muted-foreground">Digite suas credenciais para continuar</p>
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

			<Button type="submit" class="w-full" disabled={$submitting}>
				{#if $submitting}
					<Loader2 class="mr-2 h-4 w-4 animate-spin" />
					Entrando...
				{:else}
					Entrar
				{/if}
			</Button>
		</form>

		<p class="text-center text-sm text-muted-foreground">
			Não tem uma conta?
			<a href={ROUTES.REGISTER} class="font-medium text-foreground underline-offset-4 hover:underline">
				Criar conta
			</a>
		</p>

		<!-- Dev hint -->
		<p class="text-center text-xs text-muted-foreground/60">
			Demo: ana.souza@example.com / password123
		</p>
	</div>
</div>
