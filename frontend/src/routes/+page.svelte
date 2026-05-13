<script lang="ts">
	import { Button } from '$lib/components/ui/button';
	import { APP_NAME, ROUTES } from '$lib/constants/app.constants';
	import { LayoutDashboard, Droplets } from '@lucide/svelte';
	import backgroundGifDesktop from '$lib/assets/Texto do seu parágrafo.gif';
	import backgroundGifMobile from '$lib/assets/download.gif';
</script>

<svelte:head>
	<title>{APP_NAME}</title>
</svelte:head>

<!-- Desktop background -->
<div
	class="hidden min-h-screen flex-col md:flex"
	style="background-image: url('{backgroundGifDesktop}'); background-size: cover; background-position: center; background-repeat: no-repeat;"
>
	<!-- Navbar -->
	<header class="flex h-14 items-center justify-between border-b border-border bg-amber-50 px-6">
		<div class="flex items-center gap-2">
			<div class="flex h-7 w-7 items-center justify-center rounded-md bg-primary">
				<Droplets class="h-4 w-4 text-primary-foreground" />
			</div>
			<span class="text-sm font-bold text-foreground">{APP_NAME}</span>
		</div>
		<div class="flex items-center gap-2">
			<Button variant="ghost" size="sm" href={ROUTES.LOGIN}>Entrar</Button>
			<Button size="sm" href={ROUTES.REGISTER}>Criar conta</Button>
		</div>
	</header>

	<!-- Hero desktop -->
	<main class="flex flex-1 flex-col items-start justify-end px-16 pb-16">
		<h1 class="mb-3 text-5xl font-bold tracking-tight text-white drop-shadow">
			Bem-vindo ao <span class="text-primary">{APP_NAME}</span>
		</h1>
		<p class="mb-8 max-w-lg text-base text-white/80 drop-shadow">
			Gerencie seus produtos, pedidos e clientes em um único lugar. Simples, rápido e eficiente.
		</p>
		<div class="flex gap-3">
			<Button size="lg" href={ROUTES.DASHBOARD} class="gap-2">
				<LayoutDashboard class="h-4 w-4" />
				Acessar Dashboard
			</Button>
			<Button size="lg" variant="outline" href={ROUTES.REGISTER} class="bg-white/10 text-white backdrop-blur-sm hover:bg-white/20 border-white/40">
				Criar conta grátis
			</Button>
		</div>
	</main>

	<!-- Footer -->
	<footer class="border-t border-border bg-amber-50 px-6 py-4 text-center text-xs text-muted-foreground">
		© {new Date().getFullYear()} {APP_NAME}. Todos os direitos reservados.
	</footer>
</div>

<!-- Mobile background -->
<div
	class="flex min-h-screen flex-col md:hidden"
	style="background-image: url('{backgroundGifMobile}'); background-size: cover; background-position: center; background-repeat: no-repeat;"
>
	<!-- Navbar -->
	<header class="flex h-14 items-center justify-between border-b border-white/20 bg-black/30 px-4 backdrop-blur-sm">
		<div class="flex items-center gap-2">
			<div class="flex h-7 w-7 items-center justify-center rounded-md bg-primary">
				<Droplets class="h-4 w-4 text-primary-foreground" />
			</div>
			<span class="text-sm font-bold text-white">{APP_NAME}</span>
		</div>
		<div class="flex items-center gap-2">
			<Button variant="ghost" size="sm" href={ROUTES.LOGIN} class="text-white hover:bg-white/10">Entrar</Button>
			<Button size="sm" href={ROUTES.REGISTER}>Criar conta</Button>
		</div>
	</header>

	<!-- Hero mobile -->
	<main class="flex flex-1 flex-col items-center justify-end px-6 pb-12 text-center">
		<div class="w-full rounded-2xl bg-black/40 p-6 backdrop-blur-md">
			<h1 class="mb-3 text-3xl font-bold tracking-tight text-white">
				Bem-vindo ao <span class="text-primary">{APP_NAME}</span>
			</h1>
			<p class="mb-6 text-sm text-white/80">
				Gerencie seus produtos, pedidos e clientes em um único lugar.
			</p>
			<div class="flex flex-col gap-3">
				<Button size="lg" href={ROUTES.DASHBOARD} class="w-full gap-2">
					<LayoutDashboard class="h-4 w-4" />
					Acessar Dashboard
				</Button>
				<Button size="lg" variant="outline" href={ROUTES.REGISTER} class="w-full border-white/40 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20">
					Criar conta grátis
				</Button>
			</div>
		</div>
	</main>

	<!-- Footer -->
	<footer class="bg-black/30 px-4 py-3 text-center text-xs text-white/60 backdrop-blur-sm">
		© {new Date().getFullYear()} {APP_NAME}. Todos os direitos reservados.
	</footer>
</div>
