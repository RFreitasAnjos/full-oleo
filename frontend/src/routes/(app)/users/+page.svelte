<script lang="ts">
   let { data } = $props();

   const users = $derived(data.users.data);
</script>

<div class="space-y-6">
   <div>
      <h2 class="text-2xl font-semibold tracking-tight">
         Usuários
      </h2>

      <p class="text-muted-foreground">
         Gerencie os usuários do sistema.
      </p>
   </div>

   <div class="overflow-hidden rounded-md border">
      <table class="w-full border-collapse text-left">
         <thead class="bg-muted">
            <tr>
               <th class="px-4 py-2 text-sm font-medium text-muted-foreground">
                  ID
               </th>

               <th class="px-4 py-2 text-sm font-medium text-muted-foreground">
                  Nome
               </th>

               <th class="px-4 py-2 text-sm font-medium text-muted-foreground">
                  E-mail
               </th>

               <th class="px-4 py-2 text-sm font-medium text-muted-foreground">
                  Ações
               </th>
            </tr>
         </thead>

         <tbody>
            {#each users as user}
               <tr class="border-t">
                  <td class="px-4 py-2 text-sm">
                     #{user.id}
                  </td>

                  <td class="px-4 py-2 text-sm">
                     {user.name}
                  </td>

                  <td class="px-4 py-2 text-sm">
                     {user.email}
                  </td>

                  <td class="px-4 py-2 text-sm">
                     <div class="flex gap-4">
                        <button class="text-blue-500 hover:underline">
                           Editar
                        </button>

                        <button class="text-red-500 hover:underline">
                           Excluir
                        </button>
                     </div>
                  </td>
               </tr>
            {/each}
         </tbody>
      </table>
   </div>
</div>