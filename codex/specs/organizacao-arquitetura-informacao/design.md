# Design: Organização da arquitetura de informação

> Rascunho histórico desta proposta. Fonte atual: [design canônico](../../../.codex/specs/arquitetura-informacao/design.md).

## 1. Visão geral

Organizar a descoberta das páginas atuais em torno dos contextos de arquivo pessoal, mesas como jogador, gestão como Narrador, catálogo/referência e sessão. A primeira entrega é de navegação e apresentação, mantendo rotas e parâmetros existentes.

## 2. Estado atual

- `/characters` funciona como arquivo pessoal; perfil, criação, evolução e narrativa têm destinos separados.
- `/campaigns/player` e `/campaigns` separam listas de jogador e Narrador.
- `/campaigns/:id` reúne módulos por `?view=`; `/campaigns/player/:id` reúne abas por `?tab=`.
- Sessão tem destino próprio `/campaigns/:id/session`.
- NPCs reutilizáveis ficam em `/npcs`; referências ficam sob `/master`; notas e mídias possuem destinos próprios/contextuais.
- Conferir código e atualizar `codex/ARQUITETURA-INFORMACAO-DEVELOP.md` se o estado real divergir.

## 3. Arquitetura proposta

### 3.1 Fronteiras de front-end e back-end

Manter a estrutura exigida pelo Next.js e separar responsabilidades:

| Camada | Localização atual/prevista | Responsabilidade | Pode conter |
|---|---|---|---|
| UI e páginas | `app/**/page.tsx`, `components/**` | Renderização, navegação e interação | Componentes, estado de interface, chamadas a APIs autorizadas |
| Adaptadores HTTP | `app/api/**/route.ts` | Traduzir HTTP para operações de domínio | Parsing/validação de request, autenticação inicial, status e serialização |
| Domínio e aplicação server-side | `lib/**` (ou subpastas por domínio já existentes) | Regras de negócio, autorização contextual e coordenação | Serviços, policies, queries parametrizadas e acesso a dados |
| Persistência e integrações | `lib/db.ts`, módulos de banco, `migrations/**`, integrações | PostgreSQL, armazenamento e fornecedores externos | Queries, transações, migrações e clientes de fornecedor |
| Tipos e contratos | `lib/types/**` e schemas existentes | Contratos compartilhados com validação explícita | DTOs seguros e tipos de domínio sem segredos |

`app/api/**/route.ts` continua no local exigido pelo framework. A separação ocorre por responsabilidade e dependências. Antes de mover módulos, inventariar callers e manter cada regra de autorização no servidor. Usar `server-only` nos módulos que acessam banco/segredos se isso for compatível com a versão instalada e com os padrões existentes.

### 3.2 Matriz de visões e acesso

Esta matriz é uma base de revisão. A task de inventário deve confirmar os guards e serviços reais de cada rota antes de qualquer refatoração.

| Visão/contexto | Identidade/vínculo esperado | Escopo permitido | Superfícies principais |
|---|---|---|---|
| Público e autenticação | Sem sessão ou fluxo de login | Conteúdo público e autenticação | `/`, `/auth/*` |
| Arquivo pessoal | Sessão autenticada | Próprio perfil e personagens próprios/explicitamente compartilhados | `/profile`, `/characters`, `/create-characters`, `/notes` |
| Jogador na mesa | Sessão e vínculo autorizado por personagem/participação | Dados próprios e conteúdo compartilhado com jogadores; sem segredos do Narrador | `/campaigns/player`, `/campaigns/player/:id`, APIs de handouts/eventos/chat filtradas |
| Narrador da mesa | Sessão e propriedade/autorização de Narrador naquela campanha | Gestão da campanha e conteúdo privado do Narrador | `/campaigns`, `/campaigns/:id?view=…`, APIs de campanha |
| Sessão de jogo | Sessão e participação autorizada na campanha/sessão | Estado, chat, rolagens, revelações, áudio e mídia conforme papel e visibilidade | `/campaigns/:id/session`, `/api/sessions/:id/*`, `/api/livekit/room` |
| Catálogo e referência | Sessão e autorização definida por página/API | Catálogos de regras e modelos; sem dados privados de campanha por padrão | `/npcs`, `/master/*`, `/api/*catalog*`, `/api/rule-sources` |
| Conhecimento e mídia contextual | Sessão e ACL do recurso/contexto | Notas, imagens e handouts pessoais ou compartilhados conforme vínculo | `/api/notes/*`, `/api/sheet-media/*`, `/api/handouts/*` |

