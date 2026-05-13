import { superValidate } from 'sveltekit-superforms'
import { zod } from 'sveltekit-superforms/adapters'
import { profileSchema, passwordSchema, notificationsSchema } from '$lib/types/schemas'
import type { SuperValidated } from 'sveltekit-superforms'
import type { z } from 'zod/v3'

type ProfileData = z.infer<typeof profileSchema>
type PasswordData = z.infer<typeof passwordSchema>
type NotificationsData = z.infer<typeof notificationsSchema>

export async function load() {
	const [profileForm, passwordForm, notificationsForm] = await Promise.all([
		superValidate(
			{ name: 'Ana Souza', email: 'ana.souza@example.com', bio: '' },
			zod(profileSchema)
		),
		superValidate(zod(passwordSchema)),
		superValidate(
			{ emailNotifications: true, pushNotifications: false, weeklyDigest: true, securityAlerts: true },
			zod(notificationsSchema)
		)
	])

	return {
		profileForm: profileForm as unknown as SuperValidated<ProfileData>,
		passwordForm: passwordForm as unknown as SuperValidated<PasswordData>,
		notificationsForm: notificationsForm as unknown as SuperValidated<NotificationsData>
	}
}
