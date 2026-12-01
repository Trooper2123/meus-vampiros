# Design: Sistema de anotações — P2

## 1. Visão geral

Texto simples com três políticas (`PRIVATE`, `NARRATOR_ONLY`, `SHARED`), grants de leitura e uma coleção de relações para os dois sentidos. Não manter cópias de backlinks dentro das entidades. MVP em memória implementado/validado; requisitos em requirements.md, evidências em tasks.md/review.md. Provider SQL/produção não implementado.

## 2. Estado atual e alcance da mudança

- `lib/auth0.ts`: autenticação; `lib/auth/authorization.ts`: gestão atual de mesa; `lib/availability.ts`: participação. Achado: `isUserInCampaign` permite todos em dev; precisa corrigir a origem compartilhada e testar seus callers, sem propagar esse atalho ao novo módulo.
- `lib/characters.ts`, `lib/dev-db.ts`, tipos `HUMAN_NPC`/`VAMPIRE_NPC`: fichas/NPCs. Conferir visibilidade antes de resolver alvo; participação não implica leitura de toda ficha.
- `app/api/campaign-events/route.ts`: eventos públicos/restritos; reaproveitar política, não retornar evento secreto via nota.
- `lib/chronicle-nights.ts`: noites com resultados sensíveis de Awake; projeção de contexto de sessão não inclui esses resultados. Confirmar ID/semântica antes de implementar adaptador.
- `lib/character-duplicate.ts`: mantém `data.notas` legado; módulo novo fica separado e não entra nessa cópia.
- Callers: hub/editor, resumo de ficha/NPC, eventos, noites/sessão registrada; fixtures/construtores/seeds/reset em memória; lifecycle de exclusão/saída de mesa e entidades quando existente. Não criar P1/P3 para integrar P2.
- Exports diretos, padrões atuais de serviço/rotas/SWR; nenhuma dependência nova, env, canal realtime ou abstração genérica de CRUD.

## 3. Arquitetura e fluxo

| Arquivos propostos | Responsabilidade |
|---|---|
| `lib/notes.ts` | Tipos, validação, autorização, projeções e operações atômicas |
| `lib/dev-db.ts` | Coleções, seeds/reset, índices lógicos e clones; reutilizar padrão de locks/escrita sem exigir uma ficha para nota pessoal |
| `app/api/notes/route.ts`, `app/api/notes/[id]/route.ts` | CRUD autenticado, validação estrita, DTOs mínimos |
| `app/api/notes/links/route.ts` | Consulta inversa com autorização de nota e alvo |
| `app/notes/page.tsx`, `components/notes/notes-panel.tsx` | Hub/editor e painel contextual reutilizável |
| `tests/notes*.test.ts` e testes de membership/callers | Domínio, API/memória reais, fixtures, segurança e renderização |

Sessão → validar entrada → resolver direitos atuais → mutação atômica/revisada → projeção por ator → invalidar caches próprios de nota/listagem/backlinks. Compartilhamento/exclusão mostram sucesso só após confirmação do servidor. Cache nunca compartilha dados entre usuários; limpar no logout/troca/perda de acesso, sem localStorage/service worker para notas privadas.

## 4. Modelo de dados e preparação

- `Note`: UUID, `authorUserId`, `campaignId|null`, visibilidade, título, corpo, revisão e timestamps.
- `NoteGrant`: `noteId`, `recipientUserId`; par único, somente leitura, condicionado à participação atual de autor e destinatário.
- `NoteLink`: `noteId`, `targetType: CHARACTER|NPC|EVENT|SESSION`, `targetId`; tripla única. CHARACTER/NPC compartilham coleção: validar tipo real e impedir aliases duplicados para a mesma ficha.
- Constraints: exclusivas/compartilhadas exigem mesa; privada não tem grants; compartilhada exige destinatário. Validar existência/mesa/visibilidade de cada alvo; enum polimórfico não substitui integridade referencial.
- Índices lógicos por autor, mesa, destinatário e alvo. Destinatário não recebe lista de grants; DTO de vínculos filtra alvos ilegíveis, inclusive para autor.

Memória inicial: atualizar todos os construtores/fixtures do store, clones/reset e seeds. Preparar uma vez no começo da implementação após confirmar dev/test; registrar integridade/tasks/changelog. Não resetar agora. SQL operacional/schema externo/transações reais permanecem em `../../backlog/integracao-postgresql.md`, sem DDL/backfill dos textos existentes.

Exclusão de nota remove grants/links atomicamente. Exclusão de alvo remove relações, não textos; revogação/ocultação filtra imediatamente. Exclusão futura de mesa segue RB-006 com confirmação. Duplicação não copia recursos deste módulo.

## 5. Contratos de API

Todas as rotas: sessão, UUIDs válidos, allowlists e limites. `401` sem sessão; `400` formato/campo inválido; `404` leitura de nota/alvo inexistente ou não autorizada, indistinguíveis; `403` escrita negada em nota já legível; `409` revisão/chave conflitante; `422` regra/relação inválida; `500` genérico sem dados internos.

UUIDs aplicam-se a nota/alvo/mesa; destinatários usam IDs Auth0 (strings até 200 caracteres), validados contra participação atual, não contra formato UUID. Mudança de contexto/visibilidade revalida também relações existentes; limpar vínculos ocultos/inexistentes não deve exigir revelá-los.

