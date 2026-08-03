# Customer Service Request Portal

SPA em React + TypeScript para gestão de pedidos de assistência ao cliente,
desenvolvida para o desafio técnico da SDO Moçambique, com base no contrato
OpenAPI 3 fornecido (`frontend-challenge-api_openapi.yaml`).

A interface está em **português**, alinhada ao mercado da SDO em Moçambique.

## Visão geral da solução

A aplicação permite a um utilizador autenticado gerir pedidos de assistência
ao cliente: ver uma listagem paginada com pesquisa, filtros e ordenação,
consultar o detalhe de um pedido, criar um novo pedido e atualizar o estado
de um pedido existente, respeitando as transições de estado definidas no
contrato da API.

Como o desafio não disponibiliza um backend real, a API é simulada com
**MSW (Mock Service Worker)**, implementando o mesmo contrato, validação e
regras de negócio (paginação, filtros, ordenação, controlo de versão
otimista, transições de estado válidas) que um backend real teria.

## Tecnologias e bibliotecas escolhidas

| Categoria | Escolha | Justificação |
|---|---|---|
| Build tool | **Vite** | Arranque e HMR mais rápidos que CRA/webpack; suporte nativo a TS e ESM. |
| Routing | **React Router v6** | Solução de client-side routing madura e amplamente adotada; usa-se `useSearchParams` para sincronizar filtros/paginação/ordenação com a URL (estado partilhável, sobrevive a refresh e ao botão "voltar"). |
| Data fetching / cache | **TanStack Query (React Query)** | Gestão de cache, loading/erro e invalidação de queries sem estado global manual; `placeholderData` mantém dados anteriores visíveis durante um refetch (evita "piscar" a UI a cada pesquisa/filtro). |
| Tabela | **TanStack Table** (via um componente `OffsetDataTable`/`TableCore` reutilizado de projetos anteriores) | Headless, dá controlo total sobre paginação manual (server-side), ordenação por coluna e visibilidade de colunas, sem impor estilos. |
| Formulários | **react-hook-form** | Baixo overhead de re-render, boa integração com resolvers de validação externos. |
| Validação | **Zod** | O mesmo schema serve para validar o formulário (via `@hookform/resolvers/zod`) e para validar pedidos no mock da API (`src/mocks/handlers.ts`) — uma única fonte de verdade para as regras de validação em ambos os lados. |
| Estilos | **Tailwind CSS v4** | Utility-first, configuração de tema via `@theme` diretamente no CSS (sem `tailwind.config.js`). |
| Componentes de UI | **shadcn/ui** (estilo `base-nova`) | Componentes copiados para o repositório (não é uma dependência de pacote), o que permite adaptar cada primitivo (cores, variantes) ao tema do projeto. |
| Autenticação | **react-oidc-context** + **oidc-client-ts**, com **Auth0** como provider | Biblioteca standards-compliant (fala OIDC diretamente), não amarrada a um SDK proprietário — cumpre o requisito de usar "Keycloak, Auth0, ou outro provider standards-compliant". |
| Notificações | **react-hot-toast** | Feedback de sucesso/erro em ações como criar pedido. |
| Mock de API | **MSW (Mock Service Worker)** | Intercepta pedidos HTTP ao nível da rede (Service Worker no browser, `setupServer` nos testes) — a app fala com `axios` normalmente, sem saber que está a ser mockada; ver secção "Abordagem de mocking da API". |
| Testes | **Vitest + Testing Library** | Vitest integra-se nativamente com Vite (mesma config, sem duplicar); Testing Library incentiva testar comportamento visível ao utilizador, não detalhes de implementação. |
| Ícones | **lucide-react** e **react-icons** | shadcn/ui usa lucide por convenção; react-icons cobre ícones adicionais usados nos componentes reutilizados de outros projetos. |
| Datas | **date-fns** (com locale `pt`) | Formatação de datas na tabela (`dd/MM/yyyy`) consistente com o idioma da interface. |

