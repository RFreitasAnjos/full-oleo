# Diretrizes do Projeto Copilot

## Visão Geral do Projeto
Este projeto é um frontend moderno construído com SvelteKit utilizando:
- SvelteKit
- TypeScript
- TailwindCSS
- shadcn-svelte

O objetivo inicial do projeto é criar um protótipo visual funcional utilizando dados mockados antes da integração com o backend NestJS.

A arquitetura deve priorizar:
- Componentização
- Reutilização
- Escalabilidade
- Baixo acoplamento
- Fácil manutenção
- Separação de responsabilidades

---

# Stack Principal

## Frontend
- SvelteKit
- TypeScript
- TailwindCSS
- shadcn-svelte
- Lucide Icons

## Futuro Backend
- NestJS
- Fastify
- PostgreSQL

---

# Estrutura de Pastas

```txt
src/
│
├── lib/
│   │
│   ├── components/
│   │   ├── ui/                # Componentes gerados pelo shadcn-svelte
│   │   ├── layout/            # Sidebar, Header, Navbar
│   │   ├── dashboard/         # Componentes específicos do dashboard
│   │   ├── forms/             # Inputs e formulários customizados
│   │   ├── tables/            # Tabelas e grids
│   │   └── shared/            # Componentes compartilhados
│   │
│   ├── services/              # Camada de comunicação com APIs
│   │
│   ├── mocks/                 # Dados mockados
│   │
│   ├── stores/                # Stores globais do Svelte
│   │
│   ├── types/                 # Interfaces e tipos TypeScript
│   │
│   ├── utils/                 # Helpers e funções utilitárias
│   │
│   ├── hooks/                 # Hooks/utilidades reutilizáveis
│   │
│   └── constants/             # Constantes globais
│
├── routes/
│   │
│   ├── (app)/                 # Área autenticada
│   │   ├── dashboard/
│   │   ├── users/
│   │   ├── settings/
│   │   └── +layout.svelte
│   │
│   ├── (auth)/                # Área pública/autenticação
│   │   ├── login/
│   │   └── register/
│   │
│   └── +page.svelte
│
├── app.html
├── app.css
└── hooks.server.ts
```

---

# Convenções do Projeto

## Componentes

- Sempre utilizar componentes Svelte.
- Componentes devem ser pequenos e reutilizáveis.
- Separar lógica de apresentação.
- Evitar componentes gigantes.
- Priorizar composição.

## Nomeação

### Componentes
Use PascalCase:

```txt
Sidebar.svelte
UserCard.svelte
DashboardHeader.svelte
```

### Serviços
Use kebab-case:

```txt
user.service.ts
auth.service.ts
payment.service.ts
```

### Mocks

```txt
users.mock.ts
payments.mock.ts
```

### Types

```txt
user.type.ts
payment.type.ts
```

---

# Regras de Código

- Sempre use TypeScript.
- Nunca utilizar `any`.
- Preferir `interface` ao invés de `type` para objetos.
- Utilizar tipagem explícita em:
  - props
  - services
  - stores
  - retornos de funções

- Nunca deixar funções sem tipo de retorno.
- Evitar lógica complexa diretamente no componente `.svelte`.
- Extrair lógica para:
  - services
  - utils
  - hooks

---

# Padrão de Componentes

## Exemplo recomendado

```svelte
<script lang="ts">
  interface Props {
    title: string
  }

  let { title }: Props = $props()
</script>

<h1>{title}</h1>
```

---

# Padrão de Serviços

Todos os acessos externos devem passar pela camada `services`.

## Exemplo

```ts
import { usersMock } from '$lib/mocks/users.mock'

export async function getUsers() {
  await new Promise((resolve) => setTimeout(resolve, 500))

  return usersMock
}
```

---

# Mock First Architecture

Durante a fase inicial:
- NÃO consumir APIs reais.
- Utilizar mocks centralizados.
- Simular latência com `setTimeout`.
- Estruturar services como se fossem APIs reais.

Objetivo:
Facilitar substituição futura para integração com NestJS sem alterar componentes visuais.

---

# Regras do shadcn-svelte

- Componentes gerados pelo `shadcn-svelte` ficam em:
  
```txt
src/lib/components/ui/
```

- Evitar modificar diretamente componentes internos da biblioteca.
- Criar wrappers/componentes customizados fora da pasta `ui`.

## Correto

```txt
components/layout/sidebar.svelte
components/forms/user-form.svelte
```

---

# Estilização

## TailwindCSS

- Utilizar TailwindCSS para toda estilização.
- Evitar CSS inline.
- Evitar arquivos CSS separados sem necessidade.
- Priorizar classes utilitárias.

## Design System

Utilizar:
- spacing consistente
- bordas arredondadas
- dark mode
- componentes reutilizáveis
- responsividade desde o início

---

# Dark Mode

O projeto deve suportar dark mode desde o início.

Preferência:
- Utilizar `class` strategy do Tailwind.
- Componentes devem funcionar em ambos os temas.

---

# Estado Global

Preferência:
- Stores nativas do Svelte.
- Evitar bibliotecas complexas de estado inicialmente.

## Exemplo

```ts
import { writable } from 'svelte/store'

export const sidebarOpen = writable(false)
```

---

# Padrões de Rotas

## Área autenticada

```txt
routes/(app)/
```

## Área pública

```txt
routes/(auth)/
```

Os grupos NÃO devem aparecer na URL.

---

# Load Functions

Sempre utilizar `+page.ts` para carregamento de dados.

## Exemplo

```ts
import { getUsers } from '$lib/services/user.service'

export async function load() {
  const users = await getUsers()

  return {
    users
  }
}
```

---

# Bibliotecas Permitidas

## UI
- shadcn-svelte

## Ícones
- @lucide/svelte

## Forms
- Superforms
- Zod

## Tabelas
- TanStack Table

## HTTP
- axios

---

# Regras de API

- Toda chamada HTTP deve passar pelos `services`.
- Nunca chamar APIs diretamente nos componentes.
- Todas as respostas devem ser tipadas.
- Criar interfaces para requests/responses.

---

# Regras de Responsividade

Todo componente deve funcionar:
- mobile
- tablet
- desktop

Priorizar abordagem mobile-first.

---

# Boas Práticas

## Faça
- Componentes pequenos
- Código reutilizável
- Tipagem forte
- Estrutura limpa
- Separação de responsabilidades

## Evite
- Arquivos gigantes
- Lógica complexa em componentes
- CSS manual excessivo
- Duplicação de código
- Acoplamento entre telas

---

# Objetivo da Arquitetura

A arquitetura deve permitir:
- troca fácil dos mocks por APIs reais
- escalabilidade futura
- integração com NestJS
- fácil manutenção
- reutilização de componentes
- onboarding rápido de novos desenvolvedores

---

# Testes

## Framework
- Vitest

## Regras
- Escrever testes unitários para:
  - utils
  - services
  - stores
  - hooks

- Priorizar testes de comportamento.
- Evitar testes acoplados à implementação.

---

# Padrão Visual

O projeto deve seguir:
- visual moderno
- minimalista
- estilo dashboard SaaS
- espaçamento consistente
- cards limpos
- sidebar moderna
- dark mode elegante

Referências:
- Linear
- Vercel
- Stripe
- Notion
- Raycast