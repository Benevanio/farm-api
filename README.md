# farm-api

API REST para gerenciamento de fazenda (usuários, funcionários e animais) em Node.js + TypeScript, com Express, Mongoose/MongoDB, validação com Joi e documentação Swagger/OpenAPI.

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![Mongoose](https://img.shields.io/badge/Mongoose-880000?style=for-the-badge&logo=mongoose&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Joi](https://img.shields.io/badge/Joi-000000?style=for-the-badge)
![Swagger](https://img.shields.io/badge/Swagger-85EA2D?style=for-the-badge&logo=swagger&logoColor=black)

## O que o projeto faz

- Cadastro de usuários (`POST /api/users`).
- CRUD de funcionários (`/api/employees`).
- CRUD de animais (`/api/animals`).
- Validação de entrada com Joi.
- Logs em JSON com nível dinâmico (`LOG_LEVEL`).
- Documentação com Swagger UI e OpenAPI JSON.
- Banco MongoDB em memória automaticamente em ambiente de desenvolvimento (via `mongodb-memory-server`).

## Tecnologias

- **Linguagem:** TypeScript (Node.js 18+)
- **Framework:** Express 5
- **Banco de dados:** MongoDB, via Mongoose 9
- **Validação:** Joi 18
- **Documentação:** `swagger-jsdoc` + `swagger-ui-express` (OpenAPI 3.0.3)
- **Logs:** `node-json-logger`
- **Desenvolvimento:** Nodemon + `ts-node`
- **Banco em memória (dev):** `mongodb-memory-server`

## Pré-requisitos

- [Node.js](https://nodejs.org/) 18+
- npm 9+

## Como rodar

### 1. Clonar o repositório

```bash
git clone https://github.com/Benevanio/farm-api.git
cd farm-api
```

### 2. Instalar as dependências

```bash
npm install
```

### 3. Configurar as variáveis de ambiente

Crie um arquivo `.env` na raiz usando o `.env.example` como base:

```bash
cp .env.example .env
```

```env
PORT=3000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/farm-api  # only required in production
LOG_LEVEL=info
```

Observações:

- Em desenvolvimento (`NODE_ENV` diferente de `production`), a API sobe um MongoDB em memória automaticamente.
- Em produção (`NODE_ENV=production`), o `MONGODB_URI` é obrigatório.

### 4. Iniciar a API

```bash
npm run dev
```

O servidor sobe por padrão em `http://localhost:3000` (porta definida por `PORT`, com padrão `3000` em `server.ts`).

## Scripts

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Desenvolvimento com Nodemon + `ts-node` (`server.ts`) |
| `npm run build` | Compila o TypeScript para `dist/` (`tsc`) |
| `npm start` | Executa o código compilado (`node dist/server.js`) |

> ⚠️ **Não confirmado nos arquivos lidos:** o script `npm test` do `package.json` só imprime `Error: no test specified` e sai com erro — não há testes no projeto. E o campo `"types": "c"` do `package.json` parece um erro de digitação, mas não foi alterado aqui.

## Documentação da API

- **Swagger UI:** <http://localhost:3000/api-docs>
- **OpenAPI JSON:** <http://localhost:3000/api-docs.json>

Rotas confirmadas em `src/docs/swagger.ts` e `app.ts`.

## Endpoints

### Users

| Método | Rota | Descrição |
| --- | --- | --- |
| POST | `/api/users` | Criar usuário |

Exemplo de payload (conforme o Swagger):

```json
{
  "name": "Joao Silva",
  "email": "joao@farm.com",
  "password": "123456"
}
```

> ⚠️ **Não confirmado nos arquivos lidos:** o README original lista apenas `POST /api/users` para usuários — não foram confirmadas rotas de listagem, busca, atualização ou remoção de usuários. O arquivo `src/routes/user.farm.routes.ts` não foi lido nesta revisão.

### Employees

| Método | Rota | Descrição |
| --- | --- | --- |
| POST | `/api/employees` | Criar funcionário |
| GET | `/api/employees` | Listar funcionários |
| GET | `/api/employees/:id` | Buscar funcionário por id |
| PUT | `/api/employees/:id` | Atualizar funcionário |
| DELETE | `/api/employees/:id` | Remover funcionário |

Exemplo de payload:

```json
{
  "name": "Maria Souza",
  "role": "Veterinaria",
  "cpf": "12345678901",
  "phone": "11999998888",
  "salary": 3500,
  "hireDate": "2026-01-10T00:00:00.000Z",
  "isActive": true
}
```

### Animals

| Método | Rota | Descrição |
| --- | --- | --- |
| POST | `/api/animals` | Cadastrar animal |
| GET | `/api/animals` | Listar animais |
| GET | `/api/animals/:id` | Buscar animal por id |
| PUT | `/api/animals/:id` | Atualizar animal |
| DELETE | `/api/animals/:id` | Remover animal |

Exemplo de payload:

```json
{
  "tagId": "BR-0001",
  "name": "Estrela",
  "species": "bovino",
  "sex": "F",
  "birthDate": "2024-09-01T00:00:00.000Z",
  "weightKg": 210.5,
  "status": "ativo",
  "pasture": "Pasto Norte",
  "notes": "Vacinada em dia."
}
```

Espécies aceitas (conforme o Swagger): `bovino`, `suino`, `ovino`, `caprino`, `equino`, `aves`, `outro`. Status aceitos: `ativo`, `tratamento`, `vendido`, `morto`.

## Logs

A API usa logger JSON configurado por `LOG_LEVEL`. Níveis aceitos: `fatal`, `error`, `warn`, `info`, `debug`, `trace`, `none`.

## Estrutura

```text
farm-api/
├── app.ts                   # Configura o Express (CORS, JSON, rotas /api, Swagger)
├── server.ts                # Entrada: conecta ao banco e sobe o servidor na PORT
├── src/
│   ├── controllers/         # Controladores
│   ├── docs/                # Configuração do Swagger (swagger.ts)
│   ├── middleware/          # Middlewares
│   ├── model/               # Modelos Mongoose
│   ├── routes/              # Rotas: user, employee e animal
│   ├── utils/               # Utilidades (conexão com o banco, logger)
│   └── validators/          # Validações Joi
├── .env.example
├── package.json
└── tsconfig.json
```

> O README original listava a estrutura sem a pasta `controllers/` — a listagem acima inclui todas as pastas confirmadas na raiz de `src/`.

## Como contribuir

1. Faça um fork do repositório.
2. Crie uma branch para a sua mudança (`git checkout -b minha-mudanca`).
3. Faça commit das alterações (`git commit -m "Descreva a mudança"`).
4. Envie para o seu fork (`git push origin minha-mudanca`) e abra um Pull Request.

Sugestões bem-vindas: confirmar e documentar as rotas de usuários além do `POST`, corrigir o campo `"types"` do `package.json` e adicionar testes automatizados (hoje o `npm test` falha).

## Autor

- [Benevanio Santos](https://github.com/Benevanio) — [LinkedIn](https://www.linkedin.com/in/bene-tesla/) · [Portfólio](https://bene-teslav1.vercel.app/) · [Instagram](https://www.instagram.com/bene_tesla/)

## Referências

- [Express](https://expressjs.com/)
- [Mongoose](https://mongoosejs.com/)
- [Joi](https://joi.dev/)
- [Swagger / OpenAPI](https://swagger.io/)
