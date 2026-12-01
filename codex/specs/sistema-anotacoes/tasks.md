# Tasks: Sistema de anotações — P2

## Status

`[ ] pending`, `[~] in_progress`, `[!] blocked`, `[x] completed`.
Implementação iniciada em 13/10/2026. Antes de editar código, marcar a task `in_progress`; concluir só após critérios/testes. Preparação exclusivamente em memória isolada, sem reset externo.

## Phase 1: Preparação

- [x] **task-001 — Confirmar contratos e superfícies de acesso**
  - **Description**: Revisar requisitos/design, callers, Next instalado/UI, gestão/participação, leitura de ficha/NPC/evento e identificador/resolver de sessão. Registrar decisões essenciais antes do código.
  - **Acceptance Criteria**: Não presumir acesso por role/mesa; plano identifica correção do `isUserInCampaign` permissivo em dev e callers afetados, sem wrapper alternativo que mantenha atalho inseguro.
  - **Validation**: Revisão de matriz/API e identificadores contra código real; decisão essencial ausente bloqueia tarefa dependente.
  - **Dependencies**: none.
  - **Status**: completed — Callers de membership conferidos; sessão inicial referencia noite registrada (SESSION), não sala LiveKit. Ficha de jogador só proprietário/Narrador; NPC público exige participação e PLAYER_VISIBLE; eventos everyone exigem participação. SQL indisponível retorna erro explícito, nunca fallback silencioso em produção.
- [x] **task-002 — Preparar memória uma única vez**
  - **Description**: Confirmar dev/test exclusivamente em memória; reset único pelo script existente, modelo/seeds de duas mesas, jogadores/Narradores, fichas/NPCs/eventos e contexto de sessão; atualizar construtores/fixtures.
  - **Acceptance Criteria**: Integridade aprovada e registrada em tasks/changelog antes de desenvolvimento; nenhum reset externo ou de autenticação/serviços. Falha/ambiente incerto bloqueia implementação.
  - **Validation**: Seeds reproduzíveis e IDs/relações/isolamento; não repetir reset por task.
  - **Dependencies**: task-001.
  - **Status**: completed — Memória dev/test identificada; script existente executado somente em processo isolado, seeds/integridade de mesas, fichas/NPC, evento e noite validados em notes-preparation.test.ts. Nenhum processo de servidor/banco externo alterado.

## Phase 2: Domínio, memória e APIs

- [x] **task-003 — Participação real e CRUD privado revisado**
  - **Description**: Corrigir membership dev no helper compartilhado e testar callers; implementar contratos/limites, memória/clones, CRUD PRIVATE, revisão/atomicidade/idempotência de criação.
  - **Acceptance Criteria**: Autor sem mesa opera CRUD; terceiros/Narrador não recebem privadas; retry não duplica e revisão obsoleta não sobrescreve.
  - **Validation**: Unitários/integrados de autoria, membership, clone/limites, concorrência/rollback e regressão dos callers afetados.
  - **Dependencies**: task-002.
  - **Status**: completed — MVP em memória validado em 13/10/2026: 490 testes/37 arquivos, tipos/lint/build/audit/scan/review aprovados; ver review.md. QA manual e SQL posteriores.
- [x] **task-004 — Exclusivas do Narrador e compartilhamento revogável**
  - **Description**: Políticas NARRATOR_ONLY/SHARED, grants de leitura, atribuição única explícita de mesa independente; conferir participação/papéis atuais em gravação e leitura.
  - **Acceptance Criteria**: Destinatário não edita; ex-participante/ex-Narrador não mantém acesso; último grant removido retorna PRIVATE; exclusiva não converte/compartilha.
  - **Validation**: Matriz por perfil, troca de Narrador, saída de mesa, cross-campaign e grants inválidos sem escrita parcial.
  - **Dependencies**: task-003.
  - **Status**: completed — MVP em memória validado em 13/10/2026: 490 testes/37 arquivos, tipos/lint/build/audit/scan/review aprovados; ver review.md. QA manual e SQL posteriores.
- [x] **task-005 — Vínculos/backlinks por relação única**
  - **Description**: Resolvers de quatro tipos usando modelos existentes, validar mesa/visibilidade/tipo e unicidade; consulta inversa e limpeza de relações sem apagar texto/alvos.
  - **Acceptance Criteria**: Ambas as direções autorizam nota/alvo; nenhum ID/título/tipo/contagem oculta; independente vincula só ficha própria independente.
  - **Validation**: Quatro tipos, alias CHARACTER/NPC, UUID forjado, revogação/ocultação, exclusão sem cascata e deduplicação.
  - **Dependencies**: task-004.
  - **Status**: completed — MVP em memória validado em 13/10/2026: 490 testes/37 arquivos, tipos/lint/build/audit/scan/review aprovados; ver review.md. QA manual e SQL posteriores.