Vários componentes de UI de baixo nível (inputs, tabela, paginação, estados
de vazio/erro, breadcrumb) foram **reutilizados de projetos anteriores** do
autor, em vez de escritos de raiz — mantêm-se as mesmas convenções de
projeto para projeto (props, nomenclatura, estrutura de pastas), o que
acelera o desenvolvimento sem sacrificar consistência.

## Arquitetura

```
src/
├── modules/<nome>/       # um módulo por feature de negócio (ex: requests)
│   ├── @types/            # tipos do domínio do módulo
│   ├── services/          # chamadas HTTP do módulo (usa o axios de shared/lib)
│   ├── schemas/input/     # schemas Zod de validação (formulários + mock da API)
│   ├── constants/         # listas estáticas (itens de select, etc.)
│   ├── hooks/
│   │   ├── filters/         # estado de filtros/ordenação sincronizado com a URL
│   │   ├── forms/           # "strategies" de formulário (ver abaixo)
│   │   └── mutations/       # useMutation (criar, atualizar estado)
│   ├── interfaces/        # contratos das strategies de formulário
│   ├── components/ui/     # componentes específicos do módulo (badges, dialogs, forms)
│   └── pages/              # páginas/rotas do módulo
│
├── shared/                # reutilizado por mais de um módulo
│   ├── lib/                 # axios, config transversal
│   ├── hooks/                # useDebounce, useUrlParams, etc.
│   ├── components/ui/        # componentes de UI genéricos (não específicos de domínio)
│   ├── shadcn/components/ui/ # primitivos shadcn/ui (copiados, não é dependência npm)
│   ├── api/formatters/       # tradução de erros de API para mensagens ao utilizador
│   └── constants/            # mapeamento de códigos de erro HTTP -> mensagem
│
├── auth/                  # configuração OIDC, guarda de rotas, callback de login
├── routes/                # definição das rotas (react-router)
├── mocks/                 # MSW: handlers, fixtures, "base de dados" em sessionStorage
└── lib/                   # utilitários gerais (cn(), query client do React Query)
```

**Padrão "strategy" nos formulários:** `ServiceRequestForm` e
`ServiceRequestStatusForm` são componentes de UI genéricos que recebem uma
`strategy` (`useCreateServiceRequestStrategy` /
`useUpdateServiceRequestStatusStrategy`) contendo o schema, os campos
obrigatórios/visíveis/desativados, os textos dos botões e a função de
submissão. Isto permite ao mesmo componente de formulário servir para criar
e (potencialmente) editar, sem duplicar JSX.

**Regra de fronteira entre módulos:** um módulo nunca importa diretamente de
outro módulo — algo partilhado por dois ou mais módulos sobe para
`shared/`. Isto mantém cada módulo isolado e fácil de remover/isolar no
futuro.

## Setup local

```bash
npm install
cp .env.example .env
# preencher VITE_OIDC_AUTHORITY e VITE_OIDC_CLIENT_ID com as credenciais do Auth0
npm run dev
```

Na primeira execução, o MSW gera automaticamente o `mockServiceWorker.js`
necessário em `public/` (já incluído no repositório); se precisares de o
regenerar manualmente: `npx msw init public/ --save`.

## Configuração do OIDC provider (Auth0)

1. **Auth0 Dashboard → Applications → Create Application → Single Page Application**
2. Em **Settings → Application URIs**, definir (para desenvolvimento local):
   - Allowed Callback URLs: `http://localhost:5173/callback`
   - Allowed Logout URLs: `http://localhost:5173`
   - Allowed Web Origins: `http://localhost:5173`
3. Copiar o **Domain** e o **Client ID** de "Basic Information" para o `.env`

A integração usa `react-oidc-context` (que fala OIDC diretamente, sem SDK
proprietário do Auth0), com duas particularidades específicas do Auth0
tratadas no código:

