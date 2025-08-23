# Sistema de Gerenciamento de Salas e Reservas

Este projeto é uma aplicação web para gerenciamento de salas, reservas, usuários e status, desenvolvida para a disciplina de PISC na Unieuro.

![Uma imagem de exemplo](./assets/imagem.png)

## Estrutura

- **api/**: Backend Node.js com Express e PostgreSQL.
- **fe/**: Frontend React.

## Funcionalidades

- Cadastro e remoção de salas.
- Cadastro e remoção de usuários.
- Cadastro e remoção de reservas.
- Cadastro e remoção de status.
- Validação de conflitos de reservas.
- Interface web intuitiva para administração.

## Requisitos

- Node.js >= 18
- PostgreSQL >= 13

## Como executar

### 1. Banco de Dados

1. Crie o banco de dados e tabelas:
   - Configure o PostgreSQL com usuário e senha `root`.
   - Execute o script [`api/src/database/schema.sql`](api/src/database/schema.sql) no seu banco.

2. Ajuste as credenciais em [`api/src/database/index.js`](api/src/database/index.js) se necessário.

### 2. Backend (API)

```sh
cd api
npm install
npm run dev
```
A API estará disponível em `http://localhost:3001`.

### 3. Frontend (React)

```sh
cd fe
npm install
npm run start
```
Acesse `http://localhost:3000` no navegador.

## Observações

- O frontend consome a API local (`http://localhost:3001`).
- Certifique-se que o backend está rodando antes de iniciar o frontend.
- Para dúvidas, consulte os arquivos de cada pasta ou entre em contato com o grupo.

---

Grupo 2 - PISC