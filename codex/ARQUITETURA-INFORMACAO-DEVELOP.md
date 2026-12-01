# Arquitetura de informação — `develop`

## Critério do mapa

Este documento concilia a arquitetura conceitual proposta com as telas e endpoints existentes na branch `develop` do app `meus-vampiros`. Os caminhos estão separados entre rotas de interface implementadas, endpoints de suporte existentes e áreas conceituais ainda sem rota própria.

O modelo atual é: **usuário → arquivo pessoal → campanha/mesa → sessão de jogo**, com catálogos e anotações atravessando esses níveis.

### Estado da navegação

A navegação global já separa mesas do Narrador (`/campaigns`) e do jogador (`/campaigns/player`), inclui filtros de mesas inativas e expõe perfil, personagens, referências e anotações. A lista do jogador identifica a perspectiva e usa o título “Minhas mesas”. Esta é uma primeira fatia; ainda falta organizar as entradas de criação de ficha e agrupar módulos do hub e abas do portal conforme a proposta em `codex/specs/organizacao-arquitetura-informacao/`.

## 1. Visão geral do jogador

Base atual: `/characters` e `/campaigns`.

| Grupo | Destino implementado | Endpoint/API relacionado | Finalidade |
|---|---|---|---|
| Visão geral | `/characters` | `/api/characters`, `/api/campaigns` | Fichas, próximo encontro e atualizações recentes. |
| Meus dados | `/profile` | `/api/profile` | Nome, nickname e pronomes usados nas mesas. |
| Minhas fichas | `/characters` | `/api/characters` | Consultar fichas independentes e vinculadas. |
| Criar nova ficha | `/create-characters` | `/api/characters`, `/api/characters/validate`, `/api/characters/xp-import` | Criar, validar e importar personagem. |
| Gerenciar ficha | `/characters/:id/edit` | `/api/characters/:id`, `/api/characters/:id/status`, `/api/characters/:id/duplicate` | Editar, duplicar e alterar estado. |
| Ficha completa | `/characters/:id` | `/api/characters/:id/*` | Dados mecânicos, recursos, disciplinas e rolagens. |
| Resumo da ficha | `/characters/:id/summary` | `/api/characters/:id/session-summary` | Consulta rápida para jogo e mesa. |
| Evolução | `/characters/:id/evolution` | `/api/campaigns/:id/xp`, `/api/campaigns/:id/xp-history` | Progressão e gastos de XP. |
| Perfil narrativo | `/characters/:id/narrative` | `/api/sheet-media`, `/api/notes`, `/api/notes/links` | Retrato, relações, mídias e dados narrativos. |
| Minhas mesas | `/campaigns/player` e `/campaigns/player?view=inactive` | consulta autenticada `getPlayerCampaigns` | Mesas ativas e inativas com personagens vinculados à conta. |
| Pesquisa e referência | `/master/catalogo`, `/master/vantagens-defeitos` | `/api/discipline-powers`, `/api/merits-flaws`, `/api/predator-types`, `/api/rule-sources` | Regras, poderes, vantagens, defeitos, predadores e fontes. |
| Configurações | Parcialmente em campanhas | `/api/profile` e APIs de campanha | Não existe ainda uma página global `/configuracao`. |

`/` é a entrada pública/login. Os nomes conceituais `/meus-dados`, `/minhas-fichas`, `/mesas` e `/novo-personagem` ainda não são rotas literais.

## 2. Visão de uma mesa pelo jogador

Base atual: `/campaigns/player` para a lista de mesas e `/campaigns/player/:id` para o portal de cada mesa. `?view=inactive` filtra mesas pausadas, encerradas ou arquivadas.

