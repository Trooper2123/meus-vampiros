## Pre-Commit Review Report — P2

**Branch**: develop
**Files changed**: domínio/HTTP/API/UI de notas, participação dev, lifecycle de vínculos, três arquivos de testes, docs P1/P2/backlog/changelog. Sem staging/commit nesta rodada; exclusões antigas/label avulso/gerados preexistentes não fazem parte da entrega.
**Total issues found**: nenhum crítico/alto conhecido no escopo validado em memória; riscos residuais abaixo.

### File: lib/availability.ts
#### [High — Resolvido] Participação universal em dev
**Problem**: helper retornava true para qualquer usuário/mesa.
**Location**: isUserInCampaign.
**Solution**: helper compartilhado devIsUserInCampaign confere mesa existente e proprietário ou ficha vinculada. Callers de eventos, calendários, LiveKit e criação de ficha revalidados pela suíte completa, sem alterar contratos SQL.

### File: lib/notes.ts
#### [High — Prevenido] Vazamento de notas/entidades por ID e backlinks
**Problem**: grants ou vínculo não podem ampliar acesso a nota/ficha/NPC/evento/noite.
**Location**: canRead/canEdit/target/project/listNotes/validate.
**Solution**: servidor usa ator real e gestão/participação atual; privado não herda acesso do Narrador; exclusivo acompanha Narrador atual; destinatário só lê enquanto autor/destinatário participam. Projeção filtra links/contagens; input restrito e operação síncrona atômica antes de publicar estado.

### File: lib/notes-http.ts
#### [High — Prevenido] CSRF e entradas excessivas
**Problem**: mutação autenticada não deve aceitar formulários de origem externa ou alocar corpo ilimitado.
**Location**: notesActor/notesBody.
**Solution**: sessão antes de parse, JSON requerido, Origin/Sec-Fetch-Site conferidos e limite de bytes enquanto stream é lido; erro genérico sem conteúdo. APIs respondem private/no-store e Vary Cookie.

### File: components/notes/notes-panel.tsx
#### [Medium — Mitigado] Conteúdo privado em cache/editor
**Problem**: mudança de perfil/revogação não deve manter editor de outro usuário.
**Location**: NotesPanel e revalidação da nota selecionada.
**Solution**: provider SWR isolado por perfil, componente desmonta com identidade diferente; 401/403/404 descartam texto/vínculos e cache da nota. Renderização estática cobre guarda de perfil e controles; não alegar testes de interação completa de navegador.

### Summary
| Severity ativo | Count |
|---|---:|
| Critical | 0 |
| High | 0 |
| Medium bloqueante | 0 |

**Validações**: 490 testes/37 arquivos aprovados; TypeScript aprovado com `--incremental false` (cache antigo produziu diagnósticos obsoletos, não utilizados como evidência); lint zero erros/quatro avisos preexistentes; build aprovado (tsc separado porque build pula tipos); pnpm audit zero; diff-check e scan regex direcionado sem achados. Preparação exclusivamente em processos de teste isolados, sem reset de servidor em execução/serviço externo. Documentação Next/UI e skill pre-commit-review consultadas; nenhuma vulnerabilidade crítica/alta conhecida relativa à entrega.

**Verdict**: SAFE TO COMMIT no escopo do MVP em memória, não aprovação de produção/SQL ou do restante do working tree. Nenhum staging/commit/push realizado.

**Recommended next steps**:
1. SQL/produção indisponíveis explicitamente (503) até implementação futura; não anunciar durabilidade de notas em memória.
2. P1 permanece apenas planejado: sessão real/realtime/rolagens na chamada não entregues. SESSION P2 referencia noite registrada.
3. QA manual visual/acessibilidade/fluxo Auth0/LiveKit reais posteriores; SonarQube não executado. Revogação não desfaz informação já lida/copied externamente.
