import { describe, it, expect } from 'vitest'
import { cn } from '$lib/utils'

describe('cn', () => {
	it('deve mesclar classes simples', () => {
		expect(cn('foo', 'bar')).toBe('foo bar')
	})

	it('deve sobrescrever classes conflitantes do Tailwind', () => {
		expect(cn('p-2', 'p-4')).toBe('p-4')
	})

	it('deve sobrescrever cores conflitantes', () => {
		expect(cn('text-red-500', 'text-blue-500')).toBe('text-blue-500')
	})

	it('deve ignorar valores falsy', () => {
		expect(cn('foo', false && 'bar', null, undefined, '')).toBe('foo')
	})

	it('deve suportar objetos condicionais', () => {
		expect(cn({ 'text-red-500': true, 'text-blue-500': false })).toBe('text-red-500')
	})

	it('deve retornar string vazia para nenhum argumento válido', () => {
		expect(cn(false, null, undefined)).toBe('')
	})

	it('deve combinar classes condicionais e strings', () => {
		const isActive = true
		expect(cn('base', isActive && 'active')).toBe('base active')
	})
})