| Grupo | Destino implementado | Endpoint/API relacionado | Finalidade |
|---|---|---|---|
| Visão geral | `/campaigns/player/:id` | `/api/campaigns/:id/details`, `/api/campaigns/:id/participants`, `/api/campaigns/:id/sheets` | Dashboard, personagem aprovado e conteúdo compartilhado. |
| Eu — ficha | `/characters/:id/summary` ou `/characters/:id` | `/api/characters/:id/*` | Resumo ou ficha completa. |
| Eu — narrativa | `/characters/:id/narrative` | `/api/sheet-media`, `/api/notes/links` | Relações, mídias e perfil narrativo. |
| Eu — inventário/recursos | Ficha e sessão | `/api/characters/:id/resources`, `/api/possessions` | Recursos e itens controlados pelo Narrador. |
| Meus arquivos | Workspace da sessão | `/api/campaigns/:id/player-handouts`, `/api/handouts/:id/file` | Handouts recebidos. |
| Minha coterie | `/campaigns/:id/coterie` ou `?view=coterie` | `/api/campaigns/:id/coteries` | Membros, domínio, backgrounds e objetivos. |
| Projetos coletivos | `/campaigns/:id/projects` ou `?view=projects` | `/api/campaigns/:id/projects`, `/api/campaigns/:id/projects/stakes` | Planos da coterie e individuais. |
| Eventos e quests | `?view=calendar` e `?view=missions` | `/api/campaign-events`, `/api/campaigns/:id/missions` | Eventos, prazos, missões e objetivos. |
| Calendário | `/campaigns/:id?view=calendar` | `/api/campaign-event-calendar/*`, `/api/campaign-scheduling-calendar/*` | Eventos e disponibilidade. |
| Diários e anotações | `/notes` ou `?view=notes` | `/api/notes`, `/api/notes/:id`, `/api/notes/context`, `/api/notes/links` | Registros pessoais ou compartilhados. |
| Chat e mensagens | Sessão e `?view=messages` | `/api/sessions/:id/chat`, `/api/campaigns/:id/character-sms/*` | Chat operacional e mensagens entre personagens. |
| Pesquisa e referência | `?view=research` | `/api/discipline-powers`, `/api/merits-flaws`, `/api/npc-templates`, `/api/rule-sources` | Pesquisa contextual para a mesa. |
| Voltar ao app | `/characters` ou `/campaigns` | — | Retorno ao arquivo pessoal. |

Locais e organizações ainda não possuem agregados ou rotas próprias. A área de notificações também não é uma central independente; convites, mudanças e handouts aparecem em seus contextos.

### Sessão do jogador

O workspace da sessão reúne personagem ativo, estado, chat, rolagens, visual, trilha, handouts e revelações.

| Recurso | Endpoint |
|---|---|
| Estado | `/api/sessions/:id` |
| Chat | `/api/sessions/:id/chat` |
| Rolagens | `/api/sessions/:id/rolls` |
| NPCs | `/api/sessions/:id/npcs` |
| Revelações | `/api/sessions/:id/reveals` |
| Visual | `/api/sessions/:id/visual` |
| Trilha sonora | `/api/sessions/:id/soundtrack` |
| Áudio | `/api/livekit/room` |

## 3. Visão do Mestre

Base atual: `/campaigns` e `/master`.

| Grupo | Destino implementado | Endpoint/API relacionado | Finalidade |
|---|---|---|---|
| Visão geral | `/campaigns` | `/api/campaigns`, `/api/campaign-availability` | Mesas, estados, eventos e participantes. |
| Meus dados | `/profile` | `/api/profile` | Identidade do Narrador. |
| Minhas mesas | `/campaigns` | `/api/campaigns` | Lista e gestão das campanhas. |
| Criar mesa | `/campaigns/new` | `/api/campaigns` | Criar campanha. |
| Gerenciar mesa | `/campaigns/:id` | `/api/campaigns/:id/*` | Administrar todos os módulos da mesa. |
| Catálogo de NPCs | `/npcs` e `/npcs/:id` | `/api/npcs`, `/api/npcs/:id`, `/api/npc-templates` | Criar, editar, duplicar, arquivar e reutilizar NPCs. |
| Catálogos de regras | `/master/catalogo`, `/master/vantagens-defeitos` | `/api/discipline-powers`, `/api/merits-flaws`, `/api/predator-types`, `/api/rule-sources` | Consultar referências. |

