import { superValidate } from 'sveltekit-superforms'
import { zod } from 'sveltekit-superforms/adapters'
import { loginSchema } from '$lib/types/schemas'
import type { SuperValidated } from 'sveltekit-superforms'
import type { z } from 'zod/v3'

type LoginData = z.infer<typeof loginSchema>

export async function load() {
	return {
		form: (await superValidate(zod(loginSchema))) as unknown as SuperValidated<LoginData>
	}
}
