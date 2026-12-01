## Pre-Commit Review Report

### Preparação do candidato — 13/10/2026 14:29 BRT

**Branch**: develop
**Files changed**: 52 arquivos no staging, conferidos após git add; nenhum arquivo excluído, spec/backlog, gerado, script antigo ou label avulso incluído. Diff-check staged aprovado e scan direcionado sem achados.
**Total issues found**: 2 observações resolvidas/excluídas; nenhum achado crítico/alto conhecido no candidato. Não declarar auditoria absoluta de partes inalteradas da aplicação.

### File: CHANGELOG.md
#### [Medium — Resolvido] Entradas duplicadas
**Problem**: Registros de clãs e especialidades apareciam duas vezes no diff.
**Location**: entradas de 13/10/2026, 13:33 e 12:18 BRT.
**Solution**: Mantida uma entrada completa de cada entrega; acrescentado registro desta revisão.

### File: components/campaign-calendar/visibility-badge.tsx
#### [Low — Excluído] Alteração avulsa de label
**Problem**: Diff troca “Apenas mestre” por “Apenas modelo.md”, sem relação com o candidato revisado.
**Location**: label de visibilidade.
**Solution**: Não incluir no staging; conteúdo local não revertido sem pedido.

### Summary
| Severity | Count |
|---|---:|
| Critical | 0 |
| High | 0 |
| Medium ativo no candidato | 0 |
| Low ativo no candidato | 0 |

**Validações**: 468 testes/34 arquivos, TypeScript/build aprovados; lint zero erros/4 avisos preexistentes; pnpm audit zero; diff-check/scan regex direcionado sem achados. Revisados guards de ator/status/revisão, projeções/overrides, APIs de clã/predação, concessões/reversões/cópia e elegibilidade; fixtures/imports pertinentes alcançados. Changelog conferido contra diff/histórico.

**Verdict**: SAFE TO COMMIT para o candidato delimitado com staging conferido; não é conclusão da SPEC inteira. Memória validada; SQL/QA de navegador adiados por decisão registrada. Nenhum reset/commit. `isUserInCampaign` permissivo em dev é risco preexistente fora deste diff e pré-requisito do P2; não implementar anotações antes da correção.

**Recommended next steps**:
1. Conferir staging sem specs/backlog locais, exclusões `.kiro/`, gerados, label avulso e script de preparação antigo não reexecutado.
2. Mensagem sugerida: `feat: integrar clãs e efeitos de predação e validar especialidades`.
3. Executar commit apenas com solicitação explícita; P2 permanece planejado.

### Clãs e efeitos de predação — 13/10/2026 13:33 BRT

**Escopo:** catálogo de clãs/mecânicas de predação, origens de concessões, comandos/APIs, normalização/orçamentos, duplicação e seletores/formulário/resumo. Documentação Next/UI e skill pre-commit-review consultadas. Revisão direcionada às mudanças desta entrega, não aprovação automática de todo o diff preexistente.

- Autenticação 401, autorização 403/isolamento, UUID/payload/allowlist, status/revisão e replay testados em memória real. Jogador não altera metadados por PUT nem remove concessões pelo editor geral; somente Narrador atual recebe orientação privada ou modifica ficha aprovada.
- Seleção/reversão preserva origens independentes, XP e danos; fichas manuais incompatíveis são rejeitadas sem escrita parcial. Cópia independente preserva origens públicas, sem mesa, aprovação ou notas privadas.
- Concessões dos 28 predadores testadas por aplicação/reaplicação/remoção, além de escolhas, exceções e restrições cruzadas. Renderização estática cobre clãs públicos e cinco grupos de escolhas; não equivale a QA de navegador.
- **Validações:** 468 testes/34 arquivos; tipos/build aprovados; lint zero erros/4 avisos preexistentes; pnpm audit zero; scan direcionado/diff-check sem achados. Build usa skip de tipos; tsc separado foi aprovado. PostgreSQL não executado, conforme backlog; preparação em memória reutilizada, sem novo reset.
- **Riscos residuais:** poderes/Alquimia e consequências contextuais não automatizados; catálogo ampliado, configuração avançada e histórico refinado pendentes. QA posterior não bloqueia esta entrega. Nenhum achado crítico/alto conhecido no escopo; scan regex/manual não substitui auditoria externa completa.

**Verdict:** COMMIT WITH CAUTION no escopo revisado, sem aprovar automaticamente o diff preexistente/staged final; SPEC agregadora continua parcial. Nenhum staging/commit e nenhuma execução SonarQube.

### Seletor de especialidades — 13/10/2026 12:18 BRT

