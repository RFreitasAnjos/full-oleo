<script lang="ts">
	import { superForm } from 'sveltekit-superforms'
	import { zodClient } from 'sveltekit-superforms/adapters'
	import { User, Lock, Bell, Loader2, Check } from '@lucide/svelte'
	import * as Tabs from '$lib/components/ui/tabs'
	import { Button } from '$lib/components/ui/button'
	import { Input } from '$lib/components/ui/input'
	import { Label } from '$lib/components/ui/label'
	import { profileSchema, passwordSchema, notificationsSchema } from '$lib/types/schemas'
	import { authStore } from '$lib/stores/auth.store'
	import { themeStore, type Theme } from '$lib/stores/theme.store'
	import type { PageData } from './$types'

	let { data }: { data: PageData } = $props()

	// Profile form
	let profileSuccess = $state(false)
	const {
		form: profileForm,
		errors: profileErrors,
		enhance: profileEnhance,
		submitting: profileSubmitting
	} = superForm(data.profileForm, {
		validators: zodClient(profileSchema),
		SPA: true,
		onUpdate: async ({ form: f }) => {
			if (!f.valid) return
			await new Promise((r) => setTimeout(r, 500))
			authStore.updateUser({ name: f.data.name, email: f.data.email })
			profileSuccess = true
			setTimeout(() => (profileSuccess = false), 3000)
		}
	})

	// Password form
	let passwordSuccess = $state(false)
	const {
		form: passwordForm,
		errors: passwordErrors,
		enhance: passwordEnhance,
		submitting: passwordSubmitting,
		reset: resetPassword
	} = superForm(data.passwordForm, {
		validators: zodClient(passwordSchema),
		SPA: true,
		onUpdate: async ({ form: f }) => {
			if (!f.valid) return
			await new Promise((r) => setTimeout(r, 500))
			resetPassword()
			passwordSuccess = true
			setTimeout(() => (passwordSuccess = false), 3000)
		}
	})

	// Notifications form
	let notifSuccess = $state(false)
	const {
		form: notifForm,
		enhance: notifEnhance,
		submitting: notifSubmitting
	} = superForm(data.notificationsForm, {
		validators: zodClient(notificationsSchema),
		SPA: true,
		onUpdate: async ({ form: f }) => {
			if (!f.valid) return
			await new Promise((r) => setTimeout(r, 400))
			notifSuccess = true
			setTimeout(() => (notifSuccess = false), 3000)
		}
	})

	const themeOptions: { value: Theme; label: string }[] = [
		{ value: 'light', label: 'Claro' },
		{ value: 'dark', label: 'Escuro' },
		{ value: 'system', label: 'Sistema' }
	]
</script>

