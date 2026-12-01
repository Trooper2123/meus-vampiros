# Validação do backlog — 13/10/2026 15:00 BRT

Confronto de código e testes, não inferência pela existência de uma SPEC. Dev somente em memória; QA de navegador, Auth0/LiveKit reais e SQL não foram exercitados. P1 apenas planejado; P2 entregue como MVP em memória, indisponível explicitamente em produção/ambiente SQL até provider futuro.

> HISTÓRICO de 13/10: estado atual no [índice de SPECs](../specs/README.md) e no [backlog organizado](README.md). Não usar contagens ou ausência de código deste relatório como prova do estado atual.

| Item | Evidência de implementação | O que falta |
|---|---|---|
| 001 Itens sob demanda | `app/api/possessions/route.ts`, `lib/possessions.ts`, `components/master-panel.tsx`, `tests/possessions-routes.test.ts`: criação/atribuição/revisão por perfil | Encaminhamento ao ingresso em mesa, deduplicação/idempotência completa; não considerar pronto |
| 002 Anotações | `lib/notes.ts`, `app/api/notes/`, `/notes`, painel/contextos; `tests/notes.test.ts`, `notes-ui.test.ts`, `notes-preparation.test.ts` | Persistência SQL, sessão real futura P1; QA manual posterior. SESSION atual referencia noite registrada, não sala |
| 003 Dados V5 | `lib/character-rolls.ts`, rotas por ficha, motor V5 e testes `character-rolls*.test.ts`: servidor calcula/valida/audita | Integração P1 e regras avançadas do game-upgrade |
| 004 Dados na chamada | `components/livekit/livekit-room.tsx` oferece VideoConference/áudio; rolagens em painel separado | Não encontrado vínculo de resultados/rolagens à sala; P1 planeja integrar, não entregue |
| 005 Recursos ao vivo | `lib/character-resources.ts`, `session-resources.tsx`, rotas/testes de revisão/autorização | SWR e gravação não comprovam push multi-cliente; stream/reconexão/revogação realtime no P1 |
| 006 Modo Sessão central | Fichas, vídeo, Awake e XP reutilizáveis | Não encontrado agregado/tela central de sessão real. SPEC P1 criada com oito tasks pending |
| 007 Excluir mesas inativas | Não localizado fluxo/DELETE de campanha com verificação de 30 dias | Política de inatividade, sessões ativas, retenção e consequências em fichas/notas antes de implementação |
| 008 Duplicar/excluir fichas | Cópia independente em `lib/characters.ts` e testes de origens/privacidade/recursos | `DELETE /api/characters` bloqueia com 409; helper devDeleteCharacter não equivale a exclusão entregue na UI/API |

Membership antes permissivo em dev foi corrigido em `lib/availability.ts`/`lib/dev-db.ts`, com regressão dos callers na suíte completa. Nenhum registro de anotações novo é copiado ao duplicar ficha; exclusão de evento/ficha no provider remove seus vínculos sem apagar texto.

Validação desta rodada: 490 testes/37 arquivos aprovados, TypeScript sem cache incremental e build aprovados; lint zero erros/quatro avisos preexistentes; audit zero, diff-check/scan direcionado sem achados. Review registrado na SPEC P2. Script de preparação usado somente em processos isolados de teste; nenhum reset de servidor em execução/banco externo. Checklists históricos de outras specs não foram promovidos por esta auditoria.