**Escopo**: validador skills, domínio/serviço specialties, edição de personagens, formulário/painel e três arquivos de testes. Docs em codex/ após movimentação externa; nada adicionado ao staging.

- **[Medium — Resolvido] Cache/opções desatualizados**: seletor dependia somente de dados SWR salvos e ignorava pontos em edição/limites. Agora usa gerador compartilhado, prévia local, refresh por revisão e releitura autoritativa antes do comando; alterações são salvas antes de conceder/comprar.
- **[Medium — Resolvido] Rótulos/IDs/aliases inconsistentes**: formulário carregava nomes brutos e preservava aliases antigos no save. Novo catálogo/normalizador carrega rótulos corretos e serializa chaves canônicas; merge parcial preserva outras habilidades. Aliases equivalentes deduplicados, conflitos diagnosticados/rejeitados.
- **[High — Prevenido] Bypass de revisão por caixa do prefixo**: detecção de habilidades case-insensitive acompanha normalizador; teste HABILIDADE-Briga em ficha APPROVED confirma retorno a DRAFT e armazenamento canônico.

**Validações**: 31 arquivos/385 testes aprovados, TypeScript/build aprovados, lint direcionado sem erros; lint completo zero erros/cinco avisos existentes, pnpm audit zero. Testes puros/API cobrem tipos/pontos/aliases/limites/grants e save → opções; renderToStaticMarkup+SWR fallback cobre dados salvos/rascunho/sem pontos, não interação completa/QA de navegador. Diff-check e scan direcionado sem achados. Documentação Next/UI e checklist pre-commit consultadas. Nenhum reset de SPEC, banco externo ou commit.

**Verdict**: COMMIT WITH CAUTION neste escopo, sem aprovação implícita do staged final ou da SPEC inteira. Custo/autoridade continuam no servidor; SQL/QA externos seguem decisões já registradas. SonarQube não executado.

### Segurança de predação — 13/10/2026 11:54 BRT

**Branch**: develop
**Files changed**: lib/predator-types.ts, lib/characters.ts, quatro rotas de predadores, rota administrativa migrate, mensagens do catálogo e quatro arquivos de testes de segurança/rotas. Não aprova automaticamente alterações preexistentes fora desse escopo.
**Total issues found**: 5 grupos corrigidos; sem novo crítico/alto conhecido no escopo dev em memória validado.

### File: lib/predator-types.ts
#### [High — Resolvido em memória] Autorização/revisão e auditoria da ficha
**Problem anterior**: Persistência por UUID sem ator/revisão no serviço, substituição de JSON inteiro e ledger separado permitiam decisões baseadas em snapshot antigo e estado sem evento confirmado.
**Solution**: runCharacterCommand revalida proprietário/Narrador/status e revisão, projeta somente campos permitidos e grava ficha/ledger atomicamente. Preserva XP/campos narrativos/estado alheio; configuração e restrições atuais rechecadas no apply em memória. Serviços reais testam negação e conflito sem efeito.

#### [High — Resolvido em memória] Configuração/override mantinham aprovação obsoleta
**Solution**: Alterar configuração audita/incrementa revisão/invalida aprovação das fichas elegíveis com predador da mesa. Override também retorna ficha a rascunho. Nenhuma rolagem normal de ficha DRAFT aceita pelo motor. SQL usa ordem campanha → fichas em transação, mas permanece implementação futura sem teste externo nem garantia de rechecagem completa de política nesse provider.

#### [Medium — Resolvido] Entrada permissiva e referências compartilhadas
**Solution**: Rejeitados campos/códigos/tipos inválidos e listas excessivas, clones nas leituras/gravações; mapa associado ao store atual. Serviço de configuração verifica Narrador. Schema SQL retorna dados públicos de configuração sem conteúdo narrativo privado; integração externa não executada.

### File: app/api/characters/[id]/predator-type/override/route.ts
#### [Medium — Resolvido] Regras arbitrárias e duplicação ativa
**Solution**: Allowlist de regras conhecidas, sem override do bloqueio de disponibilidade da mesa; duplicação ativa retorna 409, regra desconhecida 400. Ator atual registrado em comando, aprovação invalidada e erro controlado.

### File: app/api/migrate/route.ts
#### [Medium — Resolvido] Backfill automático fora do escopo
**Solution**: Removidos chamada automática e helper de backfill de predadores; rota mantém apenas função de schema preexistente. Nenhum reset/DDL externo realizado; isso não declara inicialização SQL inteira revisada/pronta.

### Summary
| Severity atual no escopo revisado | Count |
|---|---:|
| Critical | 0 conhecidos |
| High | 0 conhecidos em dev memória |
| Medium | Melhorias futuras de replay exato/relatórios, não confirmadas como vulnerabilidades |
| Low | 5 avisos ESLint existentes fora do código tocado |

