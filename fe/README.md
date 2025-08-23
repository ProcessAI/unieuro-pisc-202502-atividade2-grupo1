# Sistema de Gerenciamento de Reservas (Frontend)

Este é o frontend da aplicação de gerenciamento de reservas, desenvolvido em React. A interface permite que os usuários visualizem e gerenciem salas, usuários, reservas e status do sistema, consumindo dados de uma API backend.

## ✨ Funcionalidades

- **Dashboard Principal:** Visualização rápida com o total de salas, usuários e reservas cadastradas.
- **Gerenciamento de Salas:**
  - Listagem de todas as salas com nome e capacidade.
  - Formulário para adicionar novas salas.
  - Funcionalidade para excluir salas existentes com um modal de confirmação.
- **Gerenciamento de Usuários:**
  - Listagem de todos os usuários com nome, e-mail, telefone e tipo.
  - Formulário para adicionar novos usuários.
  - Funcionalidade para excluir usuários.
- **Gerenciamento de Reservas:**
  - Listagem de todas as reservas, mostrando a sala, o usuário e o período.
  - Formulário para agendar novas reservas.
  - Funcionalidade para excluir reservas.
- **Gerenciamento de Status:**
  - Listagem de todos os status possíveis (para salas e reservas).
  - Formulário para adicionar novos tipos de status.
  - Funcionalidade para excluir status.
- **Interface Responsiva:** O layout, especialmente o cabeçalho, se adapta a diferentes tamanhos de tela, de desktops a celulares.
- **Feedback de UI Moderno:**
  - **Notificações Toast:** Mensagens de sucesso e erro não intrusivas que aparecem no canto da tela.
  - **Modal de Confirmação:** Janela de confirmação estilizada para ações destrutivas (exclusão), substituindo o `window.confirm` padrão.
  - **Estados de Carregamento e Erro:** A interface informa claramente ao usuário quando os dados estão sendo carregados, se ocorreu um erro na comunicação com a API (com opção de tentar novamente) ou se uma lista está vazia.

---

## 🚀 Tecnologias Utilizadas

- **React (v17):** Biblioteca principal para a construção da interface de usuário.
- **React Router DOM (v5):** Para gerenciamento de rotas e navegação entre as páginas.
- **Styled Components:** Para estilização dos componentes, permitindo CSS-in-JS com suporte a temas e props.
- **ESLint:** Para garantir a qualidade e a padronização do código.
- **Prop Types:** Para validação de tipos nas props dos componentes.

---

## 📂 Estrutura de Pastas

O projeto foi organizado de forma a separar as responsabilidades, facilitando a manutenção e escalabilidade.

```
/src
|-- /assets
|   |-- /styles
|       |-- themes      # Cores, fontes, etc.
|       |-- global.js      # Tema global
|-- /components
|   |-- /App                # Componente principal que organiza o layout
|   |-- /Header             # Cabeçalho de navegação
|   |-- /Loader             # Componente de spinner de carregamento
|   |-- /Modal              # Modal de confirmação reutilizável
|   |-- /Spinner            # Componente visual do spinner
|   |-- /Toast              # Sistema de notificações
|   |-- Button.js           # Componente de botão reutilizável
|   |-- Input.js            # Componente de input reutilizável
|   |-- Select.js           # Componente de select reutilizável
|-- /errors
|   |-- APIError.js         # Classe de erro customizada para a API
|-- /lib
|   |-- EventManager.js     # Gerenciador de eventos para o Toast
|-- /pages
|   |-- /Home               # Dashboard
|   |-- /Reservas           # Página de gerenciamento de reservas
|   |-- /Salas              # Página de gerenciamento de salas
|   |-- /Status             # Página de gerenciamento de status
|   |-- /Usuarios           # Página de gerenciamento de usuários
|-- /services
|   |-- /utils
|   |   |-- HttpClient.js   # "Motor" central para todas as requisições HTTP
|   |-- ReservaService.js   # Métodos específicos para a entidade Reserva
|   |-- SalaService.js      # Métodos específicos para a entidade Sala
|   |-- StatusService.js    # Métodos específicos para a entidade Status
|   |-- UsuarioService.js   # Métodos específicos para a entidade Usuário
|-- /utils
|   |-- delay.js            # Função para simular latência da rede
|   |-- toast.js            # Função utilitária para disparar toasts
|-- index.js                # Ponto de entrada da aplicação React
|-- Routes.js               # Definição de todas as rotas da aplicação
```

---

## ⚙️ Como Executar o Projeto

1.  **Pré-requisitos:**
    -   Node.js e npm instalados.
    -   A API backend do projeto deve estar rodando (por padrão, em `http://localhost:3001`).

2.  **Instalação:**
    -   Clone o repositório.
    -   Navegue até a pasta do projeto frontend.
    -   Instale as dependências:
        ```bash
        npm install
        ```

3.  **Execução:**
    -   Para iniciar o servidor de desenvolvimento, rode:
        ```bash
        npm run start
        ```
    -   A aplicação estará disponível em `http://localhost:3000`.

---

## 🏛️ Arquitetura e Decisões de Design

- **Camada de Serviços:** Toda a comunicação com a API foi abstraída em uma camada de serviços. Cada entidade (`Sala`, `Usuario`, etc.) possui seu próprio arquivo de serviço, que é responsável por fazer as chamadas HTTP relacionadas a ela. Isso desacopla a lógica de negócio da interface.

- **`HttpClient` Centralizado:** Foi criado um `HttpClient` genérico que centraliza toda a lógica de `fetch`, tratamento de `headers`, tratamento de erros e a URL base da API. Os serviços específicos (como `SalaService`) utilizam este cliente, evitando repetição de código e facilitando futuras manutenções (ex: adicionar um token de autenticação).

- **Estilização com `ThemeProvider`:** Foi criado um tema global (`default.js`) com a paleta de cores e outras variáveis de design. O `ThemeProvider` do `styled-components` injeta esse tema em toda a aplicação, garantindo consistência visual e facilitando a troca de temas (como fizemos do azul para o verde e depois para o cinza).

- **Componentização:** Elementos de UI comuns como `Button`, `Input`, `Loader` e `Modal` foram criados como componentes reutilizáveis, garantindo consistência e evitando a reescrita de código.