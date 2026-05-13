import { getProducts } from '$lib/services/product.service'

async function load() {
   const products = await getProducts()

   return {
      products
   }
}

export { load }