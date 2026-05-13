export interface Product {
   id: string
   imgUrl?: string
   name: string
   brand: string
   price: number
   description: string
   stock: number
   createdAt: string
   updatedAt: string
}

export interface CreateProductDto {
   imgUrl?: string
   name: string
   brand: string
   description: string
   price: number
   stock: number
   createdAt?: string
}

export interface UpdateProductDto {
   imgUrl?: string
   name?: string
   brand?: string
   description?: string
   price?: number
   stock?: number
   updatedAt?: string
}