import { z } from 'zod/v3'

export const loginSchema = z.object({
	email: z.string().email('E-mail inválido'),
	password: z.string().min(6, 'Senha deve ter no mínimo 6 caracteres')
})

export const registerSchema = z
	.object({
		name: z.string().min(2, 'Nome deve ter no mínimo 2 caracteres'),
		email: z.string().email('E-mail inválido'),
		password: z.string().min(6, 'Senha deve ter no mínimo 6 caracteres'),
		passwordConfirm: z.string()
	})
	.refine((data) => data.password === data.passwordConfirm, {
		message: 'As senhas não coincidem',
		path: ['passwordConfirm']
	})

export const profileSchema = z.object({
	name: z.string().min(2, 'Nome deve ter no mínimo 2 caracteres'),
	email: z.string().email('E-mail inválido'),
	bio: z.string().max(160, 'Máximo de 160 caracteres').optional()
})

export const passwordSchema = z
	.object({
		currentPassword: z.string().min(6, 'Senha deve ter no mínimo 6 caracteres'),
		newPassword: z.string().min(6, 'Senha deve ter no mínimo 6 caracteres'),
		confirmPassword: z.string()
	})
	.refine((data) => data.newPassword === data.confirmPassword, {
		message: 'As senhas não coincidem',
		path: ['confirmPassword']
	})

export const notificationsSchema = z.object({
	emailNotifications: z.boolean(),
	pushNotifications: z.boolean(),
	weeklyDigest: z.boolean(),
	securityAlerts: z.boolean()
})

export type LoginSchema = typeof loginSchema
export type RegisterSchema = typeof registerSchema
export type ProfileSchema = typeof profileSchema
export type PasswordSchema = typeof passwordSchema
export type NotificationsSchema = typeof notificationsSchema
