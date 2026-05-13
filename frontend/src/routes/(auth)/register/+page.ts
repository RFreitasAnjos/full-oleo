import { superValidate } from 'sveltekit-superforms'
import { zod } from 'sveltekit-superforms/adapters'
import { registerSchema } from '$lib/types/schemas'
import type { SuperValidated } from 'sveltekit-superforms'
import type { z } from 'zod/v3'

type RegisterData = z.infer<typeof registerSchema>

export async function load() {
	return {
		form: (await superValidate(zod(registerSchema))) as unknown as SuperValidated<RegisterData>
	}
}
