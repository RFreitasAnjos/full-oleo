<script lang="ts">
	import type { Product } from '$lib/types/products.types'
	import { deleteProduct } from '$lib/services/product.service'
	import * as Dialog from '$lib/components/ui/dialog'
	import { Button } from '$lib/components/ui/button'
	import { Loader2, TriangleAlert } from '@lucide/svelte'

	interface Props {
		product: Product | null
		open: boolean
		onClose: () => void
		onDeleted: (id: string) => void
	}

	let { product, open = $bindable(), onClose, onDeleted }: Props = $props()

	let deleting = $state(false)

	async function handleConfirm(): Promise<void> {
		if (!product) return

		deleting = true
		try {
			await deleteProduct(product.id)
			onDeleted(product.id)
		} finally {
			deleting = false
		}
	}
</script>

<Dialog.Root bind:open>
	<Dialog.Content class="max-w-sm">
		<Dialog.Header>
			<div class="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-destructive/10">
				<TriangleAlert class="h-6 w-6 text-destructive" />
			</div>
			<Dialog.Title class="text-center">Excluir produto?</Dialog.Title>
			<Dialog.Description class="text-center">
				Tem certeza que deseja excluir
				{#if product}
					<span class="font-semibold text-foreground">"{product.name}"</span>?
				{:else}
					este produto?
				{/if}
				<br />
				Esta ação não pode ser desfeita.
			</Dialog.Description>
		</Dialog.Header>

		<Dialog.Footer class="mt-2 flex-row justify-center gap-3">
			<Button variant="outline" class="flex-1" onclick={onClose} disabled={deleting}>
				Não, cancelar
			</Button>
			<Button
				variant="destructive"
				class="flex-1 gap-2"
				onclick={handleConfirm}
				disabled={deleting}
			>
				{#if deleting}
					<Loader2 class="h-4 w-4 animate-spin" />
					Excluindo...
				{:else}
					Sim, excluir
				{/if}
			</Button>
		</Dialog.Footer>
	</Dialog.Content>
</Dialog.Root>
