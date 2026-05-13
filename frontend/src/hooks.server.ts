import type { Handle } from '@sveltejs/kit'

export const handle: Handle = async ({ event, resolve }) => {
	// Futuramente: validar JWT do cookie e popular event.locals.user
	// const token = event.cookies.get('access_token')
	// if (token) { event.locals.user = await validateToken(token) }

	const response = await resolve(event)
	return response
}
