# Design: P1 — Modo Sessão

## 1. Visão e estado atual

`components/livekit/livekit-room.tsx`/`app/api/livekit/room/route.ts` oferecem sala/token; sessões agora são agregados PostgreSQL e a interface usa polling autenticado para convergir entre execuções Vercel. Rolagens, recursos, Awake e notas reutilizam comandos/painéis existentes; o LiveKit continua separado do estado do jogo.

Reutilizar autorização corrigida de `lib/availability.ts`, gestão da mesa, `lib/character-commands.ts`, rolagens/recursos/XP e P2, evitando um segundo motor. Não reutilizar resultados completos de Awake como DTO de sessão para jogadores.

## 2. Arquitetura mínima proposta

| Superfície | Responsabilidade |
|---|---|
| `lib/game-sessions.ts` | Sessão real, participação atual, start/close, revisão/idempotência, snapshot e projeções |
| `app/campaigns/[id]/session/page.tsx` + painel | Interface central com componentes existentes e seleção de ficha própria |
| `/api/campaigns/[id]/sessions` | Listar/iniciar sessões autorizadas |
| `/api/sessions/[id]` | Snapshot autorizado/encerrar por Narrador atual |
| Atualização do workspace | Consulta periódica dos snapshots/APIs autorizados; sem estado de broadcast por processo |
| Comandos existentes | Aceitar contexto opcional de sessão validado, sem quebrar callers atuais; polling relê o estado canônico |

Fluxo: sessão autenticada → validar mesa/sessão/ficha → comando canônico com revisão → persistência/ledger → polling do snapshot/API autorizado pelo cliente. Polling não é comando nem prova de permissão. Sala usa tokens LiveKit atuais e pode ficar indisponível sem bloquear ferramenta de jogo.

## 3. Dados e contratos

`GameSession`: UUID, campaignId, startedBy, status ACTIVE/CLOSED, startedAt/endedAt, revision; vínculo com noites por IDs validados, não embutir snapshots privados. Participação efetiva é resolvida pelo modelo atual da mesa; não criar membership concorrente. Criar sessão não exige criar/alterar NPC ou calendário.

Start/close usam chave/revisão e operação atômica; uma ACTIVE por mesa no MVP. DTO jogador contém somente fichas próprias/explicitamente autorizadas e resultados legíveis; Narrador atual obtém projeção própria, nunca dados privados pessoais de outro usuário.

PostgreSQL guarda sessões e vínculos a noites. `UNIQUE` parcial garante uma sessão ACTIVE por mesa; transações guardam criação/vínculos e encerramento/revisão/idempotência. IDs de noite são conferidos contra a mesa dentro da transação. Leituras revalidam participação e gestão atual; cliente consulta o endpoint da mesa para detectar início/encerramento e atualiza recursos/rolagens em intervalo curto durante a sessão ativa. Respostas `private, no-store`; mutações mantêm CSRF/allowlist/limites.

Sessões são persistidas nas tabelas `game_sessions`, `game_session_nights` e `game_session_close_operations`; migração aditiva pelo mecanismo existente `ensureAllTables`/`POST /api/migrate`. Antes de qualquer aplicação, destino de teste autorizado: apenas schema local isolado `meus_vampiros_test`; rollback remove somente as tabelas novas depois de confirmar que não há dados necessários. Produção Vercel exige DATABASE_URL e schema migrado; não usa memória silenciosamente. O reset/seeds isolados anteriormente registrados não são repetidos nesta tarefa.

## 4. UI e acessibilidade

Uma tela com sala recolhível, ficha própria, recursos, rolagens e ferramentas de Narrador condicionais por capacidade do servidor. Reutilizar componentes/tokens; controles sem vídeo continuam úteis em telas estreitas. Feedback de conexão, reconexão, conflito/erro e perda de acesso; foco/labels/teclado. Integração P2 usa DTO/ACL existentes, não transmite notas em canal realtime. Nunca ocultar botão como única proteção.

## 5. Segurança e testes

Testar 401/403/BOLA, sessão de outra mesa, claim mestre sem gestão, ficha de terceiro, resultado forjado, campos privados, revogação entre polls, replay/concorrência e autorização de token LiveKit. Clientes múltiplos precisam convergir por revisão; snapshots/rolagens secretos nunca aparecem em payload de jogador. Testar callers legados sem sessionId.

`pnpm test`, tsc separado, lint/build, audit/scan/diff-check e skill pre-commit-review; consultar Next instalado antes de handlers. QA visual/conexão LiveKit/hosting reais serão registrados separadamente, sem assumir cobertura por mocks. Falha de gate obrigatório bloqueia task.

## 6. Riscos/decisões

- Noite ≠ sessão real ≠ sala; IDs separados e vínculos explícitos.
- Polling autenticado evita dependência de SSE/broadcast em memória na Vercel; aumento futuro de carga pode exigir canal compartilhado, mantendo o PostgreSQL como fonte canônica.
- TTL/token de vídeo não garante revogação instantânea; task de segurança deve verificar remoção/revalidação do participante pelo provider, sem expor segredos no canal de vídeo.
- Não expandir combate, editor de notas, exclusão de mesas ou SDK alternativo neste P1.

## 7. Decisões e desvios

- Em 22/10/2026, a hospedagem Vercel e a confirmação de LiveKit levaram à troca do SSE em memória por polling e persistência PostgreSQL; LiveKit continua restrito a vídeo/áudio.
- O endpoint legado `pages/api/video-meeting.ts` não tinha callers e apenas montava nome de sala a partir do corpo do cliente; sua remoção não substitui `app/api/livekit/room`.
