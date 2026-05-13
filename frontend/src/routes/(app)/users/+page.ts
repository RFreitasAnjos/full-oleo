import { getUsers } from '$lib/services/user.service'

export async function load() {
   const users = await getUsers()

   return {
      users
   }
}