<div class="space-y-6">
	<div>
		<h2 class="text-2xl font-bold tracking-tight text-foreground">Configurações</h2>
		<p class="text-sm text-muted-foreground">Gerencie suas preferências de conta e aparência.</p>
	</div>

	<Tabs.Root value="profile">
		<Tabs.List class="w-full sm:w-auto">
			<Tabs.Trigger value="profile">
				<User class="mr-2 h-3.5 w-3.5" />
				Perfil
			</Tabs.Trigger>
			<Tabs.Trigger value="security">
				<Lock class="mr-2 h-3.5 w-3.5" />
				Segurança
			</Tabs.Trigger>
			<Tabs.Trigger value="notifications">
				<Bell class="mr-2 h-3.5 w-3.5" />
				Notificações
			</Tabs.Trigger>
		</Tabs.List>

		<!-- Profile tab -->
		<Tabs.Content value="profile" class="mt-6">
			<div class="rounded-xl border border-border bg-card shadow-sm">
				<div class="border-b border-border px-6 py-4">
					<h3 class="text-sm font-semibold text-foreground">Informações do perfil</h3>
					<p class="mt-0.5 text-xs text-muted-foreground">
						Atualize seu nome, e-mail e bio.
					</p>
				</div>

				<form method="POST" use:profileEnhance class="space-y-5 p-6">
					{#if profileSuccess}
						<div class="flex items-center gap-2 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-600 dark:text-emerald-400">
							<Check class="h-4 w-4 shrink-0" />
							Perfil atualizado com sucesso!
						</div>
					{/if}

					<div class="grid gap-5 sm:grid-cols-2">
						<div class="space-y-1.5">
							<Label for="name">Nome completo</Label>
							<Input
								id="name"
								type="text"
								bind:value={$profileForm.name}
								aria-invalid={!!$profileErrors.name}
							/>
							{#if $profileErrors.name}
								<p class="text-xs text-destructive">{$profileErrors.name}</p>
							{/if}
						</div>

						<div class="space-y-1.5">
							<Label for="email">E-mail</Label>
							<Input
								id="email"
								type="email"
								bind:value={$profileForm.email}
								aria-invalid={!!$profileErrors.email}
							/>
							{#if $profileErrors.email}
								<p class="text-xs text-destructive">{$profileErrors.email}</p>
							{/if}
						</div>
					</div>

					<div class="space-y-1.5">
						<Label for="bio">Bio <span class="text-muted-foreground">(opcional)</span></Label>
						<textarea
							id="bio"
							bind:value={$profileForm.bio}
							maxlength={160}
							rows={3}
							placeholder="Conte um pouco sobre você..."
							class="w-full resize-none rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
						></textarea>
						<p class="text-right text-xs text-muted-foreground">
							{($profileForm.bio ?? '').length}/160
						</p>
						{#if $profileErrors.bio}
							<p class="text-xs text-destructive">{$profileErrors.bio}</p>
						{/if}
					</div>

					<div class="flex justify-end">
						<Button type="submit" disabled={$profileSubmitting}>
							{#if $profileSubmitting}
								<Loader2 class="mr-2 h-4 w-4 animate-spin" />
								Salvando...
							{:else}
								Salvar alterações
							{/if}
						</Button>
					</div>
				</form>
			</div>
		</Tabs.Content>

		<!-- Security tab -->
		<Tabs.Content value="security" class="mt-6">
			<div class="rounded-xl border border-border bg-card shadow-sm">
				<div class="border-b border-border px-6 py-4">
					<h3 class="text-sm font-semibold text-foreground">Alterar senha</h3>
					<p class="mt-0.5 text-xs text-muted-foreground">
						Certifique-se de usar uma senha forte.
					</p>
				</div>

				<form method="POST" use:passwordEnhance class="space-y-5 p-6">
					{#if passwordSuccess}
						<div class="flex items-center gap-2 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-600 dark:text-emerald-400">
							<Check class="h-4 w-4 shrink-0" />
							Senha alterada com sucesso!
						</div>
					{/if}

					<div class="space-y-1.5">
						<Label for="currentPassword">Senha atual</Label>
						<Input
							id="currentPassword"
							type="password"
							placeholder="••••••••"
							bind:value={$passwordForm.currentPassword}
							aria-invalid={!!$passwordErrors.currentPassword}
						/>
						{#if $passwordErrors.currentPassword}
							<p class="text-xs text-destructive">{$passwordErrors.currentPassword}</p>
						{/if}
					</div>

					<div class="grid gap-5 sm:grid-cols-2">
						<div class="space-y-1.5">
							<Label for="newPassword">Nova senha</Label>
							<Input
								id="newPassword"
								type="password"
								placeholder="••••••••"
								bind:value={$passwordForm.newPassword}
								aria-invalid={!!$passwordErrors.newPassword}
							/>
							{#if $passwordErrors.newPassword}
								<p class="text-xs text-destructive">{$passwordErrors.newPassword}</p>
							{/if}
						</div>

						<div class="space-y-1.5">
							<Label for="confirmPassword">Confirmar senha</Label>
							<Input
								id="confirmPassword"
								type="password"
								placeholder="••••••••"
								bind:value={$passwordForm.confirmPassword}
								aria-invalid={!!$passwordErrors.confirmPassword}
							/>
							{#if $passwordErrors.confirmPassword}
								<p class="text-xs text-destructive">{$passwordErrors.confirmPassword}</p>
							{/if}
						</div>
					</div>

					<div class="flex justify-end">
						<Button type="submit" disabled={$passwordSubmitting}>
							{#if $passwordSubmitting}
								<Loader2 class="mr-2 h-4 w-4 animate-spin" />
								Alterando...
							{:else}
								Alterar senha
							{/if}
						</Button>
					</div>
				</form>
			</div>
		</Tabs.Content>

		<!-- Notifications tab -->
		<Tabs.Content value="notifications" class="mt-6 space-y-4">
			<div class="rounded-xl border border-border bg-card shadow-sm">
				<div class="border-b border-border px-6 py-4">
					<h3 class="text-sm font-semibold text-foreground">Notificações</h3>
					<p class="mt-0.5 text-xs text-muted-foreground">
						Escolha como e quando deseja ser notificado.
					</p>
				</div>

				<form method="POST" use:notifEnhance class="p-6">
					{#if notifSuccess}
						<div class="mb-5 flex items-center gap-2 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-600 dark:text-emerald-400">
							<Check class="h-4 w-4 shrink-0" />
							Preferências salvas!
						</div>
					{/if}

					<div class="space-y-5">
						{#each [
							{ field: 'emailNotifications', label: 'Notificações por e-mail', desc: 'Receba atualizações importantes no seu e-mail' },
							{ field: 'pushNotifications', label: 'Notificações push', desc: 'Receba alertas em tempo real no navegador' },
							{ field: 'weeklyDigest', label: 'Resumo semanal', desc: 'Um e-mail com o resumo da semana toda segunda-feira' },
							{ field: 'securityAlerts', label: 'Alertas de segurança', desc: 'Seja notificado sobre atividades suspeitas na conta' }
						] as item}
							<label class="flex cursor-pointer items-start gap-4">
								<div class="flex h-5 items-center">
									<input
										type="checkbox"
										bind:checked={$notifForm[item.field as keyof typeof $notifForm] as boolean}
										class="h-4 w-4 rounded border-input accent-primary"
									/>
								</div>
								<div class="space-y-0.5">
									<p class="text-sm font-medium text-foreground">{item.label}</p>
									<p class="text-xs text-muted-foreground">{item.desc}</p>
								</div>
							</label>
						{/each}
					</div>

					<div class="mt-6 flex justify-end">
						<Button type="submit" disabled={$notifSubmitting}>
							{#if $notifSubmitting}
								<Loader2 class="mr-2 h-4 w-4 animate-spin" />
								Salvando...
							{:else}
								Salvar preferências
							{/if}
						</Button>
					</div>
				</form>
			</div>

			<!-- Appearance card (stateless) -->
			<div class="rounded-xl border border-border bg-card shadow-sm">
				<div class="border-b border-border px-6 py-4">
					<h3 class="text-sm font-semibold text-foreground">Aparência</h3>
					<p class="mt-0.5 text-xs text-muted-foreground">
						Escolha o tema da interface.
					</p>
				</div>
				<div class="flex flex-wrap gap-3 p-6">
					{#each themeOptions as opt}
						<button
							onclick={() => themeStore.setTheme(opt.value)}
							class="flex items-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground {$themeStore === opt.value ? 'border-primary bg-accent text-accent-foreground' : 'text-muted-foreground'}"
						>
							{opt.label}
						</button>
					{/each}
				</div>
			</div>
		</Tabs.Content>
	</Tabs.Root>
</div>
