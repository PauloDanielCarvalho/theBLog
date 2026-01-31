# theBLog

Projeto de **blog** feito com **Next.js (App Router)**, com uma área **admin** para criar/editar/excluir posts, upload de imagens e autenticação via **JWT em cookie httpOnly**.

## Funcionalidades

- **Blog público**: listagem e visualização de posts.
- **Admin**:
  - Login (`/admin/login`)
  - CRUD de posts
  - Upload de imagens (salvas em diretório local)
- **Banco de dados**: SQLite via Drizzle ORM.
- **Proteção de rotas**: `proxy` (antigo `middleware`) no Edge protegendo `/admin/*`.

## Stack

- **Next.js 16** + **React 19**
- **TypeScript**
- **TailwindCSS**
- **Drizzle ORM** + **SQLite** (`better-sqlite3`)

## Requisitos

- Node.js instalado
- npm (ou outro gerenciador, mas os exemplos aqui usam npm)

## Variáveis de ambiente

Crie um arquivo `.env.local` com pelo menos:

```env
# Auth
JWT_SECRET_KEY="uma-chave-forte"
LOGIN_USER="admin"
LOGIN_PASS="hash-bcrypt-em-base64"
LOGIN_COOKIE_NAME="loginSession"
LOGIN_EXPIRATION_SECONDS=3600
LOGIN_EXPIRATION_STRING="10m"
ALLOW_LOGIN=1

# Uploads
NEXT_PUBLIC_IMAGE_UPLOAD_MAX_SIZE=921600
IMAGE_UPLOAD_DIRECTORY="uploads"
IMAGE_SERVER_URL="http://localhost:3000/uploads"

# Dev (opcional)
SIMULATE_WAIT_IN_MS=0
```

Notas:
- **`LOGIN_PASS`**: deve ser um **hash bcrypt codificado em base64** (é assim que `verifyPassword` valida). Você pode gerar com a função `hashPassword` em `src/lib/login/manage-login.ts`.
- **Uploads**: por padrão ficam em `public/uploads` (ou no diretório configurado).

## Rodando o projeto do zero

```bash
# instalar dependências
npm i

# rodar migrations (cria/atualiza o SQLite)
npm run migrate

# popular o banco (opcional)
npm run seed

# modo dev
npm run dev
```

Acesse `http://localhost:3000`.

## Build / produção (local)

```bash
npm run build
npm start
```

## Scripts úteis

- **`npm run dev`**: inicia o servidor de desenvolvimento
- **`npm run migrate`**: executa migrations via drizzle-kit
- **`npm run seed`**: roda o seed do banco (opcional)
- **`npm run build`** / **`npm start`**: build e start de produção

## Estrutura (visão rápida)

- `src/app/`: rotas (App Router)
- `src/actions/`: server actions
- `src/db/`: drizzle + seeds/migrations
- `src/repositories/`: repositórios (ex.: drizzle/json)
- `src/proxy.ts`: proteção/redirect do admin (substitui `middleware.ts`)