**Verdict**: COMMIT WITH CAUTION para este escopo — funcionalidades mecânicas completas, SQL operacional e seleção/revisão staged final não aprovados implicitamente.
**Recommended next steps**: Revisar staged final sem .codex; manter backlog SQL e refinamentos de predação/replay; não marcar SPEC inteira completed.

**Evidências**: 29 arquivos/364 testes aprovados; 12 casos de serviço sem mocks de persistência/autorização, com fixtures isoladas; negativos de rotas cobrem 401/403/UUID/allowlist/duplicação/entrada forjada. TypeScript/build aprovados; lint zero erros/cinco avisos; pnpm audit zero; diff-check e scan direcionado de padrões de segredos sem achados. Skill pre-commit-review e documentação Next instaladas consultadas. SonarQube/SQL/QA externos não executados; sem alegar garantias absolutas, nenhum commit ou novo reset de SPEC. Docs .codex seguem ignoradas e fora do staging.

### Duplicação — refatoração em 13/10/2026 02:12 BRT

Projeção independente extraída em helpers para danos, seleção, traços, disciplinas e poderes, mantendo allowlist/privacidade/defaults e structuredClone. Grupo de regex convertido em não capturante. Testes direcionados: 3 arquivos/24 casos aprovados; TypeScript/lint dos arquivos tocados aprovados. SonarQube não executado e relatório/IDs não fornecidos; solicitação enviada, sem inventar regra ou atribuir aprovação do scanner. Não altera parecer sobre SPEC inteira ou staged final.

### Correção da auditoria — 13/10/2026 02:07 BRT

**Branch**: develop
**Files changed**: package.json, dois lockfiles, README e CHANGELOG; docs locais .codex ignoradas. Diff total ainda contém alterações anteriores não aprovadas implicitamente.
**Total issues found**: zero críticos/altos conhecidos na auditoria atual; dois grupos médios e um baixo da revisão anterior permanecem fora desta correção.

### File: package.json
#### [Critical — Resolvido] Cadeias vulneráveis na CLI Vercel
**Problem**: Achados anteriores incluíam tar crítico e transitivas altas da ferramenta vercel instalada como dependência runtime, sem uso nos scripts/imports do projeto.
**Location**: dependência vercel e lockfiles.
**Solution aplicada**: Removida CLI vercel; preservado @vercel/analytics e demais dependências diretas. Não realizados overrides incompatíveis para silenciar audit. pnpm instalado com ignore-scripts; atualização bloqueada por acesso a node_modules foi repetida com permissão ampliada. npm package-lock sincronizado por instalação somente de lockfile. README registra impacto em eventual deploy CLI local; deploy automático não invoca a CLI pelos scripts deste projeto.

### Summary
| Severity | Count atual nesta correção |
|---|---:|
| Critical | 0 |
| High | 0 |
| Medium | 0 novos; 2 grupos residuais da revisão anterior |
| Low | 0 novos; whitespace anterior ainda requer seleção final |
| Suggestions | 0 |

**Verdict**: COMMIT WITH CAUTION para a correção de dependências — pnpm audit e npm audit sem vulnerabilidades em todas as severidades; seleção/revisão do staged final continua necessária. Não afirmar SPEC inteira concluída: itens/clãs/predação permanecem parciais. Gate de auditoria anterior resolvido, números abaixo históricos.
**Recommended next steps**:
1. Selecionar explicitamente arquivos autorizados, excluindo .codex, exclusões .kiro e artefatos.
2. Revisar staged/CHANGELOG final e preservar o registro de funcionalidades ainda parciais.

**Validações**: 27 arquivos/344 testes aprovados em Vitest 5.0.3 após reinstalação; TypeScript aprovado; build Next 16.3.8 aprovado; lint zero erros/seis avisos; pnpm audit zero e npm audit zero; diff-check direcionado aprovado; scan direcionado de padrões de segredos sem achados. Skill pre-commit-review reaplicada; documentação instalada consultada. Sem QA/SQL (fora do gate atual por decisão do usuário), sem reset/DDL, nenhum commit e nenhuma mudança staged. Não é scan exaustivo nem garantia de inexistência de vulnerabilidades desconhecidas.

### Validação atual — 13/10/2026 02:01 BRT

**Branch**: develop
**Files changed**: 105 entradas no working tree, fora da pasta .codex ignorada. Staging vazio: revisão do candidato, não aprovação de um diff staged final.
**Total issues found**: 4 grupos residuais (1 crítico, 2 médios, 1 baixo).