Os caminhos conceituais `/mestre/:id`, `/minhas-mesas`, `/nova-mesa` e `/gerenciar-mesas` ainda não existem literalmente.

## 4. Visão de uma mesa pelo Mestre

Base atual: `/campaigns/:id`, com módulos por `?view=`; sessão em `/campaigns/:id/session`.

| Grupo | Destino implementado | Endpoint/API relacionado | Finalidade |
|---|---|---|---|
| Visão geral | `?view=overview` | `/api/campaigns/:id/details`, `/api/campaigns/:id/cover` | Dashboard, capa e preparação. |
| Personagens | `?view=characters` | `/api/campaigns/:id/sheets`, `/api/campaigns/:id/participants` | Fichas vinculadas por status. |
| Participantes | `?view=participants` | `/api/campaigns/:id/participants`, `/api/campaign-invitations` | Convites, aprovação e associação de personagens. |
| Ficha do jogador | `/characters/:id/summary`, `/edit`, `/narrative` | `/api/characters/:id/*` | Resumo, edição e perfil narrativo. |
| NPCs | `?view=npcs`, `/campaigns/:id/npcs/new` | `/api/campaigns/:id/npcs`, `/api/npcs/:id`, `/api/sessions/:id/npcs` | NPCs vinculados e instâncias de sessão. |
| Coterie | `?view=coterie`, `/campaigns/:id/coterie` | `/api/campaigns/:id/coteries` | Estrutura coletiva, domínio e objetivos. |
| Calendário | `?view=calendar` | `/api/campaign-events`, `/api/campaign-event-calendar/*`, `/api/campaign-scheduling-calendar/*` | Eventos e disponibilidade. |
| Missões | `?view=missions` | `/api/campaigns/:id/missions` | Objetivos e prazos. |
| Projetos | `?view=projects` | `/api/campaigns/:id/projects`, `/api/campaigns/:id/projects/stakes` | Projetos pessoais e da coterie. |
| XP e evolução | `?view=xp` | `/api/campaigns/:id/xp`, `/api/campaigns/:id/xp-history`, `/api/characters/xp-import` | Atribuição, histórico e progressão. |
| Itens restritos | `?view=possessions` | `/api/possessions`, `/api/characters/:id/resources` | Recursos sob controle do Narrador. |
| Limites | `?view=limits` | `/api/campaigns/:id/limits`, `/api/campaigns/:id/limits/:limitId` | Segurança e acordos da mesa. |
| Mensagens | `?view=messages` | `/api/campaigns/:id/character-sms/*` | Mensagens entre personagens. |
| Anotações | `?view=notes` | `/api/notes`, `/api/notes/context`, `/api/notes/links` | Pistas e registros da campanha. |
| Handouts | `?view=handouts` | `/api/campaigns/:id/handouts`, `/api/campaigns/:id/handouts/upload`, `/api/campaigns/:id/player-handouts`, `/api/handouts/:id/file` | Arquivos compartilhados ou privados. |
| Pesquisa | `?view=research` | `/api/discipline-powers`, `/api/merits-flaws`, `/api/npc-templates`, `/api/rule-sources` | Referências e NPCs prontos. |
| Configurações | `?view=settings` | `/api/campaigns/:id/details`, `/cover`, `/limits`, `/blood-policy`, `/awake-settings`, `/clans`, `/predator-types`, `/settings/character-sms` | Dados, capa, limites, política de sangue, despertar, clãs, predadores e mensagens. |
| Arquivar mesa | ação da gestão | `/api/campaigns/:id/archive` | Arquivar/restaurar campanha. |
| Iniciar sessão | `/campaigns/:id/session` | `/api/campaigns/:id/sessions`, `/api/sessions/:id/*` | Abrir operação da noite. |
| Voltar ao app | `/campaigns` | — | Retornar às mesas. |

## 5. Mapa de código por camada e visão de acesso

No Next.js, páginas e handlers HTTP permanecem sob `app/`; a separação entre front-end e back-end é por responsabilidade: `app/**/page.tsx` e `components/**` compõem a interface, `app/api/**/route.ts` adapta HTTP, e `lib/**` concentra serviços, autorização e acesso a dados. `migrations/**` descreve mudanças de schema. Não importar módulos server-only em componentes cliente.

