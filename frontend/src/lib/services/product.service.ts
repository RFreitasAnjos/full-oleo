import { productsMock } from "$lib/mocks/products.mock";
import type { Product, CreateProductDto, UpdateProductDto } from "$lib/types/products.types";
import type { PaginatedResponse } from "$lib/types/api.type";

async function getProducts(): Promise<PaginatedResponse<Product>> {
   await new Promise((resolve) => setTimeout(resolve, 400))

   return {
      data: productsMock,
      total: productsMock.length,
      page: 1,
      perPage: 10,
      totalPages: 1
   }
}

async function getProductById(id: string): Promise<Product | null> {
   await new Promise((resolve) => setTimeout(resolve, 300))

   return productsMock.find((u) => u.id === id) ?? null
}

async function createProduct(dto: CreateProductDto): Promise<Product> {
   await new Promise((resolve) => setTimeout(resolve, 500))

   const newProduct: Product = {
      id: String(Date.now()),
      ...dto,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
   }

   productsMock.push(newProduct)
   return newProduct
}

async function updateProduct(id: string, dto: UpdateProductDto): Promise<Product> {
   await new Promise((resolve) => setTimeout(resolve, 400))

   const index = productsMock.findIndex((u) => u.id === id)
   if (index === -1) throw new Error('Produto não encontrado')

   productsMock[index] = {
      ...productsMock[index],
      ...dto,
      updatedAt: new Date().toISOString()
   }
   return productsMock[index]
}

async function deleteProduct(id: string): Promise<void> {
   await new Promise((resolve) => setTimeout(resolve, 400))

   const index = productsMock.findIndex((u) => u.id === id)
   if (index === -1) throw new Error('Produto não encontrado')

   productsMock.splice(index, 1)
}

export { getProducts, getProductById, createProduct, updateProduct, deleteProduct }