| Método/rota | Entrada e saída |
|---|---|
| `GET /api/notes` | `campaignId?`, `page?`, `pageSize?`; notas legíveis, títulos/resumos mínimos, sem corpos/grants; filtrar antes de paginação/contagem |
| `POST /api/notes` | título, corpo, mesa/visibilidade opcionais, destinatários/links opcionais, `idempotencyKey`; cria atomicamente, `201`; retry devolve mesma identidade |
| `GET /api/notes/[id]` | Corpo, revisão, vínculos visíveis e capacidades calculadas (`canEdit`, `canShare`, `canDelete`) |
| `PATCH /api/notes/[id]` | `expectedRevision`, campos editáveis e substituição completa opcional de destinatários/links; mesa apenas para atribuição única de nota independente |
| `DELETE /api/notes/[id]` | `expectedRevision`; elimina nota/relações/grants, nunca alvos |
| `GET /api/notes/links` | Tipo/ID do alvo e paginação; leitura atual de alvo e notas, sem contagens ocultas |

Capacidades no cliente não substituem autorização. Autor/datas/revisão/roles não são editáveis. Mesa atribuída não muda; exclusivas não convertem nem compartilham. Nenhuma escrita parcial se um grant/link falhar.

## 6. Interface e acessibilidade

Entrada “Anotações”, filtro por mesa e backlinks contextuais. Título/textarea, visibilidade, destinatários explicitamente selecionados e alvos legíveis. Confirmar exclusão/compartilhamento; informar quem lê e que Narrador não herda acesso a privadas. Exclusivas não mostram compartilhar.

Estados loading/vazio/sem mesa/sem destinatários/erro/perda de acesso/salvando/conflito; preservar texto local em conflito. Labels, foco, teclado, mensagens de status; PT-BR e tokens do UI-GUIDE/design-system. Reutilizar componentes instalados, sem editor rico. QA manual posterior, não gate atual; testes de projeção/renderização e handlers obrigatórios.

## 7. Segurança e matriz de permissões

| Visibilidade | Quem lê | Quem edita/exclui/gerencia |
|---|---|---|
| PRIVATE | Somente autor, inclusive sem mesa | Somente autor |
| SHARED | Autor; destinatários explícitos enquanto ambos participam | Somente autor; compartilhar exige participação atual |
| NARRATOR_ONLY | Somente Narrador atual da mesa | Somente Narrador atual; autoria histórica não mantém acesso |

Cada vínculo exige leitura atual do alvo separadamente. Conferir grants e papéis em toda operação e dentro da escrita atômica; nunca confiar apenas no grant/claim. Filtrar antes de contagens. Não logar texto/título privado ou transportar notas pelos canais realtime atuais. Texto escapado, proteção CSRF conforme Auth0/Next instalados, respostas privadas/no-store; consultar documentação instalada de Route Handlers antes de código. OWASP Top 10/ASVS para checklist de implementação e revisão.

## 8. Testes e validação

- Unitários: campos/limites, transições/grants, tipos/aliases de alvo, projeções, unicidade e exclusão.
- Memória/API reais: 401/404 opaco/403 de escrita, terceiros, claim mestre sem gestão, ex-Narrador, duas mesas, revogação/saída, UUIDs forjados, listas/títulos/IDs/contagens ocultos, NPC/evento secreto e contexto de sessão sem resultados privados.
- Concorrência/atomicidade: revisão obsoleta preserva conteúdo/grants/links; alvo/destinatário inválido reverte tudo; retry não duplica, chave reaproveitada com outro payload falha.
- Segurança: campos forjados, arrays/corpos excessivos, script/HTML como texto, CSRF, caches após logout/troca, nenhuma publicação realtime.
- Regressão: membership compartilhado, calendário, personagens independentes/duplicação e noites; backlinks nos dois sentidos e lifecycle sem cascata indevida.
- `pnpm test`, `pnpm exec tsc --noEmit`, `pnpm lint`, `pnpm build`, `pnpm audit`, scan de segredos/diff-check e skill pre-commit-review. Build que pula tipos não substitui tsc.

## 9. Riscos e mitigação

| Risco | Mitigação |
|---|---|
| Helper dev autorizar todos | Corrigir caminho compartilhado e testar callers antes de notas |
| Backlink revelar entidade secreta | Autorizar ambos os lados, omitir IDs/metadados/contagens |
| Grant sobreviver à saída/role | Revalidar acesso atual em cada operação |
| Noite confundida com sessão/sala | Fixar resolver em task-001; nunca expor resultados de Awake |
| Memória perder texto no reinício | Informar limitação dev; persistência externa em backlog |
| Texto publicado conter segredo manual | Confirmar destinatários; revogação não apaga informação já lida/copied fora do app |

## 10. Decisões e desvios

- Acrescentada `GET /api/notes/context` para opções de mesa/destinatários/alvos realmente autorizados; não expõe nomes de fichas privadas de outros jogadores nem resultados de Awake. UI pagina notas/backlinks e não usa IDs digitados como prova de acesso.
- Hub `/notes`, links contextuais em fichas/NPCs/eventos/noites, provider SWR por perfil e descarte de editor/cache em perda de acesso. SQL/produção retornam 503 explícito; nenhum fallback externo implementado.

- Implementação inicial guarda notas/grants/links juntos em coleção de memória vinculada à identidade do store dev, como os módulos de predadores/noites. Isso mantém atomicidade/reset e evita alterar todos os fixtures de outros módulos só para incluir coleções vazias.
- SESSION resolve somente noite registrada ativa, projetando número/data, nunca resultados de Awake. P1 definirá sessão de partida futura separadamente, sem usar UUID de sala LiveKit como sessão.

MVP sem novos frameworks: texto simples/grants de leitura/backlinks. Não migrar `data.notas`, nem ampliar P1/P3. Memória e QA/SQL posteriores conforme backlog. Contrato de sessão e leitura de alvos deve ser confirmado antes de código; documentação não comprova entrega.
