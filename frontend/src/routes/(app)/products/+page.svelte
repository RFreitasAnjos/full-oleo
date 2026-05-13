<script lang="ts">
	import type { Product } from '$lib/types/products.types'
	import { Button } from '$lib/components/ui/button'
	import { Plus, Package } from '@lucide/svelte'
	import ProductCard from '$lib/components/products/ProductCard.svelte'
	import ProductEditDialog from '$lib/components/products/ProductEditDialog.svelte'
	import ProductDeleteDialog from '$lib/components/products/ProductDeleteDialog.svelte'

	let { data } = $props()

	let products = $state(data.products.data)

	let editOpen = $state(false)
	let deleteOpen = $state(false)
	let selectedProduct = $state<Product | null>(null)

	function handleEdit(product: Product): void {
		selectedProduct = product
		editOpen = true
	}

	function handleDelete(product: Product): void {
		selectedProduct = product
		deleteOpen = true
	}

	function handleSaved(updated: Product): void {
		products = products.map((p) => (p.id === updated.id ? updated : p))
		editOpen = false
		selectedProduct = null
	}

	function handleDeleted(id: string): void {
		products = products.filter((p) => p.id !== id)
		deleteOpen = false
		selectedProduct = null
	}

	function closeEdit(): void {
		editOpen = false
		selectedProduct = null
	}

	function closeDelete(): void {
		deleteOpen = false
		selectedProduct = null
	}
</script>

<div class="space-y-6">
	<!-- Header da página -->
	<div class="flex items-center justify-between">
		<div>
			<h2 class="text-2xl font-bold text-foreground">Produtos</h2>
			<p class="mt-1 text-sm text-muted-foreground">
				{products.length} produto{products.length !== 1 ? 's' : ''} cadastrado{products.length !== 1
					? 's'
					: ''}
			</p>
		</div>

		<Button size="sm" class="gap-2">
			<Plus class="h-4 w-4" />
			Novo Produto
		</Button>
	</div>

	<!-- Grid de cards -->
	{#if products.length > 0}
		<div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
			{#each products as product (product.id)}
				<ProductCard {product} onEdit={handleEdit} onDelete={handleDelete} />
			{/each}
		</div>
	{:else}
		<!-- Estado vazio -->
		<div class="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card py-20">
			<Package class="mb-4 h-12 w-12 text-muted-foreground/40" />
			<p class="text-sm font-medium text-foreground">Nenhum produto cadastrado</p>
			<p class="mt-1 text-xs text-muted-foreground">Clique em "Novo Produto" para começar.</p>
		</div>
	{/if}
</div>

<ProductEditDialog
	product={selectedProduct}
	bind:open={editOpen}
	onClose={closeEdit}
	onSaved={handleSaved}
/>

<ProductDeleteDialog
	product={selectedProduct}
	bind:open={deleteOpen}
	onClose={closeDelete}
	onDeleted={handleDeleted}
/>
