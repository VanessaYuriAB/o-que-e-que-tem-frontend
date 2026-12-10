<a id="top"></a>

# 🥣 O que é que tem? Na sopa, creme ou patê

> MVP de uma plataforma digital sustentável para redução do desperdício alimentar através da
> transformação de produtos próximos ao vencimento em sopas, cremes e patês personalizados.

[![Deploy na Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://o-que-e-que-tem.vercel.app)

![Vite](https://img.shields.io/badge/Vite-646CFF)
![React 19](https://img.shields.io/badge/React_19-61DAFB)
![React Router DOM](https://img.shields.io/badge/React_Router_DOM-CA4245)
![Zustand](https://img.shields.io/badge/Zustand-8B5E3C)
![PropTypes](https://img.shields.io/badge/PropTypes-E10098)
![CSS Modules](https://img.shields.io/badge/CSS_Modules-1572B6)

![EditorConfig](https://img.shields.io/badge/EditorConfig-FCAF17)
![ESLint](https://img.shields.io/badge/ESLint-4B32C3)
![Prettier](https://img.shields.io/badge/Prettier-F7B93E)
![Husky](https://img.shields.io/badge/Husky-000000)
![lint-staged](https://img.shields.io/badge/lint--staged-7C3AED)

![Node.js](https://img.shields.io/badge/Node.js_20_LTS-5FA04E)
![NVM](https://img.shields.io/badge/NVM-539E43)
![PostCSS](https://img.shields.io/badge/PostCSS-DD3A0A)
![Autoprefixer](https://img.shields.io/badge/Autoprefixer-DD3735)
![VS_Code_Workspace_Settings](https://img.shields.io/badge/VS_Code_Workspace_Settings-007ACC)

## Índice

1. [Sobre o projeto 📖](#-1-sobre-o-projeto)
2. [Screenshots 📸](#-2-screenshots)
3. [Problema 🎯](#-3-problema)
4. [Solução 💡](#-4-solução)
5. [Principais funcionalidades ✨](#-5-principais-funcionalidades)
6. [Boas práticas adotadas ✅](#-6-boas-práticas-adotadas)
7. [Setup profissional 🧰](#-7-setup-profissional)
8. [Arquitetura do projeto 🏗️](#-8-arquitetura-do-projeto)
9. [Estrutura de diretórios 📂](#-9-estrutura-de-diretórios)
10. [Decisões de arquitetura 🧠](#-10-decisões-de-arquitetura)
11. [Gerenciamento de estado global 🗃️](#-11-gerenciamento-de-estado-global)
12. [Autenticação 🔒](#-12-autenticação)
13. [Performance ⚡](#-13-performance)
14. [Acessibilidade ♿](#-14-acessibilidade)
15. [Responsividade 📱](#-15-responsividade)
16. [Stack atual 🛠️](#-16-stack-atual)
17. [Como executar ▶️](#-17-como-executar)
18. [Status atual 🔄](#-18-status-atual)
19. [Pagamentos 💳](#-19-pagamentos)
20. [Principais desafios técnicos 🏔️](#-20-principais-desafios-técnicos)
21. [Principais aprendizados 🎓](#-21-principais-aprendizados)
22. [Melhorias 🔧](#-22-melhorias)
23. [Roadmap 🗺️](#-23-roadmap)
24. [Próximos passos 🚀](#-24-próximos-passos)
25. [Autora 🌱](#-25-autora)

<a id="-1-sobre-o-projeto"></a>

## 📖 1. Sobre o projeto

**O que é que tem? Na sopa, creme ou patê** é um projeto autoral desenvolvido após a conclusão do
Bootcamp de Desenvolvimento Web da TripleTen Brasil.

A proposta surgiu da observação de um problema real: toneladas de alimentos ainda próprios para
consumo são descartadas diariamente por mercados, supermercados e outros estabelecimentos do setor
alimentício devido à proximidade do vencimento, critérios estéticos ou falhas operacionais na gestão
de estoque.

O projeto propõe uma solução baseada em tecnologia, sustentabilidade e economia circular:

- aquisição de produtos próximos ao vencimento provenientes de parceiros;
- transformação desses insumos em refeições prontas;
- comercialização por compra unitária ou assinatura flexível;
- aproveitamento inteligente da disponibilidade real de estoque;
- redução do desperdício alimentar.

[Voltar ao topo 🔝](#top)

---

<a id="-2-screenshots"></a>

## 📸 2. Screenshots

### 🏠 Página Inicial (📱 Experiência Mobile-First)

Versão responsiva da plataforma desenvolvida com abordagem Mobile First: tela inicial apresentando o
propósito do negócio, os benefícios da plataforma e o modelo de assinatura flexível.

A página explica a proposta de reduzir o desperdício alimentar por meio da transformação de
ingredientes próximos ao vencimento em refeições personalizadas. Também apresenta os diferenciais do
produto, como sustentabilidade, flexibilidade na assinatura e adaptação do cardápio à
disponibilidade real dos insumos.

![Home - Mobile First](./screenshots/home-mobile.png)

### 🍲 Cardápio Dinâmico

Tela principal de navegação do cardápio, exibindo os ingredientes disponíveis organizados por
categorias alimentares e atualizados de acordo com a disponibilidade simulada do estoque.

![Menu](./screenshots/menu.png)

### 🛒 Carrinho Persistente

Fluxo de finalização de pedidos com gerenciamento de itens persistidos entre sessões e integração
preparada para autenticação.

A aplicação permite personalizar a experiência de compra, possibilitando a escolha entre sopa, creme
ou patê, definição do método de entrega, agendamento da próxima entrega e informações
complementares. O fluxo foi modelado para suportar tanto pedidos avulsos quanto assinaturas
recorrentes.

![Cart - Order1](./screenshots/cart-order1.png)

![Cart - Order2](./screenshots/cart-order2.png)

![Cart - Subscription](./screenshots/cart-subscription.png)

### ✅ Checkout e Finalização do Pedido

A etapa de checkout permite ao usuário revisar os itens selecionados e outras informações do pedido.
A interface foi preparada para suportar fluxos de pedidos avulsos e recorrentes, simulando um
cenário próximo ao de aplicações reais de e-commerce e delivery.

![Checkout - Order](./screenshots/checkout-order.png)

![Checkout - Subscription](./screenshots/checkout-subscription.png)

### 👤 Área do Usuário (Perfil)

Painel de gerenciamento do usuário. A área autenticada centraliza as informações do usuário e
permite gerenciar diferentes aspectos da plataforma em um único local. O módulo foi estruturado para
suportar dados cadastrais, configurações de assinatura, histórico de pedidos e histórico de
mensagens enviadas.

![Profile](./screenshots/profile.png)

[Voltar ao topo 🔝](#top)

---

<a id="-3-problema"></a>

## 🎯 3. Problema

O desperdício de alimentos gera impactos ambientais, sociais e econômicos significativos.

Mesmo existindo gôndolas de desconto e processos de gestão de estoque, uma grande quantidade de
produtos continua sendo descartada antes do consumo final.

Os principais desafios identificados foram:

- produtos próximos ao vencimento;
- perdas operacionais;
- baixo aproveitamento de estoque;
- dificuldade de conectar oferta e demanda em tempo hábil;
- descarte de recursos como água, energia e logística incorporados aos alimentos.

[Voltar ao topo 🔝](#top)

---

<a id="-4-solução"></a>

## 💡 4. Solução

A plataforma funciona como uma cozinha sustentável de operação digital.

O modelo MVP prevê:

#### Compra unitária

Fluxo tradicional de:

```
Cardápio
↓
Seleção
↓
Carrinho
↓
Checkout
↓
Pedido
```

#### Assinatura flexível

Ao invés de fixar produtos previamente, a assinatura funciona como um contrato de consumo.

O usuário define:

- frequência (dias) e
- forma de entrega.

A cada entrega, escolhe os itens disponíveis naquele momento.

Isso permite adaptar o consumo à disponibilidade real dos insumos e reduz o desperdício.

### 🌱 Diferencial do negócio

O projeto prevê uma etapa de triagem especializada.

A equipe de triagem atua em duas frentes:

#### Segurança alimentar

- avaliação da integridade dos alimentos;
- verificação de validade;
- controle de qualidade.

#### Gestão de estoque dos parceiros

- identificação antecipada de itens aproveitáveis;
- redução de perdas;
- melhoria da organização do estoque;
- retirada mais eficiente dos produtos.

> “A triagem deixa de ser apenas um processo interno e passa a atuar diretamente na gestão de
> estoque dos parceiros, atacando a raiz do desperdício.”

[Voltar ao topo 🔝](#top)

---

<a id="-5-principais-funcionalidades"></a>

## ✨ 5. Principais funcionalidades

### Atualmente implementadas

- Cardápio dinâmico baseado na disponibilidade de ingredientes
- Atualização periódica da disponibilidade através de `polling`
- Filtragem de ingredientes por categoria alimentar
- Cadastro, login e autenticação de usuários
- Fluxo de refresh de sessão simulado (persistência de sessão com `refresh mock`)
- Rotas públicas, protegidas e condicionais
- Perfil de usuário editável
- Gerenciamento de assinatura flexível
- Histórico de pedidos do usuário
- Histórico de mensagens no perfil
- Carrinho de compras persistente
- Migração automática de carrinho anônimo para usuário autenticado
- Checkout completo para pedidos avulsos e assinaturas
- Página de confirmação de pedidos
- Geração automática de número de pedido
- Rastreamento de pedidos por número
- Formulário de contato (fale conosco)
- Formulário de solicitação de parceria
- Página de receitas com campo para busca
- Página institucional Sobre Nós
- Página institucional Nosso Impacto
- Painel administrativo
- Consulta de pedidos para hoje e amanhã (avulsos e de assinatura)
- Atualização de status de pedidos integrada ao dashboard
- Cadastro de novos produtos do cardápio
- Visualização administrativa dos produtos registrados
- Remoção de produtos cadastrados
- Controle de acesso baseado em papéis (`RBAC`)
- Persistência de desenvolvimento simulada através de `Mock API`
- Gerenciamento de estado com `Zustand`
- Tratamento padronizado de erros
- Layout responsivo `mobile-first`

[Voltar ao topo 🔝](#top)

---

<a id="-6-boas-práticas-adotadas"></a>

## ✅ 6. Boas práticas adotadas

- Feature-Based Architecture (abordagem leve / adaptada)
- Component-Based Design
- Mobile First
- CSS Modules
- Colocation de estilos (os estilos permanecem próximos aos componentes aos quais pertencem,
  facilitando manutenção, navegação e evolução da interface)
- Convenção BEM (utilização da metodologia BEM para promover previsibilidade, escalabilidade e
  reutilização dos estilos)
- Lazy Loading
- Code Splitting
- Variáveis de ambiente centralizadas
- Mock API compatível com backend real
- Tratamento de erros padronizado
- ESLint + Prettier + Husky + lint-staged
- Node 20 LTS via NVM
- Componentes reutilizáveis
- Separação de responsabilidades
- Acessibilidade desde o início do desenvolvimento
- Headers de segurança configurados para deploy (`Content Security Policy` via Vercel)

[Voltar ao topo 🔝](#top)

---

<a id="-7-setup-profissional"></a>

## 🧰 7. Setup profissional

O projeto foi configurado com um pipeline completo de qualidade de código:

- Node.js 20 LTS
- NVM
- ESLint
- Prettier
- EditorConfig
- Husky
- lint-staged
- VS Code Workspace Settings

Garantindo consistência, padronização e qualidade desde o início do desenvolvimento.

[Voltar ao topo 🔝](#top)

---

<a id="-8-arquitetura-do-projeto"></a>

## 🏗️ 8. Arquitetura do projeto

O frontend foi estruturado utilizando uma combinação entre:

- Feature-Based Architecture;
- Component-Based Design;
- Separação de responsabilidades;
- Arquitetura orientada a evolução Full Stack.

### Estrutura conceitual

```
UI
↓
Hooks
↓
Services
↓
API
↓
Mock API / Backend
```

Os hooks concentram estados locais, loading, tratamento de erro e orquestração dos fluxos da
feature. Os services são responsáveis exclusivamente pela comunicação com APIs e transformação dos
dados.

**Exemplo:**

```
Componente (Menu)
├─ useMenu()
│  ↓
│  menuService.js
│  ↓
│  fakeApi() / Backend real
│
└─ Outlet Context
    ↓
    MenuType
```

Essa separação facilita:

- manutenção;
- escalabilidade;
- testes;
- substituição de mocks por APIs reais.

### Mock Backend

O projeto utiliza uma camada de mock backend desenvolvida para simular uma API REST real, incluindo:

- contratos padronizados;
- status HTTP;
- erros simulados;
- persistência em memória;
- alternância Mock/API por configuração.

[Voltar ao topo 🔝](#top)

---

<a id="-9-estrutura-do-projeto"></a>

## 📂 9. Estrutura de diretórios

```
src
│
├── app
│ └── routes
│
├── assets
│
├── config
│
├── features
│ ├── admin
│ ├── auth
│ ├── cart
│ ├── checkout
│ ├── contact
│ ├── menu
│ ├── orders
│ ├── partner
│ ├── profile
│ │ ├── hooks
│ │ ├── pages
│ │ ├── services
│ │ └── styles
│ ├── recipe-widget
│ ├── recipes
│ ├── subscription
│ └── weather-widget
│
├── mocks
│
├── pages
│
├── services
│
├── shared
│ ├── components
│ ├── constants
│ ├── styles
│ └── utils
│
└── store

```

### 🏛️ Organização da arquitetura

app/ → composição da aplicação e configuração de rotas

assets/ → fonts, imagens, ícones e demais recursos estáticos

config/ → centralização das configurações globais da aplicação e variáveis de ambiente

features/ → módulos organizados por domínio de negócio, contendo regras, hooks, serviços e fluxos
específicos

mocks/ → backend fake com dados simulados, persistência durante o desenvolvimento do frontend

pages/ → páginas institucionais e públicas

services/ → camada de infraestrutura responsável pela comunicação com APIs e serviços externos de
acesso a dados

shared/ → recursos reutilizáveis por toda a aplicação

store/ → gerenciamento de estado global da aplicação utilizando Zustand; responsável pela
autenticação, controle de loading, erros globais, atualização de perfil, sincronização de sessão,
persistência local para carrinho

[Voltar ao topo 🔝](#top)

---

<a id="-10-decisões-de-arquitetura"></a>

## 🧠 10. Decisões de arquitetura

### Feature-Based Architecture (leve)

A aplicação é organizada por domínio de negócio.

```
features/
```

Concentra:

- regra de negócio;
- serviços;
- páginas;
- hooks.

**Exemplo:**

```
features/menu
features/auth
features/profile
```

### Component-Based Design

Componentes reutilizáveis ficam centralizados em:

```
shared/components
```

**Exemplos:**

```
Button
Input
Loader
Toast
Logo
Layout
```

Os componentes reutilizáveis são desenvolvidos com foco em composição, reutilização e validação de
propriedades através de `PropTypes`.

### Configuração por ambiente

O projeto evita espalhar `import.meta.env` pela aplicação.

Fluxo:

```
.env
↓
config/env.js
↓
services
↓
aplicação
```

Benefícios:

- centralização;
- desacoplamento;
- melhor manutenção;
- facilidade para transformação de valores.

### Contrato de API definido antes do backend

Utilizando mocks, foi definido um padrão de resposta compatível com a futura API:

```
{
  data,
  status
}
```

Erros:

```
{
  type,
  status,
  message,
  data
}
```

Esse contrato é compartilhado entre:

```
fakeApi
↔
apiFetch
```

permitindo substituir o backend fake pelo backend real com mínimo impacto.

### Compartilhamento de estado entre rotas aninhadas

O módulo de cardápio utiliza rotas aninhadas do React Router.

Para evitar requisições duplicadas ao trocar de categoria, o estado do cardápio é obtido no
componente pai (`Menu`) e compartilhado com as rotas filhas através do `Outlet Context`.

Fluxo:

```
Menu
↓
useMenu()
↓
Outlet Context
↓
MenuType
```

Benefícios:

- único fetch para todas as categorias;
- estado compartilhado entre rotas filhas;
- menor quantidade de requisições;
- atualização consistente dos dados exibidos.

### Atualização periódica de disponibilidade (Polling)

A disponibilidade dos ingredientes pode mudar ao longo da navegação do usuário.

Para reduzir a divergência entre o estoque disponível e o cardápio exibido, o módulo de cardápio
realiza atualizações periódicas através de polling com `setInterval`.

**Exemplo conceitual:**

```
useEffect()
↓
fetch inicial
↓
setInterval()
↓
novo fetch periódico
```

Benefícios:

- atualização automática do cardápio;
- sincronização frequente com a fonte de dados;
- preparação para integração com backend real.

### Simulação de alterações de estoque no ambiente de desenvolvimento

Durante o desenvolvimento foi utilizada uma simulação de atualização de estoque através de
`setTimeout`.

O objetivo é reproduzir mudanças de disponibilidade sem depender de um backend real.

Fluxo:

```
Mock inicial
↓
setTimeout()
↓
alteração da quantidade disponível
↓
polling identifica a mudança
↓
interface atualizada
```

Essa abordagem permite validar a lógica de atualização automática antes da integração com a API
definitiva. Em ambiente de desenvolvimento, a alteração é simulada em memória. Em produção, as
atualizações serão provenientes da API e refletidas pelo mecanismo de polling.

### Tratamento de erros em múltiplas camadas

```
apiFetch
↓
Service
↓
Store
↓
errorHandler
↓
UI
```

Responsabilidades:

#### apiFetch

Classifica erros:

```
api
network
```

#### Service

Adiciona contexto.

#### Store

Gerencia estado global.

#### errorHandler

Traduz erros técnicos para mensagens amigáveis.

#### UI

Decide como apresentar o erro ao usuário.

[Voltar ao topo 🔝](#top)

---

<a id="-11-gerenciamento-de-estado-global"></a>

## 🗃️ 11. Gerenciamento de estado global

O projeto utiliza:

```
Zustand
```

Principais características:

- store global simples;
- estados separados de ações (ações nomeadas com sufixo `Action`);
- uso de `selectors`;
- uso de `useShallow`;
- controle de loading;
- tratamento de erros globais;
- controle de autenticação via `authChecked`;
- uso de `persist`, `setOptions`, `rehydrate` e `partialize`.

[Voltar ao topo 🔝](#top)

---

<a id="-12-autenticação"></a>

## 🔒 12. Autenticação

Arquitetura desenvolvida para integração com `JWT` e `Cookies HttpOnly`.

Fluxo planejado:

```
Login
↓
Backend gera JWT
↓
Cookie HttpOnly
↓
Refresh de sessão
↓
Protected Routes
```

Rotas implementadas:

```
ProtectedRoute
PublicRoute
SubscriptionRoute
```

Após login, o usuário é redirecionado para a rota originalmente solicitada, com `useLocation`,
preservando `pathname`, `query parameters` e `hash` da navegação anterior.

[Voltar ao topo 🔝](#top)

---

<a id="-13-performance"></a>

## ⚡ 13. Performance

Implementações adotadas:

### Carregamento da aplicação

#### Lazy Loading

```js
lazy();
```

#### Suspense

```js
<Suspense />
```

Benefícios:

- Code Splitting;
- menor bundle inicial;
- carregamento sob demanda.

### Otimização de renderização

#### Zustand

O gerenciamento de estado utiliza seletores e `useShallow` para minimizar renderizações
desnecessárias dos componentes que consomem dados globais.

Benefícios:

- menos re-renderizações;
- atualização mais eficiente da interface;
- menor custo de atualização do estado;
- maior escalabilidade da aplicação.

### Otimização de requisições e sincronização de dados

#### Compartilhamento de estado entre rotas via `Outlet Context`

O módulo de cardápio utiliza rotas aninhadas do React Router.

Para evitar múltiplas requisições ao alternar entre categorias, os dados são carregados uma única
vez no componente pai e compartilhados com as rotas filhas através do `Outlet Context`.

Fluxo:

```
Menu
↓
useMenu()
↓
Outlet Context
↓
Categorias do Cardápio
```

Benefícios:

- evita requisições redundantes;
- reduz consumo de recursos;
- melhora a experiência de navegação;
- mantém os dados sincronizados entre as categorias;
- elimina refetches ao trocar de categoria.

#### Atualização periódica de disponibilidade (Polling)

A disponibilidade dos ingredientes pode sofrer alterações durante a navegação do usuário.

Para manter o cardápio atualizado, a aplicação realiza consultas periódicas utilizando
`setInterval`, permitindo sincronizar a interface com a fonte de dados sem a necessidade de
recarregar a página.

Fluxo:

```
fetch inicial
↓
setInterval()
↓
consulta periódica
↓
atualização da interface
```

Benefícios:

- atualização automática do cardápio;
- redução da divergência entre estoque e interface;
- preparação para integração com APIs reais;
- melhor experiência para o usuário;
- menor necessidade de atualização manual da página.

[Voltar ao topo 🔝](#top)

---

<a id="-14-acessibilidade"></a>

## ♿ 14. Acessibilidade

Práticas implementadas:

- aria-label;
- role="status";
- role="alert";
- aria-live="polite";
- aria-live="assertive";
- menu colapsável utilizando `<details>` e `<summary>`;
- conteúdo visualmente oculto para leitores de tela;
- semântica HTML, com uso de elementos como `<section>`, `<fieldset>`, `<legend>`, `<dl>`, `<dt>`,
  `<dd>`, `<address>` e `<strong>`;
- navegação por teclado;
- texto alternativo para imagens.

[Voltar ao topo 🔝](#top)

---

<a id="-15-responsividade"></a>

## 📱 15. Responsividade

Estratégia adotada:

```
Mobile First
```

Utilizando:

- Flexbox;
- CSS Grid;
- Media Queries;
- CSS moderno (`margin-inline`, `dvh`, `flex-wrap: balance` etc.).

[Voltar ao topo 🔝](#top)

---

<a id="-16-stack-atual"></a>

## 🛠️ 16. Stack atual

### Frontend

- Vite
- React 19
- React Router DOM
- Zustand
- PropTypes
- CSS Modules

`PropTypes` é utilizado para validação de propriedades em runtime, contribuindo para a
previsibilidade e manutenção dos componentes.

### Qualidade de código

- ESLint
- Prettier
- EditorConfig
- Husky
- lint-staged

### Build & Tooling

- Node.js 20 LTS
- NVM
- PostCSS
- Autoprefixer

[Voltar ao topo 🔝](#top)

---

<a id="-17-como-executar"></a>

## ▶️ 17. Como executar

### Pré-requisitos

```bash
Node.js 20
```

ou

```bash
nvm use
```

### Instalação

```bash
npm install
```

### Desenvolvimento

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Lint

```bash
npm run lint
```

### Formatação

```
npm run format
```

[Voltar ao topo 🔝](#top)

---

<a id="-18-status-atual"></a>

## 🔄 18. Status atual

### Implementado

- Autenticação mockada com persistência de sessão
- Perfil de usuário
- Sistema de assinatura
- Histórico de pedidos
- Histórico de mensagens
- Cardápio dinâmico
- Carrinho de compras
- Checkout
- Rastreamento de pedidos
- Formulário de contato
- Cadastro de parceiros
- Página de receitas
- Página Sobre Nós
- Página Nosso Impacto
- Painel administrativo (estrutura)
- Atualização de status de pedidos (avulsos e de assinatura)
- Cadastro de produtos
- Consulta administrativa de produtos
- Exclusão de produtos
- Mock API
- Zustand
- Proteção de rotas
- Estrutura escalável
- Tratamento de erros
- Responsividade
- Acessibilidade

### Em desenvolvimento

- JWT com Cookies HttpOnly
- Backend Node.js + Express
- MongoDB Atlas
- Integração com APIs externas reais
- Painel administrativo

[Voltar ao topo 🔝](#top)

---

<a id="-19-pagamentos"></a>

## 💳 19. Pagamentos

O checkout presente na aplicação representa apenas uma simulação da experiência de compra.

Por se tratar de um MVP desenvolvido para fins educacionais e de portfólio, nenhum gateway de
pagamento real foi integrado e nenhuma transação financeira é processada pela aplicação.

Os campos de pagamento possuem finalidade exclusivamente demonstrativa, servindo apenas para validar
e apresentar o fluxo de compra da plataforma.

[Voltar ao topo 🔝](#top)

---

<a id="-20-principais-desafios-técnicos"></a>

## 🏔️ 20. Principais desafios técnicos

Durante o desenvolvimento do projeto alguns desafios exigiram modelagem, refatorações e ajustes
arquiteturais relevantes.

### Persistência e migração de carrinho

Foi implementado um mecanismo que permite:

- utilização do carrinho por visitantes não autenticados;
- migração automática dos itens após login;
- prevenção de duplicidade de produtos;
- carrinhos independentes por usuário;
- restauração correta dos dados após login, logout e atualização da página.

Fluxo:

```
Visitante
↓
Adiciona itens
↓
localStorage temporário
↓
Login
↓
Migração automática
↓
Persistência do usuário
```

Esse fluxo exigiu cuidados especiais com persistência local, sincronização de estado e reidratação
do Zustand.

### Datas e fusos horários

Outro desafio importante foi a padronização das datas da aplicação.

Durante o desenvolvimento foram exploradas diferentes estratégias envolvendo:

- datas em `pt-BR`;
- criação de `parsePtBrDate`;
- problemas de ordenação/timezone;
- migração para ISO;
- remoção do parser;
- utilização de Date;
- criação de um utilitário específico apenas para inputs HTML (`formatDateInput()`).

A solução adotada passou a utilizar datas padronizadas na camada de serviços, delegando à interface
a responsabilidade pela formatação exibida ao usuário.

Essa separação aproximou o frontend de uma integração real com APIs REST e reduziu inconsistências
relacionadas a timezone.

```text
Backend
↓
ISO String

Mock
↓
ISO String

Frontend
↓
new Date()
↓
ordenação de mock

Frontend
↓
toLocaleString('pt-BR') / toLocaleDateString('pt-BR') / formatDateInput()
↓
exibição
```

Assim `mock` e API usam exatamente o mesmo formato de dados.

A interface converte datas para formatos específicos apenas quando necessário, como na exibição
localizada ao usuário ou no preenchimento de campos HTML do tipo `date`.

A evolução para a versão Full Stack trouxe também novos desafios relacionados à consistência
temporal entre frontend, backend e banco de dados.

Os pedidos avulsos e os pedidos de assinatura exigem tratamentos distintos:

- `createdAt` representa um instante real de criação do pedido;
- `day` representa uma data agendada para preparo ou entrega.

Durante a implementação do painel administrativo foi necessário revisar a estratégia de consulta
dessas informações para evitar inconsistências causadas por conversões automáticas entre horário
local e UTC.

A solução adotada passou a diferenciar explicitamente:

```text
createdAt
↓
instante real de criação
↓
consulta por intervalo de datas locais

day
↓
data agendada
↓
consulta por intervalo de datas UTC
```

Essa separação eliminou cenários em que pedidos válidos poderiam ser agrupados incorretamente ou
excluídos das consultas devido a diferenças entre datas locais e datas armazenadas em UTC,
aumentando a previsibilidade das consultas administrativas e a consistência entre frontend, backend
e MongoDB.

### Separação de responsabilidades

A evolução do projeto também exigiu sucessivas refatorações para:

- retirar regras de negócio dos componentes;
- mover responsabilidades para hooks e services;
- centralizar tratamento de erros;
- desacoplar atualizações de perfil, pedidos, assinatura e autenticação.

Esse processo resultou em uma arquitetura mais próxima de aplicações Full Stack reais.

### Migração de CSS Puro (escopo global) para CSS Modules

Durante a evolução da interface foi identificado um comportamento inconsistente na renderização de
alguns componentes.

Em determinadas situações, estilos CSS eram aplicados de forma incorreta durante o carregamento
inicial da aplicação, fazendo com que elementos fossem exibidos desconfigurados visualmente. A
aparência correta dos componentes era restaurada apenas após uma atualização manual da página,
indicando inconsistências na aplicação inicial dos estilos.

Após investigação do problema, foi realizada uma refatoração gradual da camada de estilos, migrando
componentes de `CSS Puro` para `CSS Modules`.

Fluxo anterior:

```
CSS Puro
↓
Escopo global dos estilos
↓
Renderização inconsistente
↓
Correção apenas após recarregamento
```

Fluxo atual:

```
CSS Modules
↓
Escopo isolado por componente
↓
Aplicação previsível dos estilos
↓
Renderização consistente
```

Benefícios obtidos:

- isolamento dos estilos por componente;
- redução do risco de conflitos entre classes;
- maior previsibilidade durante a renderização;
- melhor manutenção da base de código e
- correção dos problemas visuais observados no carregamento inicial da aplicação.

Essa refatoração também contribuiu para fortalecer a separação de responsabilidades da interface,
mantendo cada componente responsável por seus próprios estilos e aumentando a previsibilidade da
camada de apresentação.

### Modelagem do domínio de negócio

Antes mesmo da implementação técnica, foi necessário transformar uma ideia de economia circular em
fluxos digitais consistentes.

Algumas decisões exigiram validação conceitual:

- diferenciação entre compra avulsa e assinatura;
- definição do fluxo de checkout para ambos os modelos;
- modelagem do ciclo de vida dos pedidos;
- disponibilidade dinâmica de produtos baseada em estoque variável;
- representação da relação entre parceiros, ingredientes e cardápio.

Esse processo exigiu a tradução de regras de negócio para entidades, estados e fluxos de navegação
da aplicação.

Fluxo de Compra Avulsa:

```
Autenticação
↓
Menu (escolha dos ingredientes do pedido avulso)
↓
Carrinho
↓
Checkout para pagamento
↓
Pedido
↓
Histórico
↓
Rastreamento
```

Fluxo de Compra de Assinatura:

```
Autenticação
↓
Assinatura
↓
Menu (escolha de ingredientes do próximo pedido)
↓
Checkout para confirmação
↓
Pedido recorrente
↓
Histórico
↓
Rastreamento
```

### Construção do painel administrativo

A evolução do projeto para um cenário mais próximo de aplicações reais exigiu a criação de um módulo
administrativo independente da experiência do usuário final.

Foram implementados fluxos para:

- consulta de produtos cadastrados;
- cadastro de novos produtos;
- remoção segura de produtos;
- atualização de status de pedidos;
- sincronização imediata da interface após operações administrativas.

Esse processo exigiu cuidados com gerenciamento de estado, feedback visual de carregamento,
tratamento de erros e atualização consistente dos dados exibidos no dashboard.

[Voltar ao topo 🔝](#top)

---

<a id="-21-principais-aprendizados"></a>

## 🎓 21. Principais aprendizados

Este projeto foi o primeiro projeto autoral desenvolvido após a conclusão do Bootcamp de
Desenvolvimento Web da TripleTen Brasil.

Durante o desenvolvimento foram estudados e aplicados conceitos como:

- arquitetura escalável;
- `feature-based architecture`;
- `component-driven design`;
- `Lazy Loading` e `<Suspense />`;
- semântica HTML avançada (`<fieldset>`, `<legend>`, `<dl>`, `<dt>`, `<dd>`, `<address>`);
- acessibilidade desde a modelagem dos componentes;
- recursos modernos de CSS, como: `margin-inline`, `dvh`, `decimal-leading-zero` e
  `flex-wrap: balance`;
- persistência de sessão e refresh de autenticação;
- migração de estado entre usuários anônimos e autenticados;
- gerenciamento de carrinhos independentes por usuário;
- rastreamento e histórico de pedidos;
- modelagem de fluxos de assinatura;
- fluxo completo de checkout;
- padronização de datas utilizando `ISO 8601`;
- tratamento de `timezone` e formatação localizada;
- distinção entre datas de evento (`createdAt`) e datas de agenda (`day`);
- gerenciamento de estado com Zustand;
- persistência avançada com Zustand;
- reidratação de estado após autenticação;
- separação clara de responsabilidades (camada de serviço e camada de apresentação);
- arquitetura baseada em hooks, services e stores;
- contratos de API;
- `mock backend`;
- `Outlet Context` do React Router;
- `polling` com `setInterval`;
- `CSS Modules` e escopo isolado de estilos, migrando estilos globais para estilos encapsulados por
  componente;
- tooling profissional;
- organização de projetos para crescimento futuro.

Mais do que desenvolver uma interface React, o objetivo deste projeto é a construção de uma base
sólida para um produto digital, combinando sustentabilidade, experiência do usuário e boas práticas
de engenharia de software.

Este projeto também marcou minha transição de uma abordagem focada apenas em componentes e
interfaces para uma visão mais ampla de arquitetura, organização de código, escalabilidade e
modelagem de produto.

[Voltar ao topo 🔝](#top)

---

<a id="-22-melhorias"></a>

## 🔧 22. Melhorias

Durante a evolução do MVP foram identificadas oportunidades de melhoria relacionadas à experiência
do usuário, modelagem de negócio e flexibilidade dos fluxos da aplicação.

### Autenticação e experiência do usuário

- Inclusão de um fluxo direto de cadastro a partir do carrinho para usuários não autenticados que
  desejam finalizar uma compra.
- Exibição do formulário de autenticação em modal sobre a página atual, reduzindo interrupções na
  navegação e proporcionando uma experiência mais moderna.
- Possibilidade de autenticação utilizando e-mail ou telefone, sem obrigatoriedade do preenchimento
  de ambos.
- Implementação da funcionalidade "Esqueceu sua senha?" para recuperação de acesso.
- Inclusão da opção "Lembrar-me" para persistência de sessão de forma opcional.

### Checkout e modelagem de pedidos

- Refatoração da estrutura de carrinho e checkout para permitir múltiplos pedidos dentro de uma
  mesma ordem de compra.
- Suporte a múltiplos destinatários, responsáveis e endereços de entrega em uma única compra,
  ampliando cenários de uso para presentes, compras corporativas e pedidos compartilhados.

### Navegação e localização

- Integração do endereço exibido no rodapé com serviços de mapas, permitindo acesso direto à
  localização da operação por meio de clique.

[Voltar ao topo 🔝](#top)

---

<a id="-23-roadmap"></a>

## 🗺️ 23. Roadmap

### Frontend

#### Principais funcionalidades implementadas

- Cadastro de usuário
- Login
- Perfil de usuário
  - Dados cadastrais
  - Configuração de assinatura
  - Histórico de pedidos
  - Histórico de mensagens
- Assinatura
- Cardápio
- Carrinho
- Checkout
- Localizador de pedidos
- Fale conosco
- Incrição de parceria (mercados)
- Home
- Receitas
- Dashboard administrativo para gerenciamento operacional
- Atualização de status de pedidos
- Cadastro de produtos
- Remoção de produtos

#### Em desenvolvimento

- Painel do lojista (dashboard admin)

#### Planejado

- Loader avançado
- OAuth
- Receitas salvas
- Compartilhamento de receitas
- Melhorias de acessibilidade
- TypeScript
- Preferências alimentares avançadas

### Backend (em desenvolvimento)

- Node.js
- Express
- MongoDB Atlas
- API RESTful
- JWT (httpOnly)
- Integração com APIs externas
- Deploy em produção

### Evolução do Produto

- Gestão de estoque
- Delivery com agendamento

[Voltar ao topo 🔝](#top)

---

<a id="-24-próximos-passos"></a>

## 🚀 24. Próximos passos

A versão atual representa a construção da base arquitetural do frontend e da experiência do usuário,
preparada para futuras integrações com APIs RESTful, autenticação via JWT com cookies HttpOnly e
persistência em MongoDB.

[Voltar ao topo 🔝](#top)

---

<a id="-25-autora"></a>

## 🌱 25. Autora

##### Desenvolvido por Vanessa Yuri A. Brito

Projeto autoral desenvolvido para portfólio, experimentação arquitetural e evolução para uma solução
Full Stack baseada no ecossistema MERN.

O objetivo foi transformar uma ideia de impacto socioambiental em um produto digital escalável,
conectando tecnologia, sustentabilidade, redução de desperdício alimentar e economia circular.

[Voltar ao topo 🔝](#top)