### File: pnpm-lock.yaml
#### [Critical] Auditoria ainda reprovada
**Problem**: pnpm audit atual: 43 achados (5 baixos, 17 moderados, 20 altos, 1 crítico). Crítico em tar, correção indicada >=7.5.19; altos em path-to-regexp, tar, minimatch, undici, js-yaml, smol-toml, basic-ftp, @fastify/busboy e braces. Melhorou frente à revisão anterior, mas não satisfaz gate obrigatório.
**Location**: árvore pnpm, incluindo ferramentas/dependências transitivas.
**Solution**: Corrigir/substituir cadeias com compatibilidade validada e repetir auditoria. Não basta aceitar versões porque build passou. Nenhuma atualização automática nesta rodada.

### File: app/api/possessions/route.ts
#### [Medium] Idempotência/ingresso de itens ainda incompletos
**Problem**: Retry após resposta perdida pode duplicar item; encaminhamento de rascunhos no ingresso depende do vínculo ainda não concluído.
**Location**: POST e integração com formulário.
**Solution**: Chave/hash estável com registro autoritativo e fluxo autorizado de ingresso, acompanhado de testes. Não apresentar essa funcionalidade como completa.

### File: CHANGELOG.md
#### [Medium] Conjunto final ainda não selecionado
**Problem**: Staging vazio, arquivos novos necessários à aplicação ainda untracked e deleções .kiro unstaged. Usar git add indiscriminado incluiria remoções e artefatos não desejados. Motivos de shadcn/Vercel/AWS confirmados pelo usuário já registrados; outros ajustes preexistentes de configuração devem corresponder ao escopo final.
**Location**: index, .kiro, artefatos gerados e configuração/lockfiles.
**Solution**: Selecionar explicitamente aplicação/testes/configuração/CHANGELOG; excluir .codex, deleções .kiro não autorizadas e artefatos, revisar staged completo e garantir registro fiel antes de commit.

### File: pages/api/auth/me.ts
#### [Low] Whitespace no diff
**Problem**: git diff --check geral ainda aponta whitespace nas linhas 35 e 41.
**Location**: linhas 35 e 41.
**Solution**: Limpar whitespace se o arquivo for incluído no conjunto final.

### Summary
| Severity | Count |
|---|---:|
| Critical | 1 grupo |
| High | 0 novos grupos de código; 20 achados altos na auditoria |
| Medium | 2 |
| Low | 1 |
| Suggestions | 0 |

**Verdict**: DO NOT COMMIT — auditoria crítica/alta ainda bloqueia; conjunto staged final inexistente.
**Recommended next steps**:
1. Resolver cadeias vulneráveis e repetir auditoria/testes.
2. Selecionar arquivos autorizados, revisar staged final e alinhar changelog.
3. Planejar conclusão do fluxo de itens sem declarar entrega completa.

**Evidências atuais**: Vitest 5.0.4: 27 arquivos/344 testes aprovados; TypeScript aprovado; eslint zero erros/seis avisos; build Next 16.3.8 aprovado. Skill pre-commit-review reaplicada; documentação instalada consultada. Role mestre corrigido e coberto por testes. SQL está fora do escopo dev em memória, no backlog; QA desejável/não bloqueante. .codex ignorada e não staged. Scan direcionado de padrões de segredos sem achados; somente .env.local.example rastreado. Não é scan completo do histórico nem validação Auth0 externa. Sem reset, conexão externa, alteração de aplicação/dependências ou commit nesta rodada. Números e gates anteriores abaixo são históricos.

### Contexto confirmado pelo usuário — 13/10/2026

.codex ignorada apenas no Git; continua disponível para planejamento/revisão local. Motivo informado para mudanças shadcn/Vercel: erros de build; motivo AWS SDK: tentativa de integração de banco não continuada. Contexto registrado no CHANGELOG versionado, resolvendo essa parte da ausência de justificativa documental. Não implica aprovação da segurança dessas versões ou integração persistente pronta. Outros ajustes de configuração e lockfiles ainda exigem revisão do conjunto final; nenhuma dependência alterada nesta confirmação.

### Escopo de arquivos — 13/10/2026 01:52 BRT

Decisão do usuário: .codex é local, fora do commit. Pasta adicionada ao .gitignore, arquivos retirados do staging e origens .kiro dos renomes também unstaged, preservando os arquivos locais. Seleção final deve excluir igualmente remoções acidentais .kiro e artefatos. Nenhum commit executado; review/specs/backlog locais não fazem parte da entrega versionada.

### QA desejável — decisão de 13/10/2026

Usuário definiu QA visual/acessibilidade e responsividade como desejáveis, a executar posteriormente, sem obrigatoriedade para o commit atual. Pendência em `../../backlog/qa-visual-responsividade.md`. Não foram executados testes visuais nem alegada aprovação de acessibilidade/responsividade. Menções anteriores a QA como gate são históricas e superadas por esta decisão. Segurança, autorização, validações automatizadas e demais achados permanecem independentes.

