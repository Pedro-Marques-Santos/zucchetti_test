# Painel de Gestão de Usuários

Aplicação React desenvolvida como desafio técnico, com foco em boas práticas de arquitetura, gerenciamento de estado global, integração com API REST e testes automatizados.

## Objetivo

Permitir o gerenciamento de usuários com as operações de:

- Listar usuários
- Filtrar usuários por nome
- Criar usuário
- Editar usuário
- Excluir usuário

## Tecnologias utilizadas

- React
- TypeScript
- Redux Toolkit
- RTK Query
- React Router DOM
- React Hook Form
- Yup
- Material UI (MUI)
- Axios
- Jest
- React Testing Library
- Sass

## Funcionalidades

### Listagem de usuários

- Exibição em tabela com:
  - Nome
  - E-mail
  - Status
- Ordenação nas colunas
- Filtro por nome com debounce

### Cadastro de usuário

- Formulário com validação
- Campos obrigatórios:
  - Nome
  - E-mail
- Status com seleção entre ativo e inativo

### Edição de usuário

- Atualização dos dados do usuário
- Sincronização com o estado global

### Exclusão de usuário

- Exclusão com confirmação prévia

# Integração com API

A aplicação consome uma API REST configurada por variável de ambiente. Para o desafio, foi utilizada a API pública

- `https://jsonplaceholder.typicode.com/users`

A integração foi implementada com **Redux Toolkit Query (RTK Query)**, responsável por centralizar as chamadas de listagem, criação, edição e exclusão.

A API pública utilizada é uma API mock, ou seja, simula operações HTTP, mas não oferece persistência real dos dados. Por esse motivo:

- a listagem inicial é carregada a partir da API;
- as operações de criação, edição e exclusão são executadas via requisições HTTP;
- o estado final da interface é garantido pelo estado global local no Redux.

Para manter o funcionamento esperado da aplicação, foi adotada uma estratégia híbrida:

- consumo inicial dos dados via API pública;
- sincronização visual e funcional via estado global local do redux;
- Como a API pública utilizada não oferece persistência real dos dados, foi adotada uma estratégia de fallback. Em alguns casos, a API pode retornar erro 500 para determinados IDs. Nesses cenários, a aplicação realiza a atualização ou exclusão diretamente no estado local, garantindo que os dados da interface permaneçam consistentes (operações de `PUT` e `DELETE`).

## Arquitetura e organização

A aplicação foi estruturada com separação de responsabilidades entre:

```text
src
├─ app
├─ components
│  ├─ AppButton
│  ├─ CreateUserForm
│  ├─ Footer
│  ├─ Header
│  ├─ SearchInput
│  ├─ UsersTable
│  └─ UsersToolbar
│
├─ hooks
├─ modals
├─ pages
├─ routes
├─ services
├─ store
├─ styles
├─ test
└─ types
```

- `components/`: componentes reutilizáveis e componentes de interface
- `pages/`: páginas da aplicação
- `store/`: configuração do Redux, hooks tipados e slices
- `services/`: configuração da API e base query do RTK Query
- `hooks/`: hooks customizados, como debounce
- `modals/`: modais de edição e exclusão
- `test/`: config do teste e polyfills
- `types/`: tipagens da aplicação

## Gerenciamento de estado

O estado global é gerenciado com **Redux Toolkit**.

A aplicação utiliza:

- `createSlice` para estado local de usuários
- `createApi` (RTK Query) para integração com a API
- hooks tipados com:
  - `useAppDispatch`
  - `useAppSelector`

## Validações

O formulário de criação utiliza:

- `react-hook-form`
- `yup`
- `@hookform/resolvers`

Validações implementadas:

- Nome obrigatório
- E-mail obrigatório
- Formato de e-mail válido
- Status obrigatório

## Pré-requisitos para Rodar a aplicação

Antes de iniciar, é necessário ter instalado:

- Node.js
- npm

## Instalação

Clone o repositório:

```bash
git clone <URL_DO_REPOSITORIO>
cd zucchetti_teste
npm install
```

Variáveis de ambiente

adicionar no .ENV

Para exemplos checar o .env.example

```bash
REACT_APP_API_URL=https://jsonplaceholder.typicode.com
```

Como executar o projeto

```bash
npm start
```

A aplicação ficará disponível em:

```bash
http://localhost:3000
```

# Como executar os Testes

Os testes automatizados foram implementados com Jest e React Testing Library.

Para rodar os testes:

```bash
npm test
```

## Testes Unitários

- Atualização do estado global no reducer
- Adição de usuário no estado global
- Atualização de usuário no estado global
- Atualização do filtro por nome
- Renderização da listagem de usuários
- Validação do formulário de criação

- Teste de integração:
  - Fluxo de criação de usuário:
    - preenchimento do formulário
    - clique no botão de criação
    - chamada da mutation
    - atualização do estado global
    - navegação após sucesso

Estrutura dos testes

- Exemplos de arquivos de teste implementados:
  - Users.slice.test.ts
  - UsersTable.test.tsx
  - CreateUserForm.validation.test.tsx
  - CreateUserForm.validation.test.tsx

  # Observações Técnicas
  - O projeto utiliza `RTK Query` para centralizar as chamadas HTTP.
  - O filtro da listagem usa `debounce` para evitar atualizações excessivas durante a digitação.
  - A UI foi construída com `Material UI`, incluindo `DataGrid` para a tabela de usuários.
  - Foram adicionados polyfills específicos para o ambiente de testes, garantindo compatibilidade com componentes do `MUI`, como `DataGrid`.
