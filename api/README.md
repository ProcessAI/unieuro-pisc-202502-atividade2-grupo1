# Sistema de Gerenciamento de Reservas (Backend/API)

Esta é a API backend para o sistema de gerenciamento de reservas de salas, desenvolvida em Node.js. Ela fornece endpoints para gerenciar salas, usuários, reservas e status, servindo dados para o frontend e garantindo as regras de negócio do sistema.

## ✨ Funcionalidades

- **Salas:**
  - Listagem, cadastro, atualização e exclusão de salas.
  - Consulta de capacidade e status das salas.
- **Usuários:**
  - Listagem, cadastro, atualização e exclusão de usuários.
  - Consulta de informações como nome, e-mail, telefone e tipo.
- **Reservas:**
  - Listagem, agendamento e exclusão de reservas.
  - Validação de disponibilidade de salas e períodos.
- **Status:**
  - Gerenciamento dos tipos de status para salas e reservas.
  - Cadastro, listagem e exclusão de status.
- **Validação e Segurança:**
  - Validação de UUIDs.
  - Middleware de CORS.
  - Tratamento centralizado de erros.

---

## 🚀 Tecnologias Utilizadas

- **Node.js:** Plataforma principal para execução do backend.
- **Express:** Framework para criação dos endpoints HTTP.
- **Postgress:** Banco de dados relacional leve, utilizado para persistência dos dados.
- **ESLint:** Padronização e qualidade do código.

---

## 📂 Estrutura de Pastas

```
/src
|-- index.js                # Ponto de entrada da API
|-- routes.js               # Definição das rotas
|-- /app
|   |-- /controllers        # Lógica dos endpoints
|   |-- /middlewares        # Middlewares (CORS, tratamento de erros)
|   |-- /repositories       # Acesso ao banco de dados
|   |-- /utils              # Funções utilitárias
|-- /database
|   |-- index.js            # Conexão com o banco
|   |-- schema.sql          # Script de criação das tabelas para rodar no PgAdmin
```

---

## ⚙️ Como Executar o Projeto

1. **Pré-requisitos:**
   - Node.js e npm instalados.
   - Postgress instalado.

2. **Instalação:**
   - Clone o repositório.
   - Navegue até a pasta da API.
   - Instale as dependências:
     ```bash
     npm install
     ```

3. **Configuração do Banco de Dados:**
   - É necessário rodar o script schema.sql no Postgress antes de iniciar a API.

4. **Execução:**
   - Para iniciar o servidor, rode:
     ```bash
     npm run dev
     ```
   - A API estará disponível em `http://localhost:3001`.

---

## 🏛️ Arquitetura e Decisões de Design

- **Separação de Camadas:** Controllers, repositories e middlewares organizados para facilitar manutenção e escalabilidade.
- **Validação Centralizada:** Funções utilitárias para validação de dados (ex: UUID).
- **Tratamento de Erros:** Middleware dedicado para capturar e responder erros de forma padronizada.
- **Banco de Dados Relacional:** Utilização do Postgress para simplicidade e portabilidade.

---

**Contribuições são bem-vindas!**