### Reclassificação de escopo — 13/10/2026 01:45 BRT

Decisão explícita do usuário: dev opera somente em memória, sem conexão externa entregue. Implementação/validação PostgreSQL movida para `../../backlog/integracao-postgresql.md`, pending e fora do gate atual. Ausência de DATABASE_URL não bloqueia commit de dev nem configura achado alto. Schema/caminhos SQL existentes não são declarados operacionais/validados para produção. Registros anteriores de SQL blocked são históricos superados por esta decisão, não testes SQL aprovados. Role mestre restaurado e build aprovado; auditoria alta/crítica, QA e demais pendências continuam bloqueios independentes.

### Revisão atual — 13/10/2026 01:35 BRT

**Branch**: develop
**Files changed**: 128 entradas no working tree na coleta; inclui staged, unstaged e novos arquivos. Escopo revisado: funcionalidades desta entrega, auth/roles, schema/providers, configuração/dependências e consistência documental; sem aprovação implícita de todo conteúdo preexistente.
**Total issues found**: 7 grupos residuais.

### File: pnpm-lock.yaml
#### [Critical] Auditoria da árvore pnpm reprovada
**Problem**: `pnpm audit --json` retorna 61 achados: 8 baixos, 27 moderados, 25 altos e 1 crítico. Crítico: tar, DoS por descompressão/parse sem limite; patched_versions >=7.5.19. Altos também em path-to-regexp, minimatch, undici, js-yaml, smol-toml, brace-expansion, basic-ftp, @fastify/busboy, braces e source-map-js. Números pnpm não são diretamente equivalentes aos agrupamentos npm históricos.
**Location**: árvore de dependências, incluindo cadeia Vercel.
**Solution**: Atualizar/remover/substituir cadeias afetadas com compatibilidade validada, sincronizar lockfiles/gerenciador escolhido e repetir auditoria. Não aprovado por simples override parcial ou por serem ferramentas.

### File: lib/campaigns.ts
#### [High — Resolvido em 13/10/2026 01:43 BRT] Nome do papel de Narrador alterado indevidamente
**Problem**: Diff troca `roles.includes('mestre')` por `roles.includes('modelo.md')`. Usuários com role mestre deixam de ser reconhecidos por isMaster; fallback de campanha existente não cobre Narrador sem mesa e não restabelece o contrato Auth0. Não há evidência de mudança aprovada do claim.
**Location**: linha 24.
**Correção**: Restaurado `roles.includes('mestre')` por solicitação do usuário. Teste real de isMaster: 7 casos aprovados para claim válido/ausente/inválido, incluindo rejeição de modelo.md. TypeScript e lint direcionado aprovados. As permissões por campanha não foram modificadas. Labels/mensagens modelo.md continuam pendência textual separada; não houve substituição global. O achado alto de role não bloqueia mais; os demais gates permanecem.
**Solution**: Restaurar role mestre e adicionar teste real para claim válido/inválido, mantendo checagens de campanha no servidor. Encontradas também mensagens e labels modelo.md em APIs/UI; corrigir texto para Narrador, sem alterar IDs/roles por substituição global. Nenhuma correção automática nesta revisão.

### File: lib/character-commands.ts
#### [Backlog — fora do escopo dev em memória] Implementação e validação PostgreSQL
**Problem**: DATABASE_URL ainda ausente na configuração Next efetiva. Transações, locks e constraints SQL não foram executados em PostgreSQL. É bloqueio de evidência, não vulnerabilidade SQL reproduzida. Reset obrigatório da SPEC é somente em memória e já concluído; não exige reset externo.
**Location**: provider SQL, lib/chronicle-nights.ts e lib/db.ts.
**Solution**: Implementar e validar integração SQL em SPEC futura conforme ../../backlog/integracao-postgresql.md. Não é requisito do dev atual em memória; não declarar persistência externa pronta sem validação real.

### File: app/characters/character-form-client.tsx
#### [Medium] Encaminhamento e deduplicação de itens incompletos
**Problem**: Rascunhos anteriores ao ingresso não têm encaminhamento completo; POST de posses não deduplica retry após resposta perdida.
**Location**: formulário e app/api/possessions/route.ts.
**Solution**: Concluir vínculo autorizado, origem/pending/autoria e chave/hash estável por rascunho/mesa, com testes de retry/falha.