Não inferir permissões somente pelo nome da rota. Confirmar endpoint e policy concretos durante task-002, incluindo criação, edição, duplicação, arquivo, eventos em tempo real e filtros de resposta.

### 3.3 Áreas de navegação

| Área | Responsabilidade | Destinos existentes |
|---|---|---|
| Arquivo pessoal | Perfil, fichas, criar ficha e notas pessoais | `/profile`, `/characters`, `/create-characters`, `/notes` |
| Mesas | Distinguir perspectiva de jogador e Narrador | `/campaigns/player`, `/campaigns` |
| Gestão da mesa | Organizar módulos existentes por tarefa | `/campaigns/:id?view=…` |
| Portal do jogador | Separar visão pessoal, compartilhada e registros | `/campaigns/player/:id?tab=…` |
| Catálogos | NPCs reutilizáveis e referências | `/npcs`, `/master/catalogo`, `/master/vantagens-defeitos` |
| Sessão | Ferramentas da noite de jogo | `/campaigns/:id/session` |

Reutilizar `ArchiveHeader`, componentes e padrões existentes; não criar abstração de navegação sem necessidade demonstrada.

### 3.4 Agrupamento inicial do hub do Narrador

- **Pessoas:** personagens, participantes e NPCs.
- **Crônica:** coterie, calendário, missões e projetos.
- **Registros e recursos:** XP, posses, mensagens, anotações e handouts.
- **Pesquisa:** referências e modelos.
- **Configurações:** dados, limites, políticas e opções da mesa.
- **Sessão:** ação separada para `/session`.

Validar módulos e valores `view` suportados no código antes de mapear itens.

### 3.5 Fluxo

1. Usuário escolhe arquivo pessoal, mesas como jogador ou mesas como Narrador.
2. Seleciona mesa e navega módulos mantendo contexto e URL profunda.
3. Abre sessão por ação distinta da gestão permanente.
4. Retorna à lista de mesas ou ao arquivo pessoal por link explícito.

## 4. Modelo de dados e migração

Nenhuma alteração de schema, dados, migração ou seed prevista.

## 5. Contratos de API

Sem alteração. Reutilizar endpoints atuais; qualquer mudança de payload ou autorização demanda revisão separada.

## 6. Interface e acessibilidade

- Consultar `UI-GUIDE.md` e `design-system.md` antes de editar navegação visual.
- Usar português brasileiro, tokens CSS existentes e indicar semanticamente o destino ativo.
- Suportar teclado, foco visível, telas desktop e celular.
- Não esconder destinos essenciais apenas em hover.

## 7. Segurança

- Mudança de menu não substitui validação server-side.
- Testar sessão ausente, campanha sem vínculo e tentativa de jogador acessar conteúdo exclusivo do Narrador nos fluxos afetados.
- Não enviar dados privados ao cliente apenas para construir navegação.

## 8. Estratégia de testes

- Testes de destinos, estado ativo, `view`, `tab` e deep links.
- Testes de autenticação, vínculo, autorização e privacidade das páginas tocadas.
- Tipos, lint e build aplicáveis; QA visual/acessibilidade desktop e celular.
- Registrar resultados reais no `CHANGELOG.md`.

## 9. Riscos e mitigação

| Risco | Impacto | Mitigação |
|---|---|---|
| Grupos escondem funções | Usuário não encontra módulos | Conferir todos os valores `view`/`tab` e testar navegação |
| Deep links quebrados | Links salvos deixam de funcionar | Preservar rotas/query params e testar histórico |
| Navegação sugere acesso indevido | Confusão ou exposição | Manter autorização server-side e testes negativos |
| Navegação longa no celular | Usabilidade reduzida | QA responsivo; manter caminhos essenciais visíveis |

## 10. Decisões e desvios

- Limites conceituais `identity`, `character`, `campaign`, `npc`, `reference`, `session`, `knowledge` e `media` orientam organização, não exigem mover arquivos nem modularizar backend nesta SPEC.
- Configurações globais, locais, organizações e central de notificações ficam fora até terem requisitos próprios.