- [x] **task-006 — APIs autenticadas e projeções mínimas**
  - **Description**: Rotas CRUD/backlinks, allowlist/paginação/limites, cache privado/CSRF, erros consistentes e DTOs mínimos.
  - **Acceptance Criteria**: 401/404 opaco/403 de escrita/409; filtro antes de contagens; sem forjar autoria/mesa/roles, logs privados ou publicação realtime.
  - **Validation**: Rotas com serviços reais em memória, entradas maliciosas e inspeção de payload/cache.
  - **Dependencies**: task-005.
  - **Status**: completed — MVP em memória validado em 13/10/2026: 490 testes/37 arquivos, tipos/lint/build/audit/scan/review aprovados; ver review.md. QA manual e SQL posteriores.

## Phase 3: UI e integrações

- [x] **task-007 — Hub/editor mínimo**
  - **Description**: Listagem/editor de texto, seleção de destinatários/alvos e confirmação de exclusão/compartilhamento; reutilizar componentes/SWR sem dependência nova.
  - **Acceptance Criteria**: PT-BR/tokens, labels/foco/teclado, estados e conflito sem perder texto; sucesso só após servidor; cache privado descartado no logout/troca/perda de acesso.
  - **Validation**: Renderização/handlers por perfil e cache/conflito; QA manual desejável posterior.
  - **Dependencies**: task-006.
  - **Status**: completed — MVP em memória validado em 13/10/2026: 490 testes/37 arquivos, tipos/lint/build/audit/scan/review aprovados; ver review.md. QA manual e SQL posteriores.
- [x] **task-008 — Painéis contextuais e lifecycle**
  - **Description**: Reutilizar painel em ficha/NPC, evento e sessão/noite registrada; alcançar callers/fixtures de cópia/exclusão/saída existentes. Registrar contrato P3 quando fluxo não existir, sem implementá-lo aqui.
  - **Acceptance Criteria**: Navegação bidirecional segura, duplicação sem novas notas/grants/links; ocultação/remoção não apaga nota pessoal nem mantém acesso indevido.
  - **Validation**: Integração/backlinks e regressão de calendário, fichas/cópia e noites; testes de limpeza/lifecycle dos fluxos existentes.
  - **Dependencies**: task-007.
  - **Status**: completed — MVP em memória validado em 13/10/2026: 490 testes/37 arquivos, tipos/lint/build/audit/scan/review aprovados; ver review.md. QA manual e SQL posteriores.

## Phase 4: Segurança e entrega

- [x] **task-009 — Consolidar validação funcional e segurança**
  - **Description**: Suíte específica/ampla, tipos/lint/build/audit/scan; completar testes de IDOR, papéis/grants, cache, limites, vazamentos/contagens, CSRF e atomicidade.
  - **Acceptance Criteria**: Checks obrigatórios aprovados; nenhuma vulnerabilidade crítica/alta. Falha obrigatória mantém blocked até resolução/exceção permitida e documentada; SQL/QA manual não são gates de memória.
  - **Validation**: `pnpm test`, `pnpm exec tsc --noEmit`, `pnpm lint`, `pnpm build`, `pnpm audit`, diff-check/scan e revisão manual de autorização.
  - **Dependencies**: task-008.
  - **Status**: completed — MVP em memória validado em 13/10/2026: 490 testes/37 arquivos, tipos/lint/build/audit/scan/review aprovados; ver review.md. QA manual e SQL posteriores.
- [x] **task-010 — Revisar e documentar entrega**
  - **Description**: Skill pre-commit-review; sincronizar requisitos/design/tasks/backlog/README/resumo e changelog com diff/evidências/riscos, sem concluir apenas por arquivos existentes.
  - **Acceptance Criteria**: Changelog com BRT/tipo/arquivos, revisão concluída e status coerentes; specs locais não entram automaticamente no staging/commit.
  - **Validation**: Relatório de revisão e conferência Git/docs; nenhum commit sem pedido explícito.
  - **Dependencies**: task-009.
  - **Status**: completed — MVP em memória validado em 13/10/2026: 490 testes/37 arquivos, tipos/lint/build/audit/scan/review aprovados; ver review.md. QA manual e SQL posteriores.

## Summary

| Phase | Tasks | Total | Completed |
|---|---|---:|---:|
| Preparação | 001–002 | 2 | 2 |
| Domínio/memória/APIs | 003–006 | 4 | 4 |
| UI/integrações | 007–008 | 2 | 2 |
| Segurança/entrega | 009–010 | 2 | 2 |
| **Total** | **001–011** | **11** | **11** |

## Follow-up PostgreSQL

- [x] **task-011 — Validar busca e paginação com massa temporária** — 108 notas no schema local `meus_vampiros_test`; três páginas, total, marcador, busca literal (`%`/`_`) e isolamento entre autores validados. `finally` removeu apenas os IDs inseridos pelo cenário. Vitest: 16 testes aprovados; typecheck aprovado.