### File: components/awake-panel.tsx
#### [Melhoria desejável — não bloqueante] QA visual/acessibilidade e responsividade
**Problem**: Build/testes Node não validam teclado/leitor de tela, responsividade e fluxo autenticado dos novos painéis.
**Location**: Awake, especialidades, recursos, rolagens e formulário.
**Solution**: Executar posteriormente conforme ../../backlog/qa-visual-responsividade.md, por perfil, resoluções e conflitos/erros, registrando evidências. Desejável, não obrigatório para o commit atual, por decisão do usuário.

### File: CHANGELOG.md
#### [Medium] Alterações preexistentes de configuração sem correspondência completa
**Problem**: Diff inclui AWS SDK/dotenv, downgrade shadcn/Vercel, exclusões de release age e override hono no pnpm-workspace; changelog registra integrações principais, mas não explica completamente essas alterações anteriores. Diff staged é majoritariamente documental e não inclui automaticamente os novos arquivos de aplicação.
**Location**: package.json, lockfiles, pnpm-workspace.yaml e index.
**Solution**: Confirmar motivo/escopo das alterações preexistentes e registrar o que realmente for entregue; selecionar arquivos explicitamente e revisar diff staged final antes de commit. Não incluir .vs ou artefatos gerados por git add indiscriminado.

### File: .codex/backlog/ideias.md
#### [Low] Whitespace em diff geral
**Problem**: git diff --check geral falha em documentos anteriores e pages/api/auth/me.ts; targeted check dos arquivos desta revisão não substitui o check do conjunto final.
**Location**: múltiplos arquivos listados pelo comando.
**Solution**: Corrigir apenas arquivos incluídos no commit final e preservar conteúdo alheio.

### Summary
| Severity | Count |
|---|---:|
| Critical | 1 grupo |
| High | 2 |
| Medium | 3 |
| Low | 1 |
| Suggestions | 0 |

**Verdict**: DO NOT COMMIT — auditoria, role de Narrador, SQL/QA e consistência do conjunto final permanecem bloqueios.
**Recommended next steps**:
1. Corrigir role e cadeias vulneráveis com testes/auditoria.
2. Validar SQL e QA sem reset de banco persistente.
3. Concluir itens, alinhar changelog/escopo e revisar staged final.

**Evidências atuais**: 26 arquivos/337 testes aprovados; tsc aprovado; eslint zero erros/seis avisos; build Next 16.3.8 aprovado. Consultada documentação instalada e reaplicada skill pre-commit-review. Scan direcionado de padrões de segredos em app/lib/components/scripts/tests sem achados; index contém somente .env.local.example, não .env real. Não é scan completo do histórico. Nenhum reset, banco externo, alteração de aplicação/dependência ou commit executado nesta rodada. Achados anteriores abaixo são histórico.

### Esclarecimento de reset — 13/10/2026 01:30 BRT

Decisão do usuário: reset obrigatório de SPEC restringe-se ao banco em memória. AGENTS.md, roteiro/template e specs sincronizados. Nenhum reset executado nesta mudança documental. Integração PostgreSQL continua pendente, mas não implica obrigação ou autorização de reset externo. Aplicação de schema/seeds/migrações persistentes exige escopo e autorização específicos; testes SQL devem ser isolados e seguros. Bloqueios de segurança/QA não são dispensados por essa alteração.

### Correção CSS — 13/10/2026 01:28 BRT

- Revisado diff de uma linha em `app/globals.css`: removido import inexistente shadcn/tailwind.css. Estilos são fornecidos por Tailwind, tw-animate-css e tema/tokens/variante dark já locais; nenhum pacote reinstalado, nenhuma alteração em dev-db.ts. Não encontrados usos das variantes abreviadas de estado/animação pesquisadas nos componentes UI.
- Consultados UI-GUIDE/design-system e documentação CSS do Next instalado. `npm run build` aprovado, `tsc --noEmit` aprovado, `eslint .` zero erros/seis avisos, diff-check CSS aprovado. Testes Node não reexecutados para remoção de import CSS; resultado anterior de 337 casos permanece histórico.
- Bloqueio de build resolvido nesta validação, mas QA visual não executado. Checklist pre-commit reaplicada; **DO NOT COMMIT** permanece por auditoria alta/crítica e SQL/QA pendentes. Registros de falha de build abaixo preservados como histórico, não estado atual.

### Provider de memória — 13/10/2026 01:23 BRT