- **Logout**: o endpoint de logout do Auth0 não é 100% standard OIDC — em
  vez de um `post_logout_redirect_uri` simples, espera `client_id` +
  `returnTo` num endpoint próprio (`/v2/logout`). Ver
  `src/auth/oidcConfig.ts` (`buildAuth0LogoutUrl`).
- **Callback de login**: a rota `/callback` não navega imediatamente para
  `/` — espera o `react-oidc-context` terminar de processar o `code`/`state`
  da URL antes de redirecionar (`src/auth/CallbackPage.tsx`). Fazer a
  navegação demasiado cedo apaga esses parâmetros da URL antes de serem
  processados, causando um loop de redirecionamento para o ecrã de login.
- **`RequireAuth`** só tenta `signinRedirect()` automaticamente uma vez por
  sessão de página (via `useRef`); se falhar, mostra um botão manual em vez
  de repetir o redirect indefinidamente.

Qualquer outro provider standards-compliant (ex: Keycloak) funciona
trocando apenas as variáveis de ambiente — a particularidade do logout
acima é específica do Auth0.

## Variáveis de ambiente

Ver `.env.example`. Resumo:

| Variável | Descrição |
|---|---|
| `VITE_API_BASE_URL` | Base da API (não usada enquanto os mocks estiverem ativos). |
| `VITE_OIDC_AUTHORITY` | Domain do Auth0 (ou authority de outro provider), com `https://`. |
| `VITE_OIDC_CLIENT_ID` | Client ID da aplicação OIDC. |
| `VITE_OIDC_REDIRECT_URI` | URL de callback após login (`/callback`). |
| `VITE_OIDC_SCOPE` | Scopes OIDC pedidos (`openid profile email` por defeito). |
| `VITE_USE_API_MOCKS` | `"true"` ativa o MSW em vez de chamar uma API real. |

## Abordagem de mocking da API

A API é simulada com **MSW**, que intercepta os pedidos HTTP ao nível da
rede (Service Worker no browser via `src/mocks/browser.ts`, `setupServer`
do Node nos testes via `src/mocks/server.ts`) — o `axios`/`requests.services.ts`
fazem pedidos normais, sem saber que estão a ser mockados. Isto permite
trocar para uma API real apenas mudando `VITE_API_BASE_URL` e
`VITE_USE_API_MOCKS`, sem tocar em código de UI.

Os handlers (`src/mocks/handlers.ts`) replicam o contrato OpenAPI com
fidelidade, não apenas devolvendo dados fixos:

- **Validação de query params com Zod** (`listServiceRequestsQuerySchema`,
  `.strict()`) — parâmetros desconhecidos são rejeitados com `400`, tal
  como a spec exige.
- **Filtro, ordenação e paginação reais** sobre os dados (não apenas uma
  fatia estática) — `filterRequests`, `sortRequests` (com ranking numérico
  de prioridade, para `sort=priority` ordenar por severidade e não
  alfabeticamente) e `paginateRequests`.
- **Persistência em `sessionStorage`** (`src/mocks/utils/requestStore.ts`),
  simulando uma base de dados: criar ou atualizar um pedido reflete-se
  imediatamente na listagem e sobrevive a navegação entre páginas — não é
  apenas um array estático que reinicia a cada refresh.
- **Controlo de versão otimista e transições de estado válidas** no
  `PATCH /requests/:id/status` — devolve `409` se a `version` enviada não
  bater certo com a atual, e `422` se a transição de estado não for
  permitida (ex: `CLOSED → OPEN`).
- **Erros no formato RFC 7807** (`title`, `status`, `detail`, e `errors`
  por campo em erros de validação) — o mesmo formato que a API real
  descrita no OpenAPI usa.

Os dados de exemplo (`src/mocks/data/sampleRequests.ts`) estão em inglês
(nomes, títulos, descrições) para não misturar dados de teste com o
idioma da interface, e por serem análogos aos exemplos do próprio ficheiro
OpenAPI fornecido.

