<script lang="ts">
	import type { Product } from '$lib/types/products.types'
	import * as Card from '$lib/components/ui/card'
	import { Badge } from '$lib/components/ui/badge'
	import { Button } from '$lib/components/ui/button'
	import { Package, Pencil, Trash2 } from '@lucide/svelte'

	interface Props {
		product: Product
		onEdit?: (product: Product) => void
		onDelete?: (product: Product) => void
	}

	let { product, onEdit, onDelete }: Props = $props()

	function formatPrice(value: number): string {
		return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
	}

	type StockStatus = { label: string; variant: 'default' | 'secondary' | 'destructive' }

	function getStockStatus(stock: number): StockStatus {
		if (stock > 50) return { label: 'Em estoque', variant: 'default' }
		if (stock > 10) return { label: 'Estoque baixo', variant: 'secondary' }
		return { label: 'Crítico', variant: 'destructive' }
	}

	const stockStatus = $derived(getStockStatus(product.stock))
</script>

<Card.Root class="group/product-card flex h-full flex-col transition-shadow duration-200 hover:shadow-md">
	<!-- Imagem -->
	<div class="relative h-40 overflow-hidden rounded-t-xl bg-muted">
		{#if product.imgUrl}
			<img
				src={product.imgUrl}
				alt={product.name}
				class="h-full w-full object-cover transition-transform duration-300 group-hover/product-card:scale-105"
				onerror={(e) => {
					;(e.currentTarget as HTMLImageElement).style.display = 'none'
				}}
			/>
		{:else}
			<div class="flex h-full w-full items-center justify-center">
				<Package class="h-12 w-12 text-muted-foreground/40" />
			</div>
		{/if}

		<!-- Badge de estoque sobreposta -->
		<div class="absolute right-2 top-2">
			<Badge variant={stockStatus.variant} class="text-[10px]">
				{stockStatus.label}
			</Badge>
		</div>
	</div>

	<Card.Header class="pb-2 pt-4">
		<div class="flex items-start justify-between gap-2">
			<Card.Title class="line-clamp-1 text-sm font-semibold leading-tight">
				{product.name}
			</Card.Title>
		</div>
		<Card.Description class="text-xs font-medium text-muted-foreground">
			{product.brand}
		</Card.Description>
	</Card.Header>

	<Card.Content class="flex-1 pb-3">
		<p class="line-clamp-2 text-xs text-muted-foreground">{product.description}</p>

		<div class="mt-3 flex items-end justify-between">
			<span class="text-base font-bold text-foreground">
				{formatPrice(product.price)}
			</span>
			<span class="text-xs text-muted-foreground">
				{product.stock} un. em estoque
			</span>
		</div>
	</Card.Content>

	<Card.Footer class="flex gap-2 border-t border-border pt-3">
		<Button
			variant="outline"
			size="sm"
			class="flex-1 text-xs"
			onclick={() => onEdit?.(product)}
		>
			<Pencil class="mr-1.5 h-3 w-3" />
			Editar
		</Button>
		<Button
			variant="ghost"
			size="sm"
			class="flex-1 text-xs text-destructive hover:bg-destructive/10 hover:text-destructive"
			onclick={() => onDelete?.(product)}
		>
			<Trash2 class="mr-1.5 h-3 w-3" />
			Excluir
		</Button>
	</Card.Footer>
</Card.Root>