- Skill `pre-commit-review` reaplicada ao diff do provider/testes e contexto staged/unstaged, histórico e changelog. Alterações anteriores fora do escopo não aprovadas implicitamente.
- `lib/dev-db.ts`: defaults de revision/gameState/XP, seeds com estado canônico, projeção de danos/XP sem compartilhamento de JSON, referências verificadas em criação e cascade de itens/ledger/comandos. Exclusão impede ficha referenciada no histórico Awake. Removido helper obsoleto de atualização escalar de recursos sem callers, que não representava o modelo atual. `lib/db.ts` apenas consultado como referência, sem aplicar schema em banco externo.
- Testes novos em `tests/dev-db-schema.test.ts`: defaults, seeds, isolamento de leitura/entrada, referências inválidas, proprietário e cascade. Testes Awake ajustados para estado inicial SQL-compatible `{}` em vez de undefined. Resultado total: **26 arquivos/337 testes aprovados**, TypeScript aprovado, lint zero erros/seis avisos.
- Build **reprovado** pelo mesmo import inexistente `shadcn/tailwind.css`. Audit npm atual: **40 achados (1 baixo, 2 moderados, 36 altos, 1 crítico)**. Nenhuma dependência alterada nesta rodada. Workspace utiliza também pnpm; audit npm corresponde ao package-lock, não é prova da árvore pnpm completa.
- DATABASE_URL continua ausente na configuração efetiva. Sem reset adicional, DDL ou contato com produção. Paridade de memória não substitui integração SQL/QA; holders de comandos/noites e outros providers globais permanecem separados.
- Scan direcionado de padrões de segredos nos arquivos novos/tocados sem achados; diff-check direcionado sem erros. Não equivale a scan completo do histórico.
- **Verdict: DO NOT COMMIT**: bloqueios de build, segurança e integração/QA mantidos. Documentação/CHANGELOG atualizados; nenhuma tarefa bloqueada promovida a completed.

### Revalidação — 13/10/2026 00:56 BRT

Aplicada novamente a checklist da skill `pre-commit-review`. Resultados abaixo substituem os números históricos da seção de 12/10, sem alterar a conclusão bloqueada.

- Configuração Next efetiva: `DATABASE_URL` ausente, NODE_ENV não definido, nenhuma flag explícita de banco de testes. Os arquivos locais carregáveis presentes foram verificados somente por nomes de variáveis, sem imprimir valores/credenciais. `.env` permanece ignorado e não está staged. Integração SQL não executada: não há conexão a validar nem ambiente descartável identificado. Nenhum reset, seed externo ou DDL executado.
- Solicitada localização do arquivo de configuração e confirmação de PostgreSQL exclusivo dev/test; nunca enviar URL completa ou senha. Adicionar credenciais ao armazenamento S3 não configura o banco utilizado por `lib/db.ts`, que lê `DATABASE_URL`.
- `tsc --noEmit` aprovado; `eslint .` zero erros/seis avisos; `vitest run` 25 arquivos/332 testes aprovados. Os testes continuam em memória, inclusive o arquivo denominado `campaign-calendar.integration.test.ts`.
- **[High] Build reprovado**: `app/globals.css` importa `shadcn/tailwind.css`, indisponível na versão 1.x atualmente instalada após alteração de dependências no workspace. `npm run build` falha no processamento CSS. Solução: revisar a compatibilidade do pacote/CSS e restaurar a origem dos estilos ou adaptar o import com QA, sem reintroduzir vulnerabilidades. Não alterado automaticamente nesta validação. Total atual: cinco grupos/bloqueios, incluindo essa regressão; os quatro anteriores estão detalhados no histórico.
- `npm audit --json` na árvore atual: **40 achados: 1 baixo, 2 moderados, 36 altos, 1 crítico**. Crítico remanescente em `tar`; cadeia direta `vercel` alta. Dependências foram alteradas no workspace antes desta revalidação; não foram atualizadas automaticamente nesta rodada. Ausência de outro crítico não representa resolução de todos os altos.
- Referência de clãs agora localizada em `../vtm-v5-cla/referencia-clas-vtm-v5.md`, com spec adjacente. Removido o diagnóstico de arquivo ausente; conferência mecânica, catálogo e testes continuam pendentes.
- Revisão estática confirma ausência de idempotência na criação de itens e encaminhamento dependente do vínculo bloqueado. QA autenticado/responsivo não realizado nesta rodada; testes Node não substituem navegador.
- **Verdict: DO NOT COMMIT**. Auditoria reprovada, SQL e QA ainda sem evidência obrigatória. Nenhuma tarefa bloqueada declarada concluída; nenhum commit executado.

As evidências anteriores permanecem abaixo como histórico, não como auditoria atual.

**Branch**: develop
**Files changed**: 123 entradas no working tree na coleta, incluindo alterações anteriores fora desta SPEC.
**Total issues found**: 4 bloqueios/grupos residuais.

Revisão em 12/10/2026 23:42 BRT pela skill local `pre-commit-review`. Escopo: entrega de fichas V5/início de noite e integração com predação/itens/XP; alterações anteriores não recebem aprovação implícita. Diff staged/unstaged, histórico e arquivos novos considerados. Nenhum commit executado.

