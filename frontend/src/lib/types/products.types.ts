export interface Product {
   id: string
   name: string
   description: string
   price: number
   createdAt: string
   updatedAt: string
}

export interface CreateProductDto {
   name: string
   description: string
   price: number
   createdAt?: string
}

export interface UpdateProductDto {
   name?: string
   description?: string
   price?: number
   updatedAt?: string
}