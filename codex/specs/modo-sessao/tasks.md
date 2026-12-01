# Tasks: P1 — Modo Sessão

Status: `[ ] pending`, `[~] in_progress`, `[!] blocked`, `[x] completed`. Planejado em 13/10/2026, não implementado. Não executar reset nesta elaboração. Antes de código, in_progress; completed só após validações.

## Phase 1: Preparação

- [x] **task-001 — Validar sessão, autorização e dependências**
  - **Description**: Ler requisitos/design, Next instalado e UI; conferir callers de vídeo/rolagens/recursos/Awake/P2; decidir entidade de sessão, projeções e limites do hosting/SSE.
  - **Acceptance Criteria**: Sem confundir sessão/noite/sala; resolver leitura/papéis e limites definidos; P2 reutilizado sem duplicar notas.
  - **Validation**: Revisão de contratos/risco e impactos em callers/tests/fixtures/config/exports.
  - **Dependencies**: none.
  - **Status**: completed.
  - **Result**: Sessão real seguirá entidade própria, separada de noite e sala; gestão deriva da campanha atual; participantes são resolvidos pelas fichas vinculadas. Rolagens/P2 já têm APIs e ACL reutilizáveis. SSE permanece same-origin, somente invalidação e processo único; Next 16.3 usa Route Handlers Web `Request`/`Response` e `params` assíncrono. Sem suporte distribuído/SQL nesta SPEC.
- [x] **task-002 — Preparar memória isolada uma vez**
  - **Description**: Confirmar dev/test em memória, reset único pelo script vigente, modelo/seeds de duas mesas/perfis/sessões e integridade; registrar tasks/changelog antes de implementação.
  - **Acceptance Criteria**: Sem reset externo/autenticação; falha bloqueia início; fixtures reproduzíveis.
  - **Validation**: IDs/relacionamentos/papéis e isolamento, sem repetir reset por tarefa.
  - **Dependencies**: task-001.
  - **Status**: completed.
  - **Result**: `scripts/prepare-v5-development.mjs` executado uma vez em worker isolado Vitest com `DATABASE_URL` vazio; fixtures de duas mesas e perfis verificadas, integridade `ok` (3 campanhas/8 personagens incluindo seed local). Banco externo e servidor de desenvolvimento não foram alterados. O comando direto com `tsx` não estava disponível; a preparação foi executada via Vitest, exit 0.

## Phase 2: Domínio e sincronização

- [x] **task-003 — Sessões reais e APIs autorizadas**
  - **Description**: Agregado mínimo, start/close idempotentes, revisão, uma ACTIVE por mesa e snapshots por perfil.
  - **Acceptance Criteria**: Apenas Narrador atual inicia/encerra; terceiros não leem sessão/ficha; ligação com noite explícita.
  - **Validation**: Memória/API reais, 401/403, revisão/retry/rollback e projeções.
  - **Dependencies**: task-002.
  - **Status**: completed.
  - **Result**: APIs GET/POST `/api/campaigns/[id]/sessions` e GET/PATCH `/api/sessions/[id]`; uma sessão ativa por mesa, revisão, idempotência, vínculo explícito a noites registradas, autorização atual do Narrador/participante e projeção mínima de fichas aprovadas. Em dev/test, estado é volátil por processo; com PostgreSQL configurado, autorização e fichas vêm de consultas SQL, sem escrita/migração. Produção retorna 503 até existir persistência de sessão.
  - **Validation**: 6 testes de domínio/rotas incluem 401/403, participante indevido, ficha de terceiro, início concorrente, repetição, revisão, vínculo a noite de outra mesa e PostgreSQL no schema `meus_vampiros_test`.
- [x] **task-004 — Integrar comandos existentes ao contexto**
  - **Description**: Rolagens/recursos/XP/Awake aceitam contexto validado e emitem invalidação pós-sucesso; preservar callers sem contexto.
  - **Acceptance Criteria**: Resultados calculados no servidor, ficha/mesa/papel conferidos; nenhuma duplicação de motores nem falsa recuperação de recurso.
  - **Validation**: Registros/replay, campos maliciosos, segredos e regressão de callers legados.
  - **Dependencies**: task-003.
  - **Status**: completed.
  - **Result**: Rolagens, recursos, XP individual/em lote e Awake aceitam `sessionId` opcional; o servidor valida sessão ativa, mesa, perfil e ficha antes de aplicar a operação. Callers legados permanecem válidos. Comandos canônicos publicam invalidação depois do commit; falha do canal não transforma uma gravação confirmada em erro.
- [x] **task-005 — Canal SSE e reconexão seguros**
  - **Description**: Stream autenticado/audiência filtrada, sequência/heartbeat/abort/limites, revalidação atual e snapshot após reconexão.
  - **Acceptance Criteria**: Revogado não recebe eventos; nenhum segredo em broadcast; client não publica estado autoritativo; múltiplos clientes convergem.
  - **Validation**: Dois perfis/mesas, revogação, duplicatas/replay/abort, payloads secretos e providers determinísticos.
  - **Dependencies**: task-004.
  - **Status**: completed.
  - **Result**: SSE same-origin autentica na conexão e revalida audiência em cada envio e heartbeat; publica apenas sessão/tipo/sequência/revisão, limita três conexões por usuário, fecha no abort/revogação e força novo snapshot na reconexão. Teste cobre evento mínimo, sequência, cancelamento e revogação. Canal segue em memória por processo.
  - **Superseded**: O SSE em memória foi removido na task-009 por não compartilhar estado entre execuções serverless da Vercel; o workspace usa polling autenticado do PostgreSQL.

## Phase 3: Interface e vídeo

- [x] **task-006 — Tela central responsiva**
  - **Description**: Reutilizar fichas/recursos/rolagens/Awake/XP/P2 e sala recolhível, com estados de conexão/conflito/perda de acesso.
  - **Acceptance Criteria**: PT-BR/tokens, teclado/foco/labels; jogador só ficha autorizada; ferramentas restritas validadas no servidor; uso sem vídeo.
  - **Validation**: Renderização/handlers por perfil e atualização multi-cliente; QA manual posterior desejável.
  - **Dependencies**: task-005.
  - **Status**: completed.
  - **Result**: Nova tela central acessível por Narrador e jogador participante; exibe somente fichas projetadas pelo servidor, recursos, rolagens, notas P2 e ferramentas de Narrador existentes para Awake/XP. Sala é recolhível e as ações continuam disponíveis sem vídeo. Renderização de capacidades por perfil coberta por teste; QA visual manual não executado.
- [x] **task-007 — Videochamada e rolagens lado a lado**
  - **Description**: Integrar LiveKit existente, painel de resultados canônicos, tokens atuais e desconexão/revogação; falha de vídeo não bloqueia partida.
  - **Acceptance Criteria**: Nenhum SDK novo, acesso à sala fora da mesa bloqueado, resultados privados não vazam; mocks não anunciados como conexão real validada.
  - **Validation**: Tokens/host, sessão/mesa cruzadas, erro sem credenciais, saída e testes de integração de painéis.
  - **Dependencies**: task-006.
  - **Status**: completed.
  - **Result**: A tela reutiliza `LiveKitRoomLink` e o fluxo atual de rolagens; testes existentes verificam convocação, visibilidade antes da conexão e posicionamento junto ao vídeo. Não foi feita conexão contra uma sala LiveKit real.

## Phase 4: Validação e entrega

- [!] **task-008 — Segurança, regressão e revisão**
  - **Description**: Testes completos, tsc/lint/build/audit/scan, review pré-commit; atualizar tasks/backlog/changelog, registrar SQL/hosting/QA/LiveKit externos não verificados.
  - **Acceptance Criteria**: Gates obrigatórios aprovados, sem vulnerabilidade crítica/alta conhecida, riscos documentados; falha obrigatória permanece blocked.
  - **Validation**: `pnpm test`, `pnpm exec tsc --noEmit`, `pnpm lint`, `pnpm build`, `pnpm audit`, diff-check/scan e pre-commit-review.
  - **Dependencies**: task-007.
  - **Status**: blocked.
  - **Result**: 19 testes focados (cinco arquivos), TypeScript, ESLint dos arquivos alterados, build de produção e `pnpm audit --prod` aprovados; `git diff --check` limpo e scan de padrões de segredo sem correspondências. `pnpm test` completo continua falhando em 270 de 1.135 testes distribuídos por 32 arquivos (mais 9 erros), com erros recorrentes de `db` nulo e falhas fora do modo sessão. `pnpm lint` global percorre `.next-backup-*` e reporta cerca de 195 mil erros em artefatos gerados; lint direcionado passa. Skill local `pre-commit-review` não está instalada. Não marcar SPEC concluída até resolver os gates globais.

## Summary

0 tasks pending, 8 completed, 0 in_progress, 1 blocked. Sessões persistem no PostgreSQL isolado e o workspace usa polling compatível com Vercel; validação global da SPEC permanece bloqueada por falhas anteriores da suíte e do lint do repositório.

## Phase 5: Persistência compatível com Vercel

- [x] **task-009 — Persistir sessões e substituir SSE em memória**
  - **Description**: Gravar sessões, noites e operações idempotentes no PostgreSQL; substituir invalidações SSE locais por polling autenticado; remover canal legado `pages/api/video-meeting.ts`, sem remover LiveKit.
  - **Acceptance Criteria**: Estado sobrevive a reinício/instância; apenas uma sessão ativa por mesa; start/close atômicos e idempotentes; permissões reavaliadas em cada leitura; LiveKit segue independente; nenhuma migração em `public`/Vercel durante validação.
  - **Validation**: Testes de idempotência/concorrência/isolamento e caminho PostgreSQL em `meus_vampiros_test`; tsc/lint/build/audit/segredos; revisar endpoints e polling.
  - **Database**: Somente schema local `meus_vampiros_test`, após confirmação explícita. Migração aditiva; rollback remove apenas tabelas novas, sem limpeza de dados existentes. Produção/Vercel fica fora desta aplicação local.
  - **Status**: completed.
  - **Result**: DDL aditivo criado e aplicado somente a `meus_vampiros_test`; testes comprovaram leitura entre requisições, vínculos de noite, chave repetida, unicidade de sessão ativa, encerramento/revisão e isolamento de acesso. SSE/eventos em processo e endpoint legado removidos; LiveKit atual preservado. TypeScript, lint do código, build e audit passaram. Vitest saiu com código 0 após aviso de timeout ao fechar servidores. Regressão adjacente de recursos/XP/rolagens falha em 56 testes/3 arquivos porque o provider `db` não foi configurado, bloqueio anterior documentado na task-008. Suíte completa e QA LiveKit/Vercel não foram repetidos.
