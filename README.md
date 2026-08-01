# Customer Service Request Portal

SPA em React + TypeScript para gestão de pedidos de assistência ao cliente,
construída sobre a API descrita em `frontend-challenge-api_openapi.yaml`.

> Estrutura inicial gerada como ponto de partida. Preencher cada secção
> abaixo à medida que as decisões forem tomadas — é isto que é avaliado.

## Visão geral da solução
_TODO_

## Tecnologias e bibliotecas escolhidas
_TODO — justificar: React Query, react-oidc-context, react-hook-form + zod, MSW, etc._

## Arquitetura
- `src/modules/<nome>` — um módulo por feature de negócio:
  - `<nome>.services.ts` — chamadas HTTP do módulo (usa o axios de `shared/lib`)
  - `<nome>.types.ts` — tipos do domínio do módulo
  - `components/`, `hooks/`, `pages/` — específicos do módulo
- `src/shared` — reutilizado por mais de um módulo (`lib/axios.ts`, `components`, `hooks`, `utils`)
- `src/auth` — configuração e guarda de rotas OIDC
- `src/routes` — definição das rotas (react-router)
- `src/mocks` — MSW (handlers, worker de browser, server de testes)
- `public/` — ficheiros estáticos servidos tal e qual (favicon, robots.txt, etc.)

_TODO — expandir com diagrama se fizer sentido._

## Setup local
```bash
npm install
cp .env.example .env
npm run dev
```

## Configuração do provider OIDC
_TODO — passos para configurar Keycloak/Auth0 (client id, redirect URIs, scopes)._

## Variáveis de ambiente
Ver `.env.example`.

## Abordagem de mocking da API
Mock Service Worker (`src/mocks`), ativado via `VITE_USE_API_MOCKS=true`.
_TODO — detalhar cobertura de cenários de erro._

## Comandos
```bash
npm run dev      # servidor de desenvolvimento
npm run lint      # eslint
npm run test      # vitest
npm run build     # build de produção
```

## Estratégia de testes
_TODO_

## Workflow de GitHub Actions
Ver `.github/workflows/ci.yml` — lint, test e build em cada push/PR para `main`.

## Segurança e acessibilidade
_TODO_

## Limitações conhecidas
_TODO_