## Comandos

```bash
npm run dev          # servidor de desenvolvimento
npm run lint         # eslint
npm run test         # vitest (execução única)
npm run test:watch   # vitest em modo watch
npm run build        # build de produção (tsc -b && vite build)
npm run preview      # pré-visualizar o build de produção
```

## Estratégia de testes

Testes com **Vitest** + **Testing Library**, focados em comportamento
visível ao utilizador (o que é renderizado), não em detalhes internos de
implementação. O ambiente de teste usa o mesmo MSW da aplicação
(`src/mocks/server.ts`, ligado em `tests/setup.ts`), pelo que os testes
exercitam o fluxo real de fetch + render, não dados mockados à parte.

## Workflow de GitHub Actions

Ver `.github/workflows/ci.yml`. Corre em cada `push`/`pull request` para
`main`: instala dependências (`npm ci`), `lint`, `test` e `build`, nesta
ordem — falha rápido no primeiro passo que não passar.

## Segurança e acessibilidade

- **Autenticação**: rotas protegidas por `RequireAuth`, que bloqueia acesso
  a qualquer página até o utilizador estar autenticado via OIDC; token
  gerido pelo `react-oidc-context` (não persistido manualmente em
  `localStorage`).
- **Validação em duas camadas**: o mesmo schema Zod valida no formulário
  (feedback imediato ao utilizador) e no mock da API (garante que nenhum
  payload inválido é aceite, mesmo contornando a UI).
- **Controlo de concorrência otimista** (`version`) na atualização de
  estado, para evitar que uma alteração de um utilizador sobreponha
  silenciosamente a de outro.
- **Acessibilidade**: uso de `role="status"`/`role="alert"` nos estados de
  loading/erro, `aria-label` em botões apenas com ícone e em elementos
  interativos da tabela (checkboxes de seleção), texto `sr-only` para
  contexto adicional a leitores de ecrã (ex: botão de fechar diálogo),
  navegação totalmente por teclado nos componentes shadcn/ui (herdada do
  Radix UI, que estes componentes usam por baixo).

## Ordenação por prioridade — nota sobre uma decisão consciente

O enunciado do desafio pede explicitamente apenas "Sort requests by
creation date". No entanto, o contrato OpenAPI (`GET /requests`, parâmetro
`sort`) define o enum `[createdAt, -createdAt, updatedAt, -updatedAt,
priority, -priority]`, com `-createdAt` apenas como valor por defeito — ou
seja, a API já suporta ordenação por prioridade. Decidimos expor também
essa opção na UI (além da data de criação, que é o mínimo pedido), por ser
um caso de uso relevante para triagem de pedidos urgentes num portal de
assistência ao cliente, e por estar coberto pelo contrato da API.
Ordenação por `updatedAt` não foi exposta na UI por não haver requisito
nem caso de uso claro para ela neste momento, mas o suporte já existe no
mock (`sortRequests.ts`) caso seja necessário no futuro.

## Limitações conhecidas

- Cenários de erro `401`/`403`/`500` ainda não têm handlers dedicados no
  mock (`src/mocks/handlers.ts`) — atualmente cobertos apenas `400`
  (parâmetros inválidos), `404` (pedido inexistente), `409` (conflito de
  versão) e `422` (validação/transição de estado inválida).
- A persistência dos pedidos em `sessionStorage` simula uma base de dados
  apenas para fins de desenvolvimento/demonstração — reinicia ao abrir uma
  nova aba/sessão do browser (por design; ver `requestStore.ts`).
- O componente de tabela (`OffsetDataTable`) suporta paginação manual
  (server-side) e client-side no mesmo componente; este projeto usa apenas
  o modo manual, dado que a API pagina no servidor.
- Interface disponível apenas em português; os dados de exemplo mantêm-se
  em inglês intencionalmente (ver "Abordagem de mocking da API").
