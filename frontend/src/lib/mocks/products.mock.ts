import type { Product } from '$lib/types/products.types'

export const productsMock: Product[] = [
   {
      id: '1',
      imgUrl: 'https://example.com/oleo-5w30.jpg',
      name: 'Óleo Automotivo 5W-30',
      brand: 'Mobil',
      description: 'Óleo mineral de alta qualidade para motores de gasolina',
      price: 29.99,
      stock: 150,
      createdAt: '2025-01-10T10:00:00Z',
      updatedAt: '2025-01-10T10:00:00Z'
   },
   {
      id: '2',
      imgUrl: 'https://example.com/oleo-10w40.jpg',
      name: 'Óleo Automotivo 10W-40',
      brand: 'Valvoline',
      description: 'Óleo sintético com proteção superior',
      price: 34.99,
      stock: 100,
      createdAt: '2025-02-15T09:30:00Z',
      updatedAt: '2025-03-01T08:00:00Z'
   },
   {
      id: '3',
      imgUrl: 'https://example.com/oleo-15w50.jpg',
      name: 'Óleo Automotivo 15W-50',
      brand: 'Castrol',
      description: 'Óleo para motores de alta performance',
      price: 39.99,
      stock: 80,
      createdAt: '2025-04-20T14:00:00Z',
      updatedAt: '2025-04-20T14:00:00Z'
   },
   {
      id: '4',
      imgUrl: 'https://example.com/oleo-0w20.jpg',
      name: 'Óleo Automotivo 0W-20',
      brand: 'Mobil',
      description: 'Óleo econômico com fluidez a frio',
      price: 24.99,
      stock: 200,
      createdAt: '2025-03-05T11:00:00Z',
      updatedAt: '2025-05-01T16:00:00Z'
   },
   {
      id: '5',
      imgUrl: 'https://example.com/oleo-5w40.jpg',
      name: 'Óleo Automotivo 5W-40',
      brand: 'Shell',
      description: 'Óleo premium com aditivos avançados',
      price: 32.99,
      stock: 120,
      createdAt: '2025-01-22T08:00:00Z',
      updatedAt: '2025-01-22T08:00:00Z'
   }
]