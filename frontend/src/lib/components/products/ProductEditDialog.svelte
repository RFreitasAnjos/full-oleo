<script lang="ts">
	import type { Product } from '$lib/types/products.types'
	import { updateProduct } from '$lib/services/product.service'
	import * as Dialog from '$lib/components/ui/dialog'
	import { Button } from '$lib/components/ui/button'
	import { Input } from '$lib/components/ui/input'
	import { Label } from '$lib/components/ui/label'
	import { ImageIcon, Loader2 } from '@lucide/svelte'

	interface Props {
		product: Product | null
		open: boolean
		onClose: () => void
		onSaved: (updated: Product) => void
	}

	let { product, open = $bindable(), onClose, onSaved }: Props = $props()

	// Campos do formulário — sincronizados quando `product` muda
	let name = $state('')
	let brand = $state('')
	let description = $state('')
	let price = $state('')
	let stock = $state('')
	let imgUrl = $state('')
	let saving = $state(false)
	let imgError = $state(false)

	// Preenche os campos toda vez que o produto selecionado mudar
	$effect(() => {
		if (product) {
			name = product.name
			brand = product.brand
			description = product.description
			price = String(product.price)
			stock = String(product.stock)
			imgUrl = product.imgUrl ?? ''
			imgError = false
		}
	})

	async function handleSubmit(e: SubmitEvent): Promise<void> {
		e.preventDefault()
		if (!product) return

		saving = true
		try {
			const updated = await updateProduct(product.id, {
				name: name.trim(),
				brand: brand.trim(),
				description: description.trim(),
				price: parseFloat(price),
				stock: parseInt(stock, 10),
				imgUrl: imgUrl.trim() || undefined
			})
			onSaved(updated)
		} finally {
			saving = false
		}
	}

	function handleImgInput(): void {
		imgError = false
	}
</script>

<Dialog.Root bind:open>
	<Dialog.Content class="max-w-lg">
		<Dialog.Header>
			<Dialog.Title>Editar Produto</Dialog.Title>
			<Dialog.Description>
				Atualize as informações do produto. Clique em salvar para confirmar.
			</Dialog.Description>
		</Dialog.Header>

		<form onsubmit={handleSubmit} class="space-y-4 py-2">
			<!-- Imagem -->
			<div class="space-y-2">
				<Label for="edit-imgUrl">URL da Imagem</Label>
				<div class="flex gap-3">
					<!-- Preview -->
					<div class="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border bg-muted">
						{#if imgUrl && !imgError}
							<img
								src={imgUrl}
								alt="Preview"
								class="h-full w-full object-cover"
								onerror={() => (imgError = true)}
							/>
						{:else}
							<ImageIcon class="h-6 w-6 text-muted-foreground/40" />
						{/if}
					</div>
					<Input
						id="edit-imgUrl"
						bind:value={imgUrl}
						oninput={handleImgInput}
						placeholder="https://exemplo.com/imagem.jpg"
						class="flex-1"
					/>
				</div>
			</div>

			<!-- Nome + Marca -->
			<div class="grid grid-cols-2 gap-3">
				<div class="space-y-2">
					<Label for="edit-name">Nome</Label>
					<Input id="edit-name" bind:value={name} placeholder="Nome do produto" required />
				</div>
				<div class="space-y-2">
					<Label for="edit-brand">Marca</Label>
					<Input id="edit-brand" bind:value={brand} placeholder="Marca" required />
				</div>
			</div>

			<!-- Descrição -->
			<div class="space-y-2">
				<Label for="edit-description">Descrição</Label>
				<textarea
					id="edit-description"
					bind:value={description}
					placeholder="Descrição do produto"
					rows={3}
					class="w-full resize-none rounded-md border border-input bg-transparent px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50"
				></textarea>
			</div>

			<!-- Preço + Estoque -->
			<div class="grid grid-cols-2 gap-3">
				<div class="space-y-2">
					<Label for="edit-price">Preço (R$)</Label>
					<Input
						id="edit-price"
						bind:value={price}
						type="number"
						min="0"
						step="0.01"
						placeholder="0,00"
						required
					/>
				</div>
				<div class="space-y-2">
					<Label for="edit-stock">Estoque (un.)</Label>
					<Input
						id="edit-stock"
						bind:value={stock}
						type="number"
						min="0"
						step="1"
						placeholder="0"
						required
					/>
				</div>
			</div>

			<Dialog.Footer class="pt-2">
				<Button type="button" variant="outline" onclick={onClose} disabled={saving}>
					Cancelar
				</Button>
				<Button type="submit" disabled={saving} class="gap-2">
					{#if saving}
						<Loader2 class="h-4 w-4 animate-spin" />
						Salvando...
					{:else}
						Salvar alterações
					{/if}
				</Button>
			</Dialog.Footer>
		</form>
	</Dialog.Content>
</Dialog.Root>