### File: package-lock.json

#### [Critical] Dependências transitivas vulneráveis

**Problem**: Auditoria após atualização de Next 16.3.8 e biblioteca de dados 5.5.0 ainda informa 42 achados: 7 moderados, 33 altos e 2 críticos. Críticos em `proxy-addr` e `tar`; cadeias diretas incluem ferramentas `vercel` e `shadcn`. Ausência de entrada para Next/dados não elimina os achados restantes.

**Location**: árvore de dependências.

**Solution**: Analisar cada cadeia, atualizar/substituir/remover dependências com validação de compatibilidade e repetir auditoria. Não aplicar downgrade major sugerido pelo audit automaticamente nem dispensar gate por serem ferramentas.

### File: lib/character-commands.ts

#### [High] Integração PostgreSQL não verificada

**Problem**: Comandos implementam transações e locks, mas testes desta entrega executam provider de memória. Constraints, concorrência entre processos e rollback SQL não foram validados em conexão descartável confirmada.

**Location**: provider SQL; também `lib/chronicle-nights.ts` e `lib/db.ts`.

**Solution**: Disponibilizar PostgreSQL exclusivamente dev/test identificado, aplicar schema/fixtures sem novo reset da SPEC e executar matriz transacional/isolamento. Não usar conexão externa não confirmada.

### File: app/characters/character-form-client.tsx

#### [Medium] Fluxo de ingresso de itens incompleto

**Problem**: Rascunhos sem mesa são temporários e conservados contra consulta vazia, mas ingresso da ficha continua dependente das políticas de vínculo; criação de itens não possui deduplicação por chave. Retry após resposta perdida pode duplicar item.

**Location**: formulário e `app/api/possessions/route.ts`.

**Solution**: Concluir vínculo autorizado e encaminhamento pending com autoria; implementar chave/hash estável por rascunho/mesa e cobertura de falhas/retry antes de liberar o fluxo como completo.

### File: components/awake-panel.tsx

#### [Medium] QA visual e acessibilidade pendentes

**Problem**: Build, lint e testes de domínio/API não comprovam uso por teclado/leitor de tela, responsividade 390/768/1280 ou convergência visual dos novos painéis.

**Location**: painéis Awake, especialidades, recursos, rolagens e formulário.

**Solution**: Executar QA autenticado nos dois perfis, erros/conflitos/retries e dimensões planejadas; registrar evidências e corrigir os achados.

### Summary

| Severity | Count |
|---|---:|
| Critical | 1 grupo |
| High | 1 bloqueio de validação |
| Medium | 2 |
| Low | 0 |
| Suggestions | 0 |

**Verdict**: DO NOT COMMIT — dependências críticas/altas e validações obrigatórias pendentes. Bloqueio de integração não é afirmação de vulnerabilidade SQL reproduzida.

**Recommended next steps**:
1. Resolver auditoria e validar PostgreSQL descartável.
2. Fornecer referência de clãs e concluir efeitos/consistência de predadores conforme `../vtm-v5-predator-type/readiness.md`.
3. Concluir ingresso/deduplicação de itens e QA de interfaces.

### Evidências executadas

- `vitest run`: 25 arquivos, 332 testes aprovados após atualização de dependências; testes adicionais do formulário revisados pelo agente paralelo (28 casos pertinentes aprovados).
- `tsc --noEmit`: aprovado; build não substitui essa verificação (configuração atual pula checagem de tipos).
- `eslint .`: zero erros e seis avisos existentes; novos erros identificados corrigidos.
- `npm run build`: aprovado em Next 16.3.8.
- `npm audit --json`: 42 achados conforme acima; gate reprovado.
- Scan direcionado `BEGIN.*PRIVATE KEY`, `sk_live_`, `AKIA…` em app/lib/components/scripts/tests: nenhum achado; `.env` ignorado. Não é análise exaustiva de segredos nem validação de credenciais externas.
- `git diff --check` geral identifica whitespace em documentos/arquivos anteriores fora do escopo; whitespace nos providers tocados corrigido. Não reformatados documentos alheios.
- Testes cobrem 401/403, IDOR, origem/aprovação forjada, XP/custo/pool inválidos, dados privados, revisão/idempotência e regras básicas de Awake. Sem novos canais realtime nesta entrega.
- Políticas narrativas são provisórias documentadas; não afirmam aprovação do usuário nem implementação de todas as regras avançadas V5 de dano/cura/torpor.
- CHANGELOG atualizado com funcionalidades efetivamente implementadas e limites. Tasks mantém 4 completed e 16 blocked; SPEC não concluída.