| Visão | Front-end: páginas e componentes | Back-end: rotas, serviços e limite de acesso |
|---|---|---|
| Público/autenticação | `app/page.tsx`, telas de autenticação | `lib/auth0.ts`; só conteúdo público antes da sessão |
| Arquivo pessoal | `app/profile`, `app/characters`, `app/create-characters`, `components/profile/**` | `/api/profile`, `/api/characters/**`, `/api/notes/**`; perfil próprio e ficha própria ou explicitamente autorizada |
| Jogador e portal da mesa | `app/campaigns/player/**`, `components/player-campaigns/**` | `/api/campaigns/:id/player-handouts`, eventos, sessões e SMS; vínculo autorizado, filtragem de conteúdo do Narrador |
| Narrador e gestão da campanha | `app/campaigns/**`, `components/master-panel.tsx` e painéis de domínio | `/api/campaigns/**`, `lib/campaigns.ts` e serviços de campanha; propriedade/autorização no contexto da mesa |
| Sessão de jogo | `app/campaigns/:id/session`, `components/game-session/**`, `components/livekit/**` | `/api/sessions/:id/**`, `/api/livekit/room`, `lib/game-sessions.ts`; participação e visibilidade validadas no servidor |
| NPCs e referências | `app/npcs/**`, `app/master/**`, componentes de pesquisa | `/api/npcs/**`, `/api/npc-templates`, catálogos e `lib/npc-*.ts`; acesso do catálogo e contexto conforme policy |
| Conhecimento e mídia | `app/notes`, painéis de notas/mídia/handouts | `/api/notes/**`, `/api/sheet-media/**`, `/api/handouts/**`; proprietário, vínculo e compartilhamento do recurso |

Esta tabela é um mapa inicial, não substitui revisão de policies por endpoint. Conferir operações de leitura e escrita, vínculo, filtros de payload e eventos em tempo real antes de mover serviços ou componentes.

## 6. Endpoints por agregado

| Agregado | Endpoints principais | Responsabilidade |
|---|---|---|
| Perfil | `/api/profile` | Identidade. |
| Personagens | `/api/characters`, `/api/characters/:id/*`, `/api/characters/xp-import` | Fichas, estado, campanha, recursos, rolagens e evolução. |
| Campanhas | `/api/campaigns`, `/api/campaigns/:id/*` | Mesas, participantes, regras, calendário, NPCs, XP, coterie, projetos, handouts e configurações. |
| Sessões | `/api/sessions/:id/*`, `/api/livekit/room` | Execução em tempo real, chat, rolagens, visual, áudio e trilha. |
| NPCs | `/api/npcs`, `/api/npcs/:id`, `/api/npc-templates` | Catálogo e instâncias. |
| Anotações | `/api/notes`, `/api/notes/:id`, `/api/notes/context`, `/api/notes/links` | Memória pessoal e contextual. |
| Referências | `/api/discipline-powers`, `/api/merits-flaws`, `/api/predator-types`, `/api/rule-sources`, `/api/sheet-catalog` | Catálogos VTM V5. |
| Mídia | `/api/sheet-media`, `/api/handouts`, `/api/sheet-media/upload` | Imagens, anexos e handouts. |

## 7. Conclusão arquitetural

A arquitetura implementada preserva sua intenção funcional, mas usa nomes e agrupamentos diferentes: `characters` representa o arquivo pessoal; `campaigns/:id` é o hub da mesa; `campaigns/:id/session` é o espaço de jogo; `master` e `npcs` concentram recursos do Narrador.

O principal ponto de concentração é `/campaigns/:id`, que reúne participantes, personagens, NPCs, calendário, XP, itens, limites, missões, projetos, coterie, mensagens, anotações, pesquisa e configurações. Para uma futura modularização, os limites mais coerentes com os endpoints atuais são: `identity`, `character`, `campaign`, `npc`, `reference`, `session`, `knowledge` e `media`.
