## [2026-12-03 19:24 BRT] - fix - Fix remaining test failures

- Main files: `app/characters/character-form-client.tsx`, `components/character-form/discipline-power-row.tsx`, `components/character-summary/summary-attributes.tsx`, `components/character-summary/summary-skills.tsx`, `components/game-session/session-player-workspace.tsx`, `components/game-session/session-workspace.tsx`, `lib/db.ts`, `lib/projects-coterie-schema.ts`, `lib/projects-service.ts`, `lib/coterie-service.ts`, `vitest.config.ts`, `tests/**`, and QF-002 documents.
- Show the chosen creation mode in the assisted character form. Link summary traits to the existing roll panel. Let players choose an earlier session for authorized notes and reveals. Show session load errors to players and Narrators. Use the supplied Brazilian Portuguese discipline name in accessible power selector labels.
- Fix PostgreSQL fixtures and stale UI expectations. Keep approved characters approved as required by the approval SPEC. Set a 60-second timeout only for the three slow PostgreSQL tests. Keep the global test timeout at 15 seconds.
- Validation: the Vitest JSON report passed 1,536 of 1,537 tests in 211 suites. One Blob test was skipped because `BLOB_READ_WRITE_TOKEN` was not set. `npx tsc --noEmit` and 34 focused tests passed after two type-only test edits. Lint, build, dependency audit, and security checks remain pending. `git diff --check` passed.

## [2026-12-01 20:13 BRT] - fix - Isolar variáveis de ambiente nos testes

- Arquivos principais: `vitest.config.ts`, `tests/campaign-npcs.test.ts`, `tests/character-xp-route.test.ts` e documentos QF-002.
- Vitest restaura variáveis alteradas por `vi.stubEnv` após cada caso e usa limite de 15 segundos para os testes PostgreSQL, que excedem 5 segundos em operações com várias consultas.

## [2026-12-01 20:03 BRT] - fix - Reconciliar schema de Coteries e Projects

- Arquivos principais: `migrations/20261201_session11_schema_reconciliation.sql`, `lib/db.ts`, `lib/projects-coterie-schema.ts`, `lib/projects-service.ts`, `lib/coterie-service.ts`, `tests/` e documentos QF-002.
- A migração compatibiliza o schema antigo de Coteries/Projects com Session 11. Preserva as tabelas antigas, copia Coteries com os mesmos IDs, ajusta FKs, converte estados de objetivos e preenche os campos de autoria/notas exigidos pelo schema atual.
- Validação: executada somente no PostgreSQL local com `search_path=meus_vampiros_test`. `npm run test -- tests/session11-projects-coterie.test.ts`: 13/13 aprovados; o setup aplicou a migração repetidamente sem falhas. A suíte completa ainda não foi repetida.

## [2026-12-01 17:22 BRT] - fix - Remover vulnerabilidades moderadas do toolchain

- Arquivos principais: `package.json`, `package-lock.json`, `pnpm-workspace.yaml`, `pnpm-lock.yaml`, `docs/tasks.md` e este changelog.
- A auditoria completa apontava `minimatch@10.2.6` no toolchain ESLint/TypeScript-ESLint. Overrides de npm e pnpm agora fixam `minimatch@11.0.9`; o override existente de `cross-spawn` também fica declarado nos dois gerenciadores.
- Validação: `npm audit --json` e `pnpm audit --json` sem vulnerabilidades; `pnpm why minimatch` confirma 11.0.9; 26 testes focados, TypeScript e build aprovados; lint com 0 erros e 10 avisos existentes.

## [2026-12-01 16:38 BRT] - fix - Corrigir achados da auditoria ponytail

- Arquivos principais: `app/api/campaigns/route.ts`, `lib/campaigns.ts`, `lib/campaign-invitations.ts`, `lib/predator-types.ts`, `lib/db.ts`, `app/api/migrate/route.ts`, `tests/`, `.github/workflows/quality-ci.yml`, `package.json`, lockfiles, `README.md`, `docs/plan.md` e `docs/tasks.md`.
- Criação de campanha e configurações iniciais agora usam uma transação; DDL e sincronização do catálogo saíram das requisições normais; leitura do catálogo usa transação read-only. A preparação explícita fica no endpoint administrativo protegido e no setup isolado dos testes. CI geral de PR cobre instalação, tipos, lint, testes, build e auditoria de dependências de produção. Fixado `cross-spawn` 7.1.0 via overrides para eliminar o advisory crítico encontrado durante a validação.
- Validação: 20 testes focados de transação/schema/catálogo e 6 testes de gate/navegação aprovados, TypeScript aprovado, lint com 0 erros e 10 avisos existentes, build aprovado, `npm audit --omit=dev --audit-level=high` sem vulnerabilidades. `git diff --check` limpo fora dos documentos históricos importados em `codex/`, que mantêm espaços finais usados como quebras Markdown. Uma execução Vitest avisou demora ao fechar processos auxiliares e encerrou com código 0. Auditoria completa ainda mostra 9 vulnerabilidades moderadas.

## [2026-12-01 15:25 BRT] - docs - Atualizar README sobre disponibilidade e planejamento

- Arquivo: `README.md`.
- Documenta o gate temporário da interface, esclarece que as APIs mantêm autorização própria e aponta para os índices de SPEC, plano e tarefas incrementais.
- Validação: `git diff --check` aprovado; sem testes de código por ser alteração documental.

## [2026-12-01 13:36 BRT] - feat - Disponibilidade temporária da interface

- Arquivos principais: `proxy.ts`, `app/em-construcao/page.tsx`, `app/page.tsx`, `AGENTS.md`, `docs/specs.md`, `docs/plan.md` e `docs/tasks.md`.
- Libera login e criação de fichas na interface; demais páginas apresentam “Em construção”. Rotas/API, conteúdo original e lógica permanecem no código; APIs seguem pelo middleware e autorização existentes.
- Validação: `git diff --check` aprovado. Testes, tipos, lint e build não executados nesta etapa.

## [2026-11-30 21:57 BRT] - feat - Navegação entre campanhas como jogador e Narrador

- Arquivos principais: `app/campaigns/player/page.tsx`, `app/campaigns/page.tsx`, `app/campaigns/player/[id]/page.tsx`, `components/archive-header.tsx`, `components/player-campaigns/player-campaign-list.tsx`, `tests/player-campaign-ia.test.tsx`, `vitest.access.config.ts` e `codex/ARQUITETURA-INFORMACAO-DEVELOP.md`.
- Publica `/campaigns/player` com filtros próprios para campanhas ativas e inativas. A rota exige sessão e deriva o ator do servidor; a consulta existente limita resultados às fichas não excluídas da conta.
- A navegação agora diferencia os contextos de Narrador e Jogador, inclui perfil e agrupa pesquisa e referência, preservando os destinos atuais.
- Sem mudança de schema ou de permissões. Validação: 7 testes focados aprovados; TypeScript e build aprovados; lint com 0 erros e 10 avisos preexistentes; `git diff --check` aprovado. QA visual manual desktop/mobile e leitor de tela registrado como pendência em `.codex/backlog/qa-visual-responsividade.md`.

## [2026-11-30 19:53 BRT] - fix - Fechar sessão com cleanup atômico e proteger bypass local

- Arquivos principais: `lib/game-sessions.ts`, `lib/auth0.ts`, `tests/auth-production.test.ts`, `package.json`, `pnpm-lock.yaml`, `package-lock.json` e `README.md`.
- A remoção do chat agora ocorre na mesma transação do encerramento da sessão, inclusive em repetição idempotente e sessão já encerrada. Falha no cleanup reverte o encerramento em vez de deixar mensagens sem acesso.
- A identidade sintética exige `DEV_AUTH_BYPASS=1`, `NODE_ENV=development` e execução fora da Vercel. Configuração e comportamento documentados; testes cobrem opt-in, teste, produção e Vercel.
- Next.js atualizado de 16.4.3 para 16.4.6 para corrigir sete advisories moderados de produção.
- Validação: 5 testes de autenticação e 1 teste de chat aprovados; `pnpm exec tsc --noEmit --incremental false`, `pnpm lint` (0 erros, 10 avisos existentes), `pnpm build` e `pnpm audit --prod` aprovados. A suíte completa de `session-hub-collaboration` teve 2 testes aprovados e 1 falha preexistente no compartilhamento de handout (`expectedRevision`); 1 teste foi ignorado por exigir credencial Blob. Auditoria total inclui vulnerabilidades moderadas fora das dependências de produção.

## [2026-11-11 15:18 BRT] - feat - NPCs narrativos nas mensagens da mesa (#67)

- Arquivos principais: `lib/character-sms.ts`, `lib/character-sms-npc-schema.ts`, `migrations/20261111_sms_npc_participants.sql`, `components/character-sms/character-sms.tsx`, testes `character-sms*`, workflow `npc-messaging-ci.yml` e `docs/implementation/npc-messaging-67.md`.
- Adiciona remetentes/destinatários NPC em conversas diretas, respostas e mensagens do Narrador em Coterie, sem copiar NPCs para personagens. Contratos Character continuam válidos; IDs e entregas passam a suportar identidades separadas e exclusivas.
- Jogador contata apenas NPCs cuja identidade foi revelada; somente o Narrador fala como NPC. Histórico oculta nome e ID de NPC não revelado. Arquivamento, desvinculação, troca de narrador, SMS desativado, quota, paginação e idempotência são validados no servidor.
- Migração reaplicável adiciona FKs/checks/índices tipados, substitui a PK de entregas por índices únicos parciais e preserva mensagens anteriores. Validada exclusivamente no PostgreSQL 16 local descartável, schema `meus_vampiros_test`, com dados fictícios; nenhum banco compartilhado/produção alterado. Rollback e pré-requisitos documentados.
- Corrige o contrato `isNarrator` retornado pelo backend para os seletores da UI. Reaplica as duas correções de lint já diagnosticadas em `campaign-event-calendar.tsx` e `campaign-deadline-reminders.tsx`, separando chamadas antes agrupadas por vírgula.
- Validação: 31 testes focados aprovados, incluindo integração real, concorrência, migração legada, autorização, privacidade e UI; TypeScript/build aprovados; lint global com 0 erros/10 avisos preexistentes. Auditoria: 9 moderadas na cadeia de desenvolvimento, nenhuma alta/crítica. Busca estática e revisão manual de segurança sem segredos/pontos críticos ou altos identificados no diff.
- QA autenticado no deploy/Safari iPad e execução do workflow no GitHub pendentes. Em 11/11/2026, a usuária aprovou explicitamente a substituição da skill `pre-commit-review` indisponível pela revisão manual registrada, autorizando envio da branch e abertura de PR. Sem merge, deploy ou migração em produção. Issue #67 permanece aberta até homologação.

## [2026-11-09 23:09 BRT] - fix - Importação local dos CSVs de disciplinas

- Arquivos principais: `docs/data/referencias_*.csv`, `lib/vtm-v5/research-catalog.json`, `tests/discipline-powers-route.test.ts` e `tests/wiki-reconciliation-audit.test.ts`; persistência: `discipline_research_catalog` no PostgreSQL local `::1:5432/postgres/public`.
- Atualizados os campos de 174 registros existentes conforme os 12 CSVs, incluindo 11 níveis divergentes por confirmação do usuário. IDs, status editoriais e 202 registros fora dos CSVs preservados; sem alteração de schema, fichas, campanhas ou APIs.
- Backups de origem e banco em `tmp/data-import-*-backup-2026-11-10T02-07-32-048Z.json` para rollback local. Atualização parametrizada e transacional; 174 payloads conferidos após commit.
- Validação: catálogo com 376 IDs, 174 registros alterados e 202 intactos; 24 testes focados, TypeScript e build aprovados; auditoria de dependências sem vulnerabilidades conhecidas. Lint global bloqueado por dois erros anteriores em componentes de calendário e lembretes não alterados. Lint focado dos testes aprovados.

## [2026-11-09 00:06 BRT] - fix - Revisão do catálogo de Disciplinas V5

- Arquivo principal: `lib/vtm-v5/research-catalog.json`; persistência local: `discipline_research_catalog` em `postgres/public`.
- Aplicados os 20 registros aprovados de `revisao-catalogo-v5.json` à origem e ao PostgreSQL local, preservando os 356 pendentes e ignorando o item extra sem decisão.
- Sem alteração de schema, fichas, campanhas, APIs ou permissões. Cópia dos payloads anteriores em `tmp/revisao-catalogo-v5-backup.json` para rollback local.
- Validação: 376 IDs preservados, 20 payloads conferidos com o export, 23 testes focados, TypeScript e build aprovados; auditoria com uma vulnerabilidade moderada preexistente em `minimatch`, nenhuma alta ou crítica. Lint bloqueado por dois erros preexistentes em componentes de calendário e lembretes não alterados nesta entrega.

## [2026-11-05 23:21 BRT] - fix - JSX do formulário de personagem

- Arquivo principal: `app/characters/character-form-client.tsx`.
- Fecha o fragmento JSX no ramo final das dicas assistidas, inclusive quando o texto varia conforme o modo de preenchimento.
- Validação: `pnpm build` aprovado.

## [2026-11-05 19:53 BRT] - fix - Tipagem do fuso horário de missões

- Arquivo principal: `lib/campaign-missions.ts`.
- Preserva a validação do fuso e informa à API `Intl.DateTimeFormat` que o valor já foi validado como string.
- Validação: `npx tsc --noEmit` aprovado.

## [2026-11-05 19:08 BRT] - fix - Paginação e filtros de notas sob carga

- Arquivos principais: `lib/notes.ts` e `tests/notes.test.ts`.
- Busca SQL passa a tratar `%` e `_` como texto literal; listagem de revelações ignora personagens excluídos.
- Teste integrado cria 108 notas temporárias no schema local isolado, valida paginação, total, filtro por marcador, busca e privacidade, e remove somente os IDs criados.
- Validação: `pnpm exec vitest run tests/notes.test.ts` (16 testes aprovados); `npx tsc --noEmit` aprovado; `git diff --check` aprovado.

## [2026-11-03 21:24 BRT] - fix - Tipos de SMS, Awake e Havens de coteries

- Arquivos: `lib/character-sms.ts`, `lib/coterie-service.ts`, `tests/character-awake-individual.test.ts` e `tests/character-sms.test.ts`.
- SMS: helper de erro declarado como função com retorno `never`, permitindo narrowing após validação; destinatário validado no ramo de conversa direta. Regras de autorização, transações e limites preservados.
- Coteries: preservados os campos tipados de Haven ao compor o retorno com traits, removendo casts que apagavam o contrato.
- Awake: testes validam objeto e identificador da noite antes de acessar o retorno genérico do executor de comandos.
- Validação: 12 erros TypeScript corrigidos; `npx tsc --noEmit` e `pnpm build` aprovados; 10 testes SMS aprovados, incluindo três destinatários inválidos.
- Bloqueios: lint falha internamente (`scopeManager.addGlobals is not a function`); integração Awake/coteries não validada com PostgreSQL. Tentativa da rota Awake sem banco isolado resultou em três testes barrados pela proteção do ambiente, sem mutações.
- Auditoria: uma vulnerabilidade moderada em minimatch; nenhuma alta/crítica. Revisão do ajuste sem novos segredos ou mudanças de acesso identificadas; aprovação geral permanece bloqueada pelo lint e integração pendente. Sem migração, seed, commit ou push.

## [2026-11-03] - refactor - Projects e Coterie como abas do hub

**Branch:** `feat/session-011-projects-coterie`. Revisão de navegação solicitada pelo usuário.

- **Narrador:** `/campaigns/[id]?view=projects` e `?view=coterie` montam os painéis completos dentro de `app/campaigns/[id]/page.tsx`, reutilizando a navegação lateral da Gestão da Mesa.
- **Jogador:** `PlayerCampaignPortal` inclui os painéis reais `PlayerProjectsPanel` e `CampaignCoteriePanel` nas tabs locais correspondentes, preservando o banner e a barra horizontal de abas.
- Deep links `/campaigns/player/[id]?tab=projects|coterie`; links internos Coterie → Projetos mudam de aba sem sair do portal do jogador.
- Rotas dedicadas legadas passam a redirecionar após verificação do vínculo com a mesa, sem criar uma segunda interface.
- Nenhuma alteração na mecânica de Stake, autorização dos Projects ou persistência da Coterie; a composição visual foi refatorada.
- O workflow foi atualizado para incluir portal e páginas do hub na checagem. **Validação desta revisão em andamento.**
## [2026-11-03 01:14 BRT] - feat - Implementações iniciais Awake, SG-010 e SG-011 (não homologadas)

**Branch:** `feat/spec11-sg010-awake`.

**Arquivos principais:** `lib/character-awake.ts`, `lib/campaign-awake-settings.ts`, `lib/character-discipline-rolls.ts`, `lib/session-soundtrack.ts`, respectivas rotas `app/api`, painéis `components/character-summary` e `components/game-session`, `lib/db.ts` e testes novos.

- Awake: declaração explícita de mesa externa, noites independentes por personagem, Rouse Check autoritativo com idempotência, histórico e integração à ficha e à sessão ativa do jogador.
- Awake em mesa: configuração persistida do responsável (`PLAYER_ROLLS` ou `NARRATOR_FORCES`), preparação de noite pelo Narrador, política congelada na noite e bloqueio de despertar repetido. Adicionada auditoria de alterações.
- SG-010: catálogo dos poderes efetivamente adquiridos, fórmulas simples validadas no servidor, dados normais/Fome, custo de um Rouse e bônus elegível de Potência. Poderes especiais ou sem fórmula inequívoca permanecem assistidos.
- SG-011: ambiências **originais geradas no navegador**, sem áudio comercial; Narrador altera clima/reprodução para participantes, volume e mudo individuais, estado persistido e sincronizado por consulta periódica.
- DDL aditivo: `campaigns.awake_execution_mode`, `chronicle_nights.execution_mode`, `campaign_awake_setting_events`, `session_soundtrack_state`, `session_soundtrack_commands`.
- Novos testes escritos: `tests/character-awake-individual.test.ts`, `tests/discipline-player-rolls.test.ts`, `tests/session-soundtrack.test.ts`.
- **Validação: NÃO EXECUTADA.** Não houve checkout completo, typecheck, lint, build, PostgreSQL isolado, execução de testes, nem teste de áudio em navegador. A implementação é **experimental** e não está homologada.
- Pendentes: ampliar catálogo para poderes com mecânicas especiais, testes resistidos, custo múltiplo de Rouse/Fome 5 assistida, revisão de segurança completa e trilhas em arquivo/licenciadas.
## [2026-11-03 12:28 BRT] - docs - Atualizar panorama e verificações antes de push

## [2026-11-03] - feat - Página Coterie independente, visão do Narrador e jogador

**Branch:** `feat/session-011-projects-coterie`.

- Rota `/campaigns/[id]/coterie` com identidade gótica e navegação da campanha, independente de Projects.
- Painel completo com apresentação de membros, domínio, Backgrounds, vantagens/defeitos, Havens e seus traits, favores/dívidas e objetivos coletivos.
- Narrador cria e administra Coteries e recursos, jogador membro consulta e propõe objetivos e Projects coletivos sem alterar recursos.
- API restringe listagem às Coteries das quais o jogador é membro ativo; administrador de mesa consulta todas.
- Testes de integração ampliados, CI configurada para incluir os novos arquivos; **resultado da execução desta revisão ainda não confirmado**.

## [2026-11-03] - feat - Projetos na visão do jogador

**Branch:** `feat/session-011-projects-coterie`.

- Novo painel `PlayerProjectsPanel` utilizado somente na área do jogador, na mesma rota exclusiva de Projects, sem reutilizar a tabela administrativa do Narrador.
- Cards e filtros correspondentes à referência do usuário: Todos, Meus, Em parceria, Da Coterie, status, progresso e Project Die.
- Classificação dos projetos por vínculo real com personagem e Coterie calculada no backend; nenhuma visibilidade nova é concedida só por um filtro do navegador.
- Jogador cria, edita e submete rascunhos próprios, acompanha seus Projects e solicita Goal Roll. Operações de Stake, aprovação, Launch e Increment continuam exclusivas do Narrador.
- Testes adicionais cobrem permissões e os três tipos de vínculo. **Homologação da versão atual ainda depende de CI e QA.**

## [2026-11-03] - feat - Tela independente Projetos da Mesa e Stake vinculado à ficha

**Branch:** `feat/session-011-projects-coterie`.

- Implementada a página `/campaigns/[id]/projects` usando estrutura e identidade visual da campanha, com filtros, busca, tabela, dossiê, criação e ações de resolução.
- Narrador pode consultar/criar projetos de toda a campanha; jogador consulta apenas Projects autorizados de seu personagem, colaboração ou Coterie.
- Interface para relacionar jogadores e NPCs existentes na mesa, com atualização auditada por comando.
- Mecânica de Stake agora consulta os pontos de Background da ficha, desconta reservas de outros Projects, valida a escolha no servidor e registra reserva/liberação no ledger de personagem. Não usa vantagens gerais como Stake.
- Incluído endpoint de saldo de Stake com acesso exclusivo ao Narrador e testes de prevenção de reserva duplicada.
- Não altera a página Coterie; homologação final, QA visual e enforcement de Stake em todos os consumidores externos do atributo ainda pendentes.
- **Validação pendente para este HEAD:** a CI verde registrada anteriormente cobre uma revisão anterior desta feature, não os novos arquivos.

## [2026-11-03] - feat - Projetos separados de Coterie; colaboração entre jogadores e NPCs

**Branch:** `feat/session-011-projects-coterie`.

- Corrige a SPEC-SESSION-011 para exigir páginas separadas e papéis definidos: Narrador visualiza/cria todos os Projects; jogador consulta apenas projetos do próprio personagem, dos quais participa ou de sua Coterie.
- Backend recebe `npcParticipantIds` apenas no comando do Narrador, valida `campaign_npcs` da mesma mesa, registra parceiros NPC na entidade `project_npc_participants` e preserva o nome de apresentação.
- Diferencia permissão de consulta e edição: colaborador pode acompanhar; somente proprietário/responsável ou Narrador altera rascunhos.
- Teste de integração novo para acesso de Narrador, dois jogadores parceiros, NPC e impedimento de alteração por colaborador.
- Interface real mantida sem alterações até os dois mockups em estilo existente serem apresentados/aprovados.
- Revalidar CI após esses commits antes de declarar homologação.

## [2026-11-03 12:30 BRT] - feat - Iniciar SPEC-SESSION-011: Projects e Coterie

**Branch:** `feat/session-011-projects-coterie`. **Estado:** implementação experimental; **não homologada**.

**Arquivos principais:** `lib/projects-coterie-schema.ts`, `lib/db.ts`, `lib/session11-common.ts`, `lib/coterie-service.ts`, `lib/projects-service.ts`, `lib/vtm-v5/projects.ts`, `app/api/campaigns/[id]/coteries/route.ts`, `app/api/campaigns/[id]/projects/route.ts`, `tests/project-mechanics.test.ts`, `tests/session11-projects-coterie.test.ts`, `.github/workflows/spec-session-011-ci.yml`.

- Adiciona schema aditivo para múltiplas Coteries por campanha, membros, Domain (Chasse, Lien, Portillon), Backgrounds compartilhados, vantagens/defeitos, Haven/Hangout, Boons/Debts e Goals. Registra histórico e idempotência de comandos.
- Semear 15 tipos iniciais do Corebook com sugestões de configuração (não concede pontos automaticamente); catálogo é extensível.
- Projetos pessoais e de Coterie: criação por jogador, envio, aprovação do Narrador, Scope, Increment, Launch Roll no servidor, confirmação posterior de Stake, Project Die, Goal Roll resistido e encerramento.
- Define membros participantes; restringe Stakes a participantes ou recursos compartilhados e impede reservas incompatíveis entre diferentes Projects.
- Goal Roll usa Project Die como tamanho do pool de oposição; dez do jogador contam um sucesso sem crítico, enquanto a oposição pode fazer crítico.
- Adiciona rotas autenticadas com verificação de vínculo com mesa, acesso por recurso, revisão otimista e comandos idempotentes.
- Adiciona testes e CI com PostgreSQL isolado; **não foram executados neste ambiente**. Não aplicar migrações em produção sem aprovação/backup.
- **UI não implementada:** conforme SPEC §25, primeiro apresentar mockup para aprovação; backend e estrutura de dados não constituem implementação integral.
- Pendências: integrar reserva de Stakes a todos os outros usos de Backgrounds, fontes suplementares do catálogo, XP/consequências narrativas avançadas, adversários NPC/FACTION, automação temporal, teste real de build/DB e revisão de segurança.

## [2026-11-03 — validação da SPEC-SESSION-011] - test - CI focada aprovada

**Arquivos principais:** `lib/projects-service.ts`, `lib/session11-common.ts`, `lib/coterie-service.ts`, `tests/session11-projects-coterie.test.ts`, `docs/implementation/session-011-projects-coterie-status.md`.

- Correções de controle de acesso: ex-membro não consulta Projects coletivos, participantes pessoais autorizados acompanham seus projetos, mesa arquivada permite leitura sem permitir mutações e IDs Auth0 não são expostos na listagem de Projects.
- GitHub Actions run `41670212248`: TypeScript, lint focado, 12 testes (2 arquivos), build de produção e auditoria de dependências de produção **aprovados**; auditoria reportou zero vulnerabilidades de produção.
- A interface permanece **bloqueada por aprovação visual** prevista na SPEC §25. Integração de Stake nos módulos externos, regras narrativas especiais e QA manual ainda pendentes; PR #61 permanece draft.

## [2026-11-02 04:22 BRT] - fix - Atualizar teste da listagem de campanhas

**Arquivos principais:** `tests/session-notes-ui.test.tsx`.

- Substitui a propriedade removida `archived` por `view="inactive"` nas duas renderizações de MasterPanel.
- TypeScript aprovado. Teste focado executado excluindo cópias de testes do worktree aninhado.
- Revisão pré-commit sem bloqueios ou segredos no diff; 4 testes e lint focado aprovados. Auditoria: produção sem vulnerabilidades; 12 moderadas em ferramentas de desenvolvimento, sem altas/críticas.

## [2026-11-02 00:36 BRT] - fix - Corrigir fluxo de anotações com marcador

**Tipo:** fix

**Arquivos principais:** `lib/notes.ts`, `tests/notes.test.ts`, `tests/postgres-global-setup.ts`, `migrations/20261102_notes_markers_search.sql`.

- Corrige o `INSERT` de anotações para persistir corretamente o marcador e aplica a migração de marcadores no schema isolado dos testes.
- Aplica a migração aditiva no PostgreSQL local de desenvolvimento (`postgres/public`) em transação.
- Valida criação, pesquisa com filtros e edição pela API na suíte focada de anotações.

## [2026-11-01 23:53 BRT] - fix - Corrigir parse das páginas de campanha

**Tipo:** fix

**Arquivos principais:** `app/campaigns/[id]/page.tsx`.

- Corrige a sessão usada no painel de anotações e remove um fechamento `div` excedente que impedia a compilação da página.
- Validação: ESLint focado e `npx tsc --noEmit` aprovados.

## [2026-11-02 01:25 BRT] - fix - Corrigir erros de tipos no hub e painel de notas

**Tipo:** fix

**Arquivos principais:** `components/notes/notes-panel.tsx`, `components/livekit/livekit-room.tsx`, `app/globals.css`.

- Restaura o import de `Link` usado nos vínculos de anotações.
- Usa a API compatível de `VideoConference` e evita exibir o chat nativo quando o painel customizado está ativo.
- Validação: `npx tsc --noEmit` e lint focado.

## [2026-11-01 03:04 BRT] - chore - Validar animacao de rolagem

**Tipo:** chore

**Arquivos principais:** `components/character-summary/dice-scene-3d.tsx`, `components/character-summary/animated-dice.tsx`.

- Validados tipos, lint e build de producao. Auditoria npm sem vulnerabilidades altas ou criticas; testes automatizados nao executados para esta alteracao visual.
## [2026-11-01 02:49 BRT] - style - Deixar ficha visivel sob a rolagem

**Tipo:** style

**Arquivos principais:** `components/character-summary/dice-scene-3d.tsx`.

- Torna o overlay da arena translúcido e o canvas transparente para manter a ficha visível durante a animação.
## [2026-11-01 02:48 BRT] - style - Aumentar dados animados em 40 por cento

**Tipo:** style

**Arquivos principais:** `components/character-summary/dice-scene-3d.tsx`.

- Amplia cada D10 da cena para 1,4x, mantendo o posicionamento atual dos dados.
## [2026-11-01 02:47 BRT] - feat - Simular lancamento e quicada dos dados

**Tipo:** feat

**Arquivos principais:** `components/character-summary/dice-scene-3d.tsx`.

- Substitui o giro no lugar por trajetorias com gravidade, quicadas, atrito e sombra na arena; os valores de rolagem permanecem definidos pelo servidor.
## [2026-11-01 02:45 BRT] - style - Melhorar contraste e ampliar animacao dos dados

**Tipo:** style

**Arquivos principais:** `components/character-summary/dice-scene-3d.tsx`, `components/character-summary/animated-dice.tsx`.

- Adiciona contornos visiveis aos dados escuros e expande a cena 3D para tela cheia, mantendo a acao para pular a animacao acessivel no overlay.
## [2026-11-01 02:41 BRT] - style - Sincronizar tremor da arena com o impacto

**Tipo:** style

**Arquivos principais:** `components/character-summary/dice-scene-3d.tsx`.

- Inicia o tremor 150 ms após a arena montar e o encerra após 300 ms; os temporizadores são limpos ao desmontar.
## [2026-11-01 02:40 BRT] - style - Adicionar efeito shake aos dados

**Tipo:** style

**Arquivos principais:** `app/globals.css`, `components/character-summary/dice-scene-3d.tsx`.

- Define a animação reutilizável `animate-shake` no tema Tailwind v4 e aplica o movimento à arena 3D durante a rolagem, respeitando a preferência por movimento reduzido.
## [2026-11-01 02:38 BRT] - feat - Animar dados D10 com React Three Fiber

**Tipo:** feat

**Arquivos principais:** `components/character-summary/dice-scene-3d.tsx`.

- Atualiza a cena 3D da rolagem para dados D10 girarem e desacelerarem, diferenciando dados de Fome pelos tokens do tema; os resultados continuam calculados no servidor.
## [2026-11-01 02:05 BRT] - fix - Corrigir JSX na lista de personagens

**Tipo:** fix

**Arquivos principais:** `app/characters/page.tsx`.

- Simplifica a renderizacao dos rotulos de status para evitar erro de parsing JSX durante a compilacao da pagina de personagens.
- Verificacao de tipos passou com `npx tsc --noEmit`; build e testes nao executados.

## [2026-11-01 01:52 BRT] � chore - Sincronizar Next.js e SWC

**Tipo:** chore

**Arquivos principais:** `package.json`, `package-lock.json`, `pnpm-lock.yaml`.

- Atualiza a faixa de Next.js para 16.4.3 e sincroniza as vers�es dos pacotes SWC nos lockfiles do npm e pnpm para evitar incompatibilidade de compilador.
- Valida��o local confirmou Next.js e SWC em 16.4.3; testes, lint e build n�o executados.

## [2026-11-01 00:19 BRT] � fix - Permitir rolagens em fichas independentes

**Tipo:** fix

**Arquivos principais:** `lib/character-rolls.ts`, `app/api/characters/[id]/rolls/route.ts`, `components/character-summary/character-rolls.tsx`, `tests/character-rolls.test.ts`.

- O dono pode fazer rolagens p�blicas em fichas independentes no estado `DRAFT`; rolagens secretas continuam restritas ao Narrador e fichas vinculadas � mesa continuam exigindo aprova��o.
- Adicionado teste para rolagem independente em rascunho. Valida��o autom�tica pendente.

## [2026-10-31 18:00 BRT] � feat - Escolher modo ao criar personagem

**Tipo:** feat

**Arquivos principais:** `components/character-creation-dialog.tsx`, `app/characters/character-form-client.tsx`, `app/api/characters/route.ts`, `components/character-form/{attributes-step,skills-step}.tsx`.

- Ao iniciar ficha independente, a pessoa escolhe cria��o assistida V5 ou transcri��o de valores existentes; o modo � validado no servidor e salvo no rascunho.
- Transcri��o aceita valores atuais sem impor distribui��o inicial; fichas vinculadas preservam regras da mesa. Cancelar n�o cria rascunho.
- Testes focados adicionados para escolha, cancelamento, valida��o do modo e limites de ficha vinculada.
## [2026-10-31 17:09 BRT] — fix - Liberar envio de imagens em anotações

**Tipo:** fix

**Arquivos principais:** `migrations/20261029_session_notes_images.sql` (existente, sem alteração), `README.md`, `CHANGELOG.md`.

- Produção estava com a constraint de `sheet_media.subject_type` limitada a `CHARACTER` e `NPC`; uploads de imagens de anotações usam `NOTE`.
- Com autorização de produção e backup recuperável já confirmado, aplicada a migração existente em transação. Confirmados os tipos `NOTE` nas duas constraints e os dois índices; zero revelações antigas precisaram ser convertidas. Sem seeds ou limpeza.

## [2026-10-31 17:04 BRT] — fix - Habilitar salvamento de NPCs em produção

**Tipo:** fix

**Arquivos principais:** `migrations/20261023_npcs_sheet_narrative.sql` (existente, sem alteração), `README.md`, `CHANGELOG.md`.

- Diagnóstico somente leitura confirmou banco `neondb`, schema `public`, com `campaigns`, `characters`, `game_sessions` e `notes`, mas sem as tabelas da migração de NPCs.
- Com autorização explícita e backup recuperável confirmado, aplicada a migração existente em transação, com timeout de lock/comando e rollback automático em falha. Confirmadas as dez tabelas e `campaigns.allow_player_narrative_edits`. Sem seeds ou limpeza.

## [2026-10-31 16:53 BRT] — style - Menu lateral da ficha acompanha a página

**Tipo:** style

**Arquivos principais:** `app/globals.css`.

- Remove o posicionamento fixo por rolagem de `.character-summary-nav`; o menu segue o fluxo da página no desktop e no mobile.

## [2026-10-31 15:21 BRT] — feat - Navegação do dossiê e atalhos de rolagem

**Tipo:** feat

**Arquivos principais:** `app/characters/[id]/character-summary-client.tsx`, `components/character-summary/{character-summary,summary-attributes,summary-skills,character-rolls}.tsx`, `tests/{character-summary-notes,character-rolls-ui,character-rolls}.test.ts`.

- A ficha oferece âncoras para recursos, atributos, habilidades, vantagens, disciplinas e rolagens. Atributos e habilidades levam ao painel V5 existente com o traço preenchido; a confirmação e o cálculo continuam no servidor.
- Corrige duas anotações de tipos em testes de rolagem já modificados localmente. Sem nova API, migração, seed ou alteração de permissão.
- Validação: 5 testes focados, TypeScript, lint global (5 avisos antigos), build e auditoria de dependências de produção sem vulnerabilidades. Auditoria completa encontrou 13 achados moderados na cadeia de desenvolvimento, sem correção disponível no relatório. QA manual de teclado/mobile pendente; a SPEC completa continua em andamento.

## [2026-10-29 21:00 BRT] — feat - Arquivar mesas, anexar imagens e preservar revelações por sessão

**Tipo:** feat

**Arquivos principais:** `app/api/campaigns/[id]/archive/route.ts`, `app/campaigns/{page.tsx,[id]/page.tsx}`, `lib/{campaign-archive,game-sessions,notes,sheet-media,sheet-records,npc-http}.ts`, `components/{campaign-archive-control,master-panel,sheet-media-panel}.tsx`, painéis de sessão/notas/revelações, `migrations/20261029_session_notes_images.sql`, testes de arquivamento/notas/imagens/sessão, `tests/postgres-global-setup.ts`, `vitest.session-notes.config.ts`, `README.md` e `UI-GUIDE.md`.

- Implementa a preferência confirmada de arquivar/restaurar mesas, preservando todos os vínculos, fichas, notas, imagens e sessões. Exige proprietário e confirmação do nome no servidor, bloqueia arquivamento durante sessão ativa e novas sessões arquivadas. Listagem principal e revalidação separam mesas atuais/arquivadas. Arquivar não é exclusão física nem bloqueio geral de edição do acervo.
- Reutiliza retratos existentes de personagens próprios e NPCs do Narrador. Anotações salvas aceitam imagens pelo upload privado existente, com limites, reencodificação, quota e ACL herdada da nota; compartilhamento não concede edição das imagens ao leitor. Ocultação/revogação de nota bloqueia leitura dos bytes no servidor.
- Revelações são salvas atomicamente como anotações vinculadas à sessão, com texto e imagens; criações livres começam não reveladas. Narrador controla revelar/ocultar inclusive após encerramento, enquanto jogadores recebem apenas registros revelados. Notas de revelação não permitem exclusão ou compartilhamento genéricos. Alterações privadas posteriores da ficha original não mudam a projeção copiada.
- Painel do jogador mantém vídeo, resumo da própria ficha, recursos/rolagens oficiais, notas e revelações; seleção das últimas cem sessões permite consultar o histórico encerrado. Leituras de sessão/revelação e imagens reveladas recusam participantes desvinculados ou com ficha excluída. Corrige classificação de erros PostgreSQL encapsulados pelo Drizzle (503 para schema ausente, 409 para conflitos), sem expor SQL/parâmetros.
- Migração autorizada aplicada somente no PostgreSQL local, schemas `public` e `meus_vampiros_test`, em transações, sem limpeza/seeds. Amplia CHECKs de tipos e salva revelações anteriores como notas; verificação confirmou zero revelações sem nota em ambos os schemas. Procedimento de produção documentado, sem execução externa. Setup da suíte PostgreSQL acompanha a nova migração; configuração focada usa schema já preparado e não aplica DDL.
- Validação: 95 testes focados em 12 arquivos e 135 testes de acesso em 17 arquivos aprovados; TypeScript e build aprovados; lint global sem erros/cinco avisos preexistentes; npm audit sem vulnerabilidades. Revisão pre-commit/segurança do escopo sem achados críticos/altos; scan de padrões de segredos sem achados. QA visual/responsividade, chamada LiveKit real e upload Blob real não executados; testes usam storage em memória e fixtures sintéticas locais. Suíte global não executada e alterações anteriores da árvore foram preservadas.

## [2026-10-29 20:31 BRT] — fix - Aplicar tabelas locais de NPCs e documentar migração de produção

**Tipo:** fix

**Arquivos principais:** `README.md`, `CHANGELOG.md`; aplicada a migração existente `migrations/20261023_npcs_sheet_narrative.sql` sem alterar seu conteúdo.

- Diagnóstico: tabelas de NPCs ausentes no PostgreSQL local, banco `postgres`, schema `public`. Migração aditiva autorizada pelo usuário e aplicada em transação única, com timeouts e rollback em erro; confirmadas as dez tabelas e a coluna de política narrativa. Sem limpeza, seeds ou acesso a produção.
- Documenta o comando `psql -X --set=ON_ERROR_STOP=1 --single-transaction --file=migrations/20261023_npcs_sheet_narrative.sql`, configuração explícita de destino, pré-requisitos, backup e rollback preservando dados. Confirma que `/api/migrate` não executa esse arquivo. Execução e repetição do comando `psql` aprovadas localmente.
- Validação: 25 testes aprovados e um teste legado de autorização falhou (esperava 403 para jogador autenticado, recebeu 400 para payload vazio sob o perfil único atual), em três arquivos de domínio/validação/integração. Integração usou apenas dados sintéticos no schema local `meus_vampiros_test`, sem setup/limpeza. Validação global permanece bloqueada por essa divergência, sem conclusão de SPEC ou recomendação de commit. Código de aplicação/autenticação não foi alterado. Salvamento pela interface e ambiente de produção não testados.

## [2026-10-28 20:18 BRT] — fix - Completar gestão e substituição segura de retratos

**Tipo:** fix

**Arquivos principais:** `components/sheet-media-panel.tsx`, `lib/sheet-media.ts`, `tests/sheet-media-api.test.ts`, `tests/sheet-media-ui.test.ts`, `tests/sheet-media-lifecycle.test.ts`, `vitest.media.config.ts`, `docs/imagens-fichas.md`, `README.md` e `UI-GUIDE.md`.

- Retratos compactos de personagens e NPCs permitem editar título/enquadramento e remover com confirmação, respeitando as permissões retornadas pelo servidor. Distingue carregamento de retrato ausente e esvazia corretamente o campo de arquivo após sucesso/cancelamento.
- Confirmação repetida preserva a reserva e evita upload duplicado. Falha ao atualizar a lista após salvar/remover não é apresentada como falha da operação já confirmada. Falhas de envio ou edição mantêm arquivo/rascunho para nova tentativa.
- Corrige risco de perda do retrato anterior: exclusão física de objetos substituídos ocorre somente após a transação confirmar. Rollback preserva o retrato e o staging para repetir a confirmação; substituições no contexto da mesa preservam a imagem anterior na galeria.
- Segurança: revalida quota de cem imagens dentro do lock na confirmação e impede desmarcar o uso de retrato de uma imagem global. Preserva ID/ownership, Blob privado, autenticação e leitura sem cache, limites de MIME/tamanho/pixels, reencodificação e revogação lógica. Sem schema, migração, seed ou limpeza persistente.
- Validação: 32 testes focados aprovados em três arquivos, com fixtures sintéticas no PostgreSQL local/schema meus_vampiros_test existente e storage em memória; APIs cobrem 401/403, origem, destino de token, IDs manipulados e privacidade. TypeScript aprovado; lint global sem erros/cinco avisos preexistentes; npm audit sem vulnerabilidades. Build aprovado; revisão pre-commit-review/segurança e scan de padrões de segredos sem achados bloqueantes. Nenhum upload no Blob real ou alteração de produção; QA visual manual pendente.

## [2026-10-28 19:56 BRT] — fix - Unificar perfil e corrigir criação de mesas

**Tipo:** fix

**Arquivos principais:** `lib/campaigns.ts`, `lib/auth0.ts`, `app/api/campaigns/route.ts`, `app/campaigns/new/page.tsx`, `app/campaigns/page.tsx`, `README.md`, `UI-GUIDE.md`, testes de criação/acesso/perfil/catálogos e `vitest.access.config.ts`.

- Implementa perfil único: toda sessão autenticada com ID válido acessa funcionalidades de jogador e Narrador, sem exigir claims/roles do Auth0 ou possuir mesa anterior. Remove role artificial do desenvolvimento. O nome Narrador continua identificando o proprietário da mesa no contexto dos recursos.
- Preserva vínculo das mesas por `master_user_id`, fichas por `user_id`, convites e permissões contextuais. Criação usa o ID da sessão; IDs de proprietário enviados pelo cliente não substituem o ator. Não altera schema, vínculos existentes ou dados persistentes.
- Corrige textos UTF-8 corrompidos de clãs, predações, crônica e calendário. Formulário aguarda autenticação e catálogos completos, com erros explícitos. Consulta sem cache e resposta privada variando por Cookie; autenticação do GET precede preparação do banco.
- Validação: build e TypeScript aprovados; lint global sem erros/cinco avisos preexistentes; npm audit sem vulnerabilidades. 58 testes focados aprovados em dez arquivos; revisão de segurança/pré-commit sem achados críticos/altos, diff --check aprovado e scan de padrões de segredos sem achados. Configuração de testes de acesso usa mocks sem credenciais ou setup de banco. QA manual, integração PostgreSQL e login/deploy em produção não executados.

## [2026-10-26 22:53 BRT] — feat - Iniciar POC segura de metadados da VTM Wiki

**Tipo:** feat

**Arquivos principais:** `scripts/vtm-wiki-poc.mjs`, `tests/vtm-wiki-poc.test.ts`, `vitest.wiki.config.ts`, `package.json`, `README.md` e `docs/vtm-wiki-sync.md`.

- Adiciona comandos wiki:poc/test:wiki para diagnóstico manual de siteinfo, alterações recentes, continuação e revisões, sem baixar textos de regras ou modificar catálogos/fichas. API padrão confirmada via Node; origem mantém https://vtm.paradoxwikis.com/VTM_Wiki.
- Teste pontual solicitado com Axios: domínio raiz retornou 301/HTML; endpoint VTM api.php retornou 200/JSON e revisão de Ventrue. Conteúdo não exibido nem incorporado a catálogos/fixtures; Axios usado somente em pasta temporária, sem dependência nova no aplicativo.
- Segurança: whitelist de host/caminho HTTPS, redirects e credenciais recusados, limite de 1 MiB inclusive em stream, timeout de 10s incluindo body e consultas sequenciais com 15s conforme robots.txt. Falhas não expõem corpo remoto, credenciais ou erro interno; sem retry de bloqueio.
- Licença por entrada/edição V5 continuam pendentes: mesmo com metadados acessíveis, resultado geral BLOCKED e publicationAllowed false. Sem rotas/admin, novos acessos, persistência, migração, seed ou limpeza de banco.
- Validação: 32 testes aprovados na configuração isolada; TypeScript aprovado; lint global sem erros/cinco avisos preexistentes e lint focado aprovado; build aprovado; npm audit sem vulnerabilidades; scan de padrões de segredos sem achados. POC real confirmou metadados; configuração de testes não carrega ambiente/setup PostgreSQL. Vitest saiu com código 0 e alerta de timeout ao encerrar dois servidores Vite; registrado como limite. Revisão de segurança sem achados bloqueantes na POC. Suíte global e banco não executados; QA visual não aplicável (sem UI nova).

## [2026-10-26 22:10 BRT] — style - Organizar seções do modo sessão

**Tipo:** style

**Arquivos principais:** components/game-session/session-workspace.tsx, tests/game-session-commands-ui.test.ts e UI-GUIDE.md.

- Organiza as áreas em details/summary: Início da noite primeiro para Narrador, Anotações da mesa logo antes de Videochamada; demais áreas também recolhíveis, com títulos serifados.
- Preserva condições de sessão ativa, visibilidade por papel, comandos, confirmação, revisão e idempotência. Não altera APIs, banco ou dados.
- Adiciona testes de ordem, menus de jogador e estado anterior ao início da sessão. Inclui estado vazio para sessão sem fichas. Validação final: 20 testes focados aprovados em quatro arquivos (game-session-commands-ui, campaign-management-ui, notes-ui e npc-narrative-navigation); build e TypeScript aprovados; lint sem erros/cinco avisos preexistentes; npm audit sem vulnerabilidades; diff --check aprovado; scan de padrões de segredos no diff sem achados. Revisão de segurança/pré-commit de todos os ajustes visuais da conversa sem achados bloqueantes. QA visual/responsividade pendente no backlog local.

## [2026-10-26 22:01 BRT] — style - Aplicar fonte serifada aos botões

**Tipo:** style

**Arquivos principais:** app/globals.css e UI-GUIDE.md.

- Textos de botões nativos e links com aparência de botão passam a usar o token --font-serif, incluindo o componente Button compartilhado. Preserva tamanhos, cores, estados e comportamento. Regra registrada no guia visual.
- Validação: revisão estática de CSS; sem alteração de lógica, autorização ou dados. QA visual não executado.

## [2026-10-26 21:53 BRT] — style - Padronizar título das configurações de calendários

**Tipo:** style

**Arquivos principais:** components/campaign-calendar/campaign-tools.tsx.

- Summary de Configurar calendários da mesa usa font-serif text-2xl, como o calendário de eventos adjacente. Sem alteração funcional.
- Validação: inspeção do diff; QA visual não executado.

## [2026-10-26 21:42 BRT] — style - Corrigir desvios do UI-GUIDE

**Tipo:** style

**Arquivos principais:** `app/campaigns/new/page.tsx`, `app/create-characters/skills.module.css`, `components/notes/notes-panel.tsx`, `components/npcs/npc-detail.tsx` e `app/characters/[id]/narrative/page.tsx`.

- Substitui cores literais por tokens e espaçamento de notas por flex/gap. Diferencia exclusão de notas com a classe existente, preservando confirmação e altura mínima de 40px.
- Padroniza o cabeçalho existente de NPC e adiciona hierarquia editorial ao perfil narrativo, sem duplicar h1; ações de NPC ficam após a divisória e empilhadas no celular.
- Segurança: alteração apenas visual; verificações de acesso, confirmação de exclusão, payloads e persistência preservados. Validação: 7 testes focados aprovados (notes-ui e npc-narrative-navigation); TypeScript aprovado; lint sem erros e com cinco avisos preexistentes; build aprovado; npm audit sem vulnerabilidades; diff --check aprovado; scan de padrões de segredos sem achados no diff. Revisão de segurança/pré-commit sem achados bloqueantes neste recorte. QA visual/responsividade pendente no backlog local.

## [2026-10-25 22:23 BRT] — feat - Aprovação única e acompanhamento de XP da mesa

**Tipo:** feat | fix

**Arquivos principais:** `lib/campaign-approval.ts`, `lib/character-commands.ts`, `lib/xp-transactions.ts`, `lib/campaign-xp-history.ts`, `app/api/campaigns/[id]/xp-history/route.ts`, `app/api/characters/[id]/status/route.ts`, `lib/character-specialties.ts`, `lib/characters.ts`, `lib/predator-types.ts`, `app/campaigns/[id]/page.tsx`, `components/campaign-xp-history.tsx`, `components/campaign-participant-controls.tsx`, `components/character-summary/character-specialties.tsx`, `UI-GUIDE.md` e testes pertinentes.

- Aprovação inicial passa a ser preservada por personagem/campanha nos comandos de edição/evolução e na reativação, sem transferi-la a campanha ainda não aprovada. Ajustes da política de predação preservam fichas aprovadas. Compras válidas de especialidades gastam XP e ficam ativas imediatamente; custos e pré-requisitos existentes de Disciplinas permanecem.
- Movimentações XP_GRANTED/XP_SPENT/XP_ADJUSTED/XP_REFUNDED recebem metadados de característica, níveis quando existentes, custo efetivo e campanha no ledger já existente, atomicamente com saldo e idempotência. Sem nova tabela, schema ou migração; saldo inválido causa rollback, e estornos preservam eventos originais.
- Painel expansível separa pendentes, aprovados e inativos; pendentes oferecem aprovação, correções e rejeição com confirmação. Histórico inclui contador de compras não visualizadas, filtros, paginação, leitura persistente e resumo individual com saldo confirmado e três últimas compras. NPCs e itens passam a seções expansíveis na ordem da SPEC.
- API do histórico exige Narrador atual, valida filtros/IDs/origem/lotes e mantém leituras idempotentes sob locks. DTO não retorna notas privadas, game_state, e-mail ou identificadores de autenticação. Compras não são expostas ao Narrador de outra campanha após troca de vínculo.
- Validação: 146 testes em 13 arquivos aprovados no recorte funcional/segurança, incluindo PostgreSQL local/schema isolado autorizado, concorrência, rollback, autorização, leitura, reativação e troca de campanha. Três suítes de XP/edição/especialidades migradas do provider em memória removido para PostgreSQL isolado. Lint sem erros/cinco avisos anteriores; auditoria sem vulnerabilidades; scan de padrões de segredos sem achados. TypeScript e build aprovados; revisão pré-commit focada sem achados bloqueantes, registrada na SPEC local.
- Versionada também a migração já existente `migrations/20261023_npcs_sheet_narrative.sql`, dependência do setup de testes PostgreSQL. Sem alteração no SQL ou nova aplicação em bancos nesta preparação do commit.
- Limites: detalhamento de XP inicia com os novos metadados; saldos legados são preservados sem inventar compras/campanhas antigas. Não foram criados novos mecanismos de compra de atributos, habilidades ou vantagens. QA visual/responsividade e regressão global não executados; suítes legadas fora do recorte ainda dependem do provider removido. Sem limpeza de banco.

## [2026-10-25 21:13 BRT] — fix - Explicar bloqueios do início da noite

**Tipo:** fix

**Arquivos principais:** `components/awake-panel.tsx`, `lib/vtm-v5/awakening-explanation.ts`, `tests/awakening-explanation.test.ts`.

- Início da noite informa junto ao botão quando falta data, seleção elegível ou fichas elegíveis, com associação acessível. Seleção obsoleta não habilita o botão; reenvio idempotente permanece disponível.
- Revisão confirmou os acessos existentes: NPCs e gestão na campanha; vídeo, XP, despertar, pesquisas e resumo completo no modo sessão. Sem alteração de persistência, autorização ou regras de despertar.
- Validação: 26 testes focados aprovados; TypeScript aprovado; lint sem erros/cinco avisos existentes; auditoria sem vulnerabilidades e scan dos arquivos alterados sem padrões de segredos. Build aprovado; revisão de segurança sem achados no ajuste, registrada na SPEC local. QA visual/responsividade e suíte global não executados nesta etapa.

## [2026-10-25 00:14 BRT] — feat - Aprovação e condições dos participantes na gestão

**Tipo:** feat | fix

**Arquivos principais:** `components/campaign-participant-controls.tsx`, `app/campaigns/[id]/page.tsx`, `app/api/characters/[id]/condition/route.ts`, `app/api/characters/[id]/status/route.ts`, `lib/character-conditions.ts`, `components/game-session/session-workspace.tsx`, `components/awake-panel.tsx`, `lib/vtm-v5/awakening-explanation.ts` e testes pertinentes.

- Gestão mostra estado da ficha e condição confirmados pelo servidor, aprova fichas pendentes pela validação existente e permite ao Narrador registrar/remover Empalado ou Torpor com motivo. Torpor exige causa explícita e captura Humanidade no servidor; não altera Fome, dano ou XP, não sobrepõe condições nem reverte morte definitiva.
- Condição reutiliza transação, revisão, idempotência e ledger existentes. Revalida Narrador/vínculo sob lock inclusive no replay; rejeita jogador, terceiros, NPCs, campos forjados, IDs inválidos e origem cruzada. Aprovação também usa proteção de origem/JSON limitado. Controles bloqueiam cliques simultâneos, preservam envio após falha incerta e desaparecem se a reconsulta falhar.
- Modo sessão oferece pesquisas ao Narrador e abre o resumo completo da ficha selecionada em nova guia, pela página que revalida acesso. Despertar explica falta de aprovação, tipo incompatível, morte definitiva, registro sem dado em Torpor e impedimento de agir quando Empalado, mantendo as regras existentes.
- Validação: 87 testes em 11 arquivos aprovados, incluindo autorização/isolamento, autoria do ledger, reenvio, concorrência, conflitos, privacidade e aprovação válida. TypeScript e build aprovados; lint sem erros/cinco avisos anteriores; auditoria sem vulnerabilidades; scan de padrões de segredos sem achados. Revisão `pre-commit-review` registrada localmente. Testes apenas no PostgreSQL local/schema isolado `meus_vampiros_test`, sem limpeza ou nova migração.
- Conclusão formal da SPEC permanece bloqueada pelas falhas globais anteriormente registradas (262 falhas/956 aprovados), sem alegar reexecução global nesta etapa. QA visual/responsividade e provedores externos reais pendentes; sem commit/push nesta retomada.

## [2026-10-24 17:19 BRT] — feat - Unificar NPCs da campanha

**Tipo:** feat

**Arquivos principais:** `app/campaigns/[id]/page.tsx`, `tests/campaign-layout-order.test.ts`.

- A página da campanha agora tem uma seção NPCs da mesa com o catálogo filtrado pela própria campanha, resumos existentes e criação contextual de fichas.
- A criação e consulta continuam nas rotas autorizadas do catálogo de NPCs; não foi criada nova API nem copiado estado entre mesas.
- Validação registrada na retomada de 25/10: os três testes de layout/catálogo passaram no recorte de 87 testes; TypeScript e build aprovados. Sem alteração de persistência.

## [2026-10-24 17:13 BRT] — refactor - Organizar entrada da campanha e ações da sessão

**Tipo:** refactor | fix

**Arquivos principais:** `app/campaigns/[id]/page.tsx`, `components/campaign-calendar/campaign-tools.tsx`, `components/master-panel.tsx`, `tests/campaign-layout-order.test.ts`, `tests/campaign-management-ui.test.ts`.

- Página da campanha deixa de exibir cards de Crônica/Despertar e configuração de Potência do Sangue. O painel de calendário não inclui mais videochamada; ela continua disponível no menu do modo sessão.
- Atribuição individual e geral de XP, incluindo valores e motivo, aparece somente no modo de uma sessão ativa. Links de pesquisa de habilidades e vantagens/defeitos ficam na página da campanha.
- Validação desta etapa: 9 testes focados aprovados, TypeScript, build e lint dos arquivos da aplicação aprovados. Vitest reportou timeout ao encerrar servidores de teste, mas os testes fecharam com saída 0; a suíte global mantém falhas legadas já documentadas.

## [2026-10-24 16:43 BRT] — feat - Persistir e encaminhar pertences sem duplicação

**Tipo:** feat | fix

**Arquivos principais:** `lib/possessions.ts`, `lib/character-commands.ts`, `app/api/possessions/route.ts`, `app/api/characters/[id]/campaign/route.ts`, `app/characters/character-form-client.tsx`, `components/master-panel.tsx`, `tests/possessions-routes.test.ts`, `tests/possession-form-ui.test.ts`, `codex/specs/resumo-implementacao.md`.

- Criação/proposta/concessão de pertences exige UUID de idempotência e reutiliza o comando transacional/ledger existente. Autoridade, campanha, origem e aprovação são derivados no servidor sob lock da ficha; chave repetida não duplica item/autoria. Como pertence tem tabela própria, criação não altera dados/status/revisão da ficha nem invalida edição aberta. Demais comandos preservam incremento de revisão.
- Formulários do jogador e Narrador conservam a chave após perda de resposta e bloqueiam cliques concorrentes. Rascunhos sem ficha são persistidos ao salvar; falha conserva os não confirmados para reenvio, sem bloquear retry por revisão artificial. Campos somente são limpos após confirmação do servidor.
- Vínculo encaminha itens sem campanha como propostas pendentes na mesma transação da ficha; limpa comentários privados e não copia itens históricos de outra mesa. Revisão de pertence revalida a autoridade no UPDATE SQL. POST/PUT usam proteção de origem/JSON/limites; leituras autorizadas usam cache privado/no-store.
- Corrigida codificação dos textos do painel do Narrador; trechos de pertences alterados usam tokens de cor existentes. Sem nova dependência, tabela, migração ou limpeza; apenas fixtures no PostgreSQL local isolado autorizado. Itens antigos somente em `data.pertences` não foram migrados automaticamente.
- Validação: 67 testes pertinentes em seis arquivos aprovados, incluindo concorrência, reenvio com resposta perdida, 401/403, BOLA, forja, SQL parametrizado, revogação, isolamento entre mesas e rollback de item/comando/ledger antes do commit. TypeScript, build, lint (zero erros/cinco avisos anteriores), audit completo (zero vulnerabilidades), diff-check e scan de padrões de segredo aprovados.
- Suíte global repetida: 262 falhas/956 aprovados (1.218 testes; 29 arquivos com falhas), incluindo 11 snapshots legados divergentes. SPEC permanece blocked para conclusão integral, sem exceção de segurança. QA visual/serviços externos reais e produção não executados. Commit do trabalho anterior solicitado pelo usuário: `ce1bba6`, sem push; esta continuação permanece disponível para revisão.

## [2026-10-24 16:22 BRT] — docs - Validar pendências do resumo de implementação

**Tipo:** docs

**Arquivos principais:** `codex/specs/resumo-implementacao.md`, `CHANGELOG.md`.

- Confrontado o resumo histórico com código, APIs, specs e evidências atuais. Separadas entregas já existentes (vínculo, exclusão lógica, sessões SQL, rerrolagem, Disciplinas por XP, catálogos ampliados e permissões de recursos) das pendências funcionais e dos gates ainda bloqueados. Registro de 13/10 preservado em seção histórica recolhível; sem promover tarefas automaticamente.
- Confirmadas lacunas de desvínculo, encaminhamento/idempotência de pertences, motor avançado/progressão restante e validação dos serviços externos. Identificadas referências documentais ausentes e checklists antigos a reconciliar. Sem alteração de código, schema, permissões ou produção nesta revisão.
- Validação executada: 148 testes aprovados/35 falhas em nove arquivos. As 35 falhas estão nas suítes legadas de dados (21), Disciplinas (12) e pertences (2), com fixtures em memória/provider SQL indisponível. Vínculo, exclusão, catálogos e NPC/narrativa passaram. Log em `tmp/resumo-implementacao-validacao.log`; nenhuma limpeza de dados. Evidências anteriores de tipos/lint/build/auditoria e suíte global foram identificadas como históricas da mesma sessão, sem alegar reexecução.

## [2026-10-24 16:12 BRT] — fix - Completar persistência e isolamento do modo sessão

**Tipo:** fix | docs | chore

**Arquivos principais:** `lib/game-sessions.ts`, `components/game-session/session-workspace.tsx`, `tests/game-sessions.test.ts`, `tests/game-session-workspace.test.ts`, `tests/game-session-storage.test.ts`, `tests/game-session-commands-ui.test.ts`, `eslint.config.js`, `README.md`.

- Modo sessão exige PostgreSQL em qualquer ambiente e responde 503 sem configuração/provider, eliminando o fallback silencioso para partidas voláteis. Testes de domínio/rotas usam fixtures no PostgreSQL local isolado, sem limpeza de dados.
- Workspace separa o cache por usuário/mesa e desmonta sala, fichas, notas e ferramentas quando a consulta autorizada falha. Mostra carregamento antes do snapshot e relê o estado após conflito. Permissões continuam verificadas no servidor em cada consulta/comando.
- Início/encerramento bloqueiam envios simultâneos e preservam a chave de idempotência após falha de rede ou resposta inválida. Encerramento passa a ler `result.session.id`, preservando o acesso autorizado aos NPCs da sessão encerrada.
- ESLint ignora backups gerados `.next-backup-*` e documentação local `.codex`. README documenta configuração, migração existente e rollback conservador para produção; nenhuma migração nova, seed ou alteração de produção executada. Integração autorizada somente no schema local `meus_vampiros_test`.
- Validações: 97 testes focados em 11 arquivos aprovados; revalidação final de três arquivos de UI/storage com 11 testes aprovada. TypeScript, build, lint global (zero erros/cinco avisos anteriores), auditoria completa (zero vulnerabilidades) e diff-check aprovados; scan de padrões de segredo sem ocorrências no escopo. Revisão `pre-commit-review` registrada localmente.
- Bloqueio: suíte global falha em 264 de 1.200 testes, distribuídos por 30 arquivos legados, com fixtures em memória/providers nulos entre as causas. A SPEC permanece `blocked` até o gate obrigatório passar. QA visual, Auth0/LiveKit/Vercel reais e implantação em produção não executados.

## [2026-10-24 01:18 BRT] — feat - Exclusão lógica de personagens pelo proprietário

**Tipo:** feat

**Arquivos principais:** `app/api/characters/route.ts`, `app/characters/page.tsx`, `components/delete-character-button.tsx`, `lib/characters.ts`, `lib/character-commands.ts`, `lib/notes.ts`, `lib/npc-store.ts`, `lib/sheet-access.ts`, `tests/character-deletion.test.ts`, `tests/delete-character-button.test.ts`, `tests/campaign-summary-access.test.ts`.

- Proprietário pode excluir logicamente sua ficha de jogador pela listagem, após digitar o nome exato e confirmar no diálogo. Cancelar recebe foco inicial; erros são apresentados sem remover a ficha da interface.
- API exige autenticação, propriedade dentro da transação, confirmação, UUIDs, revisão e chave de idempotência; rejeita origem cruzada. Narrador sem propriedade e terceiros não podem excluir. NPCs permanecem no gerenciamento próprio.
- Exclusão é bloqueada durante sessão ativa ou convocação da mesa. Lock exclusivo da campanha serializa com início de sessão/convocação. Reenvio com a mesma chave não duplica o registro de exclusão.
- Status interno `DELETED` e metadados protegidos preservam ficha, histórico, referências, notas, relações, pertences e arquivos. Vínculo operacional de campanha é encerrado, com campanha anterior registrada; excluir a última ficha revoga a participação derivada dela. Listas, comandos, vínculos de notas, candidatos a domitor e mídia privada deixam de disponibilizar a ficha. Notas independentes seguem suas permissões originais; não há restauração pela interface ou pelo endpoint de status.
- Sem alteração de schema, migração, seed ou exclusão física. Testes do resumo compartilhado foram adaptados do provider em memória ao PostgreSQL isolado vigente.
- Validação: 68 testes pertinentes em sete arquivos aprovados, incluindo 22 casos de exclusão/diálogo, conservação de referências, revogação de mídia e concorrência real de locks. Tipos, build, lint (zero erros/seis avisos anteriores) e auditoria de produção aprovados. QA visual manual e Auth0/Blob reais não executados; suíte global não repetida, com falhas legadas anteriormente registradas.

## [2026-10-24 01:04 BRT] — fix - Predação fora do clã e edição de habilidades

**Tipo:** fix

**Arquivos principais:** `lib/vtm-v5/predator-types/validation.ts`, `lib/predator-types.ts`, `lib/characters.ts`, `lib/character-commands.ts`, `app/api/predator-types/route.ts`, `app/api/characters/route.ts`, `app/api/characters/[id]/predator-type/route.ts`, `app/api/characters/[id]/status/route.ts`, `app/characters/character-form-client.tsx`, `components/character-form/skills-step.tsx`, `components/predator-types/player-predator-selector.tsx`, `app/campaigns/[id]/page.tsx` e testes de predação/edição.

- Disciplinas de predação são comparadas por identidade canônica, aceitando nomes em inglês e português. Confidant concede Presence ou Oblivion a Malkavian sem exigir que pertençam ao clã. Restrições específicas de predação permanecem validadas.
- Predações desabilitadas pela mesa continuam consultáveis com motivo; confirmação e erros da API explicam as restrições. Seleção salva restaura a Disciplina por identidade.
- Distribuição base e limites do formulário excluem pontos de habilidade concedidos pela predação; envio para revisão usa as concessões persistidas. Habilidades exibem origem e permitem zerar pontos manuais no rascunho inicial, preservando concessões.
- Segurança: após envio/finalização, redução de habilidades exige o mestre atual da própria mesa no servidor. Marcador protegido em `gameState` mantém a restrição após retorno a rascunho. Mestre pode abrir a edição pela página da mesa; terceiros e narradores de outras mesas não recebem acesso. Revisões, auditoria, limites e proteção das concessões são preservados, sem mudança de schema.
- Validações: 324 testes em 11 arquivos, mais 44 testes de regressão NPC/narrativa/predação em cinco arquivos, aprovados no PostgreSQL local isolado. Tipos, build, auditoria de produção e lint aprovados (zero erros/seis avisos anteriores; lint exclui backup gerado e documentação local). QA visual não executado. Suíte integral não repetida: execução anterior já tinha falhas legadas; revisão global continua pendente.

## [2026-10-24 00:52 BRT] — feat - Filtros de NPCs e ordenação narrativa

**Tipo:** feat | fix

**Arquivos principais:** `components/npcs/npc-catalogue.tsx`, `components/sheet-narrative-tabs.tsx`, `lib/npc-domain.ts`, `tests/npc-domain-v2.test.ts`, `tests/npc-narrative-navigation.test.ts`, `tests/npc-narrative-integration.test.ts`, `pnpm-workspace.yaml`, `pnpm-lock.yaml`.

- Catálogo permite filtrar por mesa e ordenar por atualização, nome ou ameaça; mostra NPCs em sessão ativa. O contexto de campanha permanece fixo nas listagens da mesa e consultas gerais omitem o UUID vazio.
- Abas narrativas permitem ordenar os registros por atualização crescente ou decrescente, preservando busca, arquivo e permissões existentes. A ordenação considera os até 200 registros retornados pelo serviço atual.
- Segurança: override específico de `@vercel/cli-config>zod` para 4.6.7 remove a versão vulnerável transitiva usada pelo Vercel Blob (GHSA-mrhx-c7xc-m3w5). Sem mudança de schema ou storage externo.
- Corrigidas duas expressões opcionais no validador de NPCs apontadas pelo lint, preservando os limites de pools/poderes, com regressão para formatos e tamanhos inválidos.
- Validação: 28 testes focados aprovados com PostgreSQL local isolado e storage em memória, mais dez testes do domínio aprovados após inclusão da nova regressão (29 casos únicos no recorte); TypeScript, build após atualização e auditoria de produção aprovados. Lint geral do código sem erros/seis avisos, excluindo backup gerado `.next-backup-*/**` e documentação local `.codex/**`; comando padrão percorreu o backup e foi interrompido. Suíte integral: 889 aprovações e 265 falhas em 100 arquivos, incluindo oito snapshots divergentes; conclusão integral das specs bloqueada. QA visual/responsivo e Blob real pendentes.

## [2026-10-23 19:28 BRT] — feat - Perfil narrativo acessível pela página da campanha

**Tipo:** feat  
**Arquivos principais:** `app/campaigns/[id]/page.tsx`, `components/game-session/session-workspace.tsx`

- Narrador pode acessar o perfil narrativo de cada personagem participante diretamente da página da campanha, através do link "Perfil narrativo desta mesa" dentro do `<details>` de cada ficha.
- Corrigido erro TS18047 em `session-workspace.tsx`: `data.session` tipado corretamente com `!` após guard e IIFE para `s.id`/`s.revision`.
- A spec `spec-evolucao-fichas-notas-relacionamentos-midias.md` (Fases 1–3) estava implementada no backend e na maioria dos componentes; esta entrega fecha o gap de navegação da Fase 1 (RF-010).

## [2026-10-23 00:44 BRT] — fix - Vínculo reutilizável pelo ID da mesa


**Tipo:** fix
**Arquivos principais:** `components/campaign-creation-gate.tsx`, `components/master-panel.tsx`, `app/api/campaign-invitations/route.ts`, `app/api/characters/route.ts`, `app/api/characters/[id]/campaign/route.ts`, `lib/campaign-invitations.ts` e testes de vínculo.

- O Narrador copia o UUID da mesa. Qualquer jogador autenticado pode usar o mesmo ID para criar uma ficha vinculada ou filiar uma ficha independente própria; o servidor registra quem aceitou.
- Compartilhar o ID é o aceite do Narrador e informar o ID é o aceite do jogador. Tokens secretos e aprovações individuais foram removidos; a ficha continua sujeita à revisão e às regras da mesa.
- Validacao: 30 testes focados (4 arquivos) no schema isolado, TypeScript, build de producao, ESLint focado, pnpm audit --prod e git diff --check aprovados. QA visual nao executado.

# CHANGELOG â€” Ledger Command

Registro cronolÃ³gico de todas as alteraÃ§Ãµes relevantes implementadas no projeto.

## [2026-10-23 00:24 BRT] â€” fix - BotÃ£o copia convite para vincular ficha

**Tipo:** fix
**Arquivos principais:** `components/master-panel.tsx`, `app/api/campaigns/[id]/invitation/route.ts`, `lib/campaign-invitations.ts`, `lib/campaign-invitation-link.ts`, testes de convite.

- Os botÃµes de mesa passam a copiar um link de convite completo, com ID e token, em vez de copiar somente o UUID. A criaÃ§Ã£o no painel tambÃ©m mantÃ©m o token retornado para copiar o convite original.
- Narradores podem emitir um novo token para mesas com polÃ­tica de convite; o token anterior deixa de funcionar. Mesas antigas sem essa polÃ­tica nÃ£o sÃ£o convertidas automaticamente.
- ValidaÃ§Ã£o: 11 testes focados de UI/API, integraÃ§Ã£o PostgreSQL no schema isolado `meus_vampiros_test`, TypeScript, ESLint e `git diff --check` aprovados.

## [2026-10-22 23:55 BRT] â€” fix - DiferenciaÃ§Ã£o entre convite e link da chamada

**Tipo:** fix
**Arquivos principais:** `components/campaign-creation-gate.tsx`, `components/livekit/livekit-room-link.tsx`, `lib/campaign-invitation-link.ts`, `tests/campaign-creation-gate.test.ts`.

- O link da chamada deixa de ser apresentado como convite genÃ©rico para participantes.
- Ao tentar usÃ¡-lo para vincular uma ficha independente, a interface explica que Ã© necessÃ¡rio o convite do Narrador com cÃ³digo de acesso.
- ValidaÃ§Ã£o: 9 testes focados, TypeScript, ESLint e `git diff --check` aprovados.

## [2026-10-22 23:50 BRT] â€” fix - Link de participantes abre a sessÃ£o da mesa

**Tipo:** fix
**Arquivos principais:** `components/livekit/livekit-room-link.tsx`, `components/game-session/session-workspace.tsx`, `tests/game-session-workspace.test.ts`.

- O link copiado para participantes agora direciona Ã  sessÃ£o da campanha; a seÃ§Ã£o de videochamada fica acessÃ­vel mesmo antes de iniciar o modo sessÃ£o.
- A entrada na sala continua autorizada pelas APIs existentes, que verificam convocaÃ§Ã£o e participaÃ§Ã£o na mesa.
- ValidaÃ§Ã£o: teste focado de sessÃ£o, TypeScript e ESLint aprovados.

## [2026-10-22 20:36 BRT] â€” style - BotÃµes da confirmaÃ§Ã£o em coluna

**Tipo:** style
**Arquivos principais:** `app/campaigns/new/page.tsx`.

- O identificador da mesa e o link de convite agora aparecem um abaixo do outro, com espaÃ§amento vertical.
- ValidaÃ§Ã£o: diff-check e lint focado pendentes.

## [2026-10-22 20:34 BRT] â€” fix - PredaÃ§Ãµes permitidas por padrÃ£o

**Tipo:** fix
**Arquivos principais:** `app/campaigns/new/page.tsx`, `app/api/campaigns/route.ts`, `tests/campaign-creation.test.ts`.

- O seletor de predaÃ§Ã£o da criaÃ§Ã£o de mesa inicia com todos os tipos do catÃ¡logo marcados; o Narrador desmarca os que nÃ£o aceita.
- A API aplica o mesmo padrÃ£o completo quando a lista nÃ£o Ã© enviada, evitando restriÃ§Ã£o implÃ­cita a tipos do livro bÃ¡sico.
- ValidaÃ§Ã£o: teste unitÃ¡rio do padrÃ£o, TypeScript e ESLint dos arquivos de aplicaÃ§Ã£o aprovados. O arquivo completo de criaÃ§Ã£o de campanha mantÃ©m 3 falhas de integraÃ§Ã£o com `db` nulo no setup local de testes; Vitest tambÃ©m exibe aviso de timeout ao encerrar servidores.

## [2026-10-22 20:20 BRT] â€” feat - PersistÃªncia de sessÃµes para Vercel

**Tipo:** feat, fix
**Arquivos principais:** `lib/game-sessions.ts`, `lib/db.ts`, `components/game-session/session-workspace.tsx`, `lib/character-commands.ts`, APIs do modo sessÃ£o e testes relacionados.

- SessÃµes, vÃ­nculos a noites e encerramentos idempotentes agora usam PostgreSQL, com Ã­ndice garantindo uma sessÃ£o ativa por mesa e autorizaÃ§Ã£o do Narrador revalidada dentro das transaÃ§Ãµes.
- O workspace atualiza snapshots, rolagens e recursos por polling autenticado; removidos SSE/eventos em memÃ³ria e o endpoint sem callers `pages/api/video-meeting.ts`. A integraÃ§Ã£o `app/api/livekit/room` permanece para Ã¡udio/vÃ­deo.
- MigraÃ§Ã£o aditiva aplicada e validada somente no schema local isolado `meus_vampiros_test`; nenhum schema pÃºblico ou banco da Vercel foi alterado.
- ValidaÃ§Ã£o: 10 testes focados aprovados, incluindo migraÃ§Ã£o, persistÃªncia/idempotÃªncia no PostgreSQL isolado; TypeScript, build de produÃ§Ã£o, lint direcionado do cÃ³digo e auditoria de dependÃªncias de produÃ§Ã£o aprovados. ESLint ignora os arquivos de teste pela configuraÃ§Ã£o do projeto.
- Vitest encerrou com cÃ³digo 0 apÃ³s aviso de timeout ao fechar servidores; suÃ­te completa nÃ£o foi repetida e o QA de uma sala LiveKit real permanece pendente.
- RegressÃ£o adicional dos testes antigos de recursos/XP/rolagens: 56 falhas em 3 arquivos porque o provider global `db` foi inicializado sem DATABASE_URL; mesma limitaÃ§Ã£o de testes com `db` nulo jÃ¡ documentada na task-008, fora do escopo desta migraÃ§Ã£o.
- RegressÃ£o adicional dos testes antigos de recursos/XP/rolagens: 56 falhas em 3 arquivos porque o provider global `db` foi inicializado sem DATABASE_URL; mesma limitaÃ§Ã£o de testes com `db` nulo jÃ¡ documentada na task-008, fora do escopo desta migraÃ§Ã£o.
- Vitest encerrou com cÃ³digo 0 apÃ³s aviso de timeout ao fechar servidores; suÃ­te completa nÃ£o foi repetida e o QA de uma sala LiveKit real permanece pendente.

## [2026-10-21 21:28 BRT] â€” feat - Tela central e sincronizaÃ§Ã£o do modo sessÃ£o

**Tipo:** feat, fix
**Arquivos principais:** `app/campaigns/[id]/session/page.tsx`, `components/game-session/session-workspace.tsx`, `lib/game-session-events.ts`, `lib/character-commands.ts`, APIs de sessÃ£o/rolagem/recursos/XP/Awake e testes do modo sessÃ£o.

- Criada tela central para Narrador e participantes com fichas autorizadas, rolagens, recursos, Awake, XP, anotaÃ§Ãµes P2 e sala LiveKit recolhÃ­vel.
- Rolagens, alteraÃ§Ãµes de recursos, XP e Awake aceitam contexto opcional de sessÃ£o e validam autorizaÃ§Ã£o no servidor; mutaÃ§Ãµes confirmadas emitem invalidaÃ§Ã£o apÃ³s o commit.
- Adicionado SSE com payload mÃ­nimo, sequÃªncia, reconexÃ£o via snapshot, limite por usuÃ¡rio, encerramento no abort e revalidaÃ§Ã£o da participaÃ§Ã£o a cada evento/heartbeat.
- ValidaÃ§Ã£o: 19 testes focados, TypeScript, ESLint dos arquivos alterados, build de produÃ§Ã£o e auditoria de dependÃªncias aprovados. NÃ£o foi testada uma sala LiveKit real.
- PendÃªncia: a suÃ­te completa falha em 270 testes de 1.135, em 32 arquivos, com 9 erros recorrentes de `db` nulo; o lint global inclui `.next-backup-*` e reporta erros de artefatos gerados. Lint direcionado passa. A SPEC segue bloqueada atÃ© a resoluÃ§Ã£o dos gates globais.

## [2026-10-21 20:44 BRT] â€” feat - Base do modo sessÃ£o e rolagens independentes do vÃ­deo

**Tipo:** feat, fix
**Arquivos principais:** `lib/game-sessions.ts`, `lib/dev-db.ts`, `app/api/campaigns/[id]/sessions/route.ts`, `app/api/sessions/[id]/route.ts`, `components/livekit/livekit-room-link.tsx`, `lib/call-roll-characters.ts`, `tests/game-sessions.test.ts`, testes da chamada.

- Criadas APIs locais de sessÃ£o com inÃ­cio/encerramento idempotentes, revisÃ£o, vÃ­nculo explÃ­cito a noites da mesma mesa e projeÃ§Ãµes autorizadas. O estado fica em memÃ³ria fora de produÃ§Ã£o; consultas PostgreSQL sÃ£o somente leitura; produÃ§Ã£o retorna indisponÃ­vel atÃ© existir persistÃªncia durÃ¡vel.
- Rolagens passam a aparecer apÃ³s a convocaÃ§Ã£o mesmo antes de conectar o vÃ­deo; apÃ³s conexÃ£o, vÃ­deo e painel ficam lado a lado. A API de fichas para rolagem exige Narrador ou convocaÃ§Ã£o ativa.
- ValidaÃ§Ã£o: 13 testes em trÃªs arquivos, TypeScript e ESLint focados aprovados. O Vitest concluiu com cÃ³digo 0, mas exibiu aviso de timeout ao encerrar servidores.
- Sem DDL ou migraÃ§Ã£o; testes criaram fixtures com UUIDs no schema isolado `meus_vampiros_test`, sem limpeza global.

## [2026-10-21 19:51 BRT] â€” fix - Modo de ficha independente e XP histÃ³rico

**Tipo:** fix
**Arquivos principais:** `app/characters/character-form-client.tsx`, `components/character-form/historical-xp-import.tsx`, `tests/character-form-identity.test.ts`, `tests/historical-xp-import.test.ts`

- O modo de preenchimento aparece antes das abas no formulÃ¡rio independente.
- A importaÃ§Ã£o de XP histÃ³rico atualiza total, gasto e saldo exibidos na ficha.
- ValidaÃ§Ã£o: teste de ordem do formulÃ¡rio e teste de importaÃ§Ã£o histÃ³rica.

## [2026-10-21 19:31 BRT] â€” fix - Seletor de habilidades para rolagem

**Tipo:** fix
**Arquivos principais:** `components/character-summary/character-rolls.tsx`, `tests/character-rolls-ui.test.ts`

- O seletor de habilidades da rolagem exibe somente habilidades com pelo menos um ponto atribuÃ­do.
- ValidaÃ§Ã£o: teste de interface da rolagem aprovado; ESLint do componente sem erros.

## [2026-10-21 15:57 BRT] â€” Nomenclatura canÃ´nica e fontes sem acesso a PDF

**Tipo:** feat, fix, docs
**Arquivos principais:** `.github/ISSUE_TEMPLATE/referencia-de-regra.yml`, `lib/vtm-v5/disciplines.ts`, `lib/vtm-v5/predator-types/`, `lib/vtm-v5/rule-profile.ts`, `app/api/rule-sources/[id]/route.ts`, `components/character-summary/`, `tests/`, `codex/specs/fontes-clicaveis-nomenclatura-en/`

- Disciplinas e tipos de predaÃ§Ã£o passam a usar nomes canÃ´nicos em inglÃªs; aliases portugueses continuam resolvendo escolhas antigas e buscas.
- PDFs nÃ£o sÃ£o mais transmitidos nesta etapa: a rota responde indisponÃ­vel e as fichas mantÃªm a referÃªncia bibliogrÃ¡fica sem link de arquivo.
- Registradas decisÃµes de concessÃ£o explÃ­cita, revisÃ£o de referÃªncias por issue, curadoria adiada e destino de teste PostgreSQL restrito a `meus_vampiros_test`.
- Criado formulÃ¡rio de issue para solicitaÃ§Ãµes de inclusÃ£o/correÃ§Ã£o com publicaÃ§Ã£o, ediÃ§Ã£o, idioma, localizaÃ§Ã£o e evidÃªncia editorial.
- Nenhum schema, seed ou dado persistente foi alterado.

## 2026-10-21 02:24 BRT - fix - PredaÃ§Ãµes sem mesa nÃ£o exigem habilitaÃ§Ã£o do Narrador
- Arquivos principais: `app/api/predator-types/route.ts`, `app/api/characters/[id]/predator-type/route.ts`, `lib/predator-types.ts`, testes das rotas e serviÃ§os de predaÃ§Ã£o.
- Fichas independentes podem consultar e aplicar tipos de predaÃ§Ã£o de qualquer fonte sem habilitaÃ§Ã£o de uma mesa. Fichas vinculadas continuam respeitando a configuraÃ§Ã£o do Narrador.
- ValidaÃ§Ã£o: 26 testes especÃ­ficos, TypeScript e ESLint focados aprovados; Vitest reporta timeout ao encerrar workers apÃ³s a conclusÃ£o dos testes.

## 2026-10-21 02:05 BRT - fix - JSX e testes alinhados Ã  persistÃªncia PostgreSQL
- Arquivos principais: `components/character-form/attributes-step.tsx`, `components/character-form/skills-step.tsx`, `vitest.config.ts`, `tests/postgres-global-setup.ts`, `tests/postgres-test-helpers.ts`, testes de calendÃ¡rio, convocaÃ§Ã£o, convites, fichas independentes, notas, predaÃ§Ã£o e rolagens de chamada; `lib/dev-db.ts`.
- Vitest carrega o ambiente local e direciona conexÃµes de loopback ao schema isolado `meus_vampiros_test`, criado e preparado antes das suÃ­tes; recusa URLs de banco remoto. Fixtures usam UUIDs prÃ³prios, nÃ£o executam limpeza global nem acessam registros de `public`. Testes que verificam o provedor em memÃ³ria continuam isolados explicitamente.
- Removidas chaves JSX excedentes nos passos de atributos e habilidades. Atualizadas as expectativas que liam funÃ§Ãµes assÃ­ncronas ou objetos `__devDb` depois da migraÃ§Ã£o. A tipagem da memÃ³ria de noites agora descreve os campos jÃ¡ usados pela fixture.
- ValidaÃ§Ã£o: TypeScript sem erros; 64 testes em oito arquivos passaram contra o schema PostgreSQL isolado; ESLint focado aprovado. Nenhuma limpeza global foi executada.

## 2026-10-20 22:45 BRT - chore - Biblioteca de PDFs versionada via Git LFS
- Arquivos principais: `.gitattributes`, `docs/books/*.pdf`, `docs/books/README.md`.
- Livros previamente staged passam a usar Git LFS, incluindo dois PDFs maiores que 100 MB, para permitir envio ao GitHub e manter os caminhos usados pelas fontes autenticadas. Checkout e deploy precisam baixar os objetos LFS; nenhum PDF foi alterado ou removido do diretÃ³rio local.
- Commit/push solicitados pelo usuÃ¡rio apÃ³s o aviso dos bloqueios globais. Mantidos os resultados anteriores: testes do recorte/lint/audit aprovados; tipos/build e testes legados pendentes. Nenhum banco, schema, seed, arquivo de ambiente ou planejamento local serÃ¡ publicado neste commit. Arquivos de cÃ³digo da persistÃªncia PostgreSQL jÃ¡ descritos nas entradas anteriores estÃ£o incluÃ­dos.

## 2026-10-20 22:14 BRT - feat - RevisÃ£o dos sete clÃ£s V5 e condiÃ§Ãµes de rolagem
- Arquivos principais: `lib/vtm-v5/clans.ts`, `clan-rules.ts`, `clan-mechanics.ts`, `rule-profile.ts`, `lib/character-clans.ts`, `lib/character-rolls.ts`, `lib/character-roll-history.ts`, rotas de clÃ£/rolagens/campanha, componentes de clÃ£/condiÃ§Ãµes/rolagens/histÃ³rico e `UI-GUIDE.md`.
- SubstituÃ­dos os placeholders de Banu Haqim, Hecata, Lasombra, MinistÃ©rio, Ravnos, Salubri e Tzimisce por nomes originais/traduÃ§Ãµes, descriÃ§Ãµes, mecÃ¢nicas e referÃªncias separadas. Conferidos PDFs locais de Camarilla, Cults of the Blood Gods, Chicago by Night, Anarch e Companion; pÃ¡ginas impressas/PDF e seÃ§Ãµes ficam visÃ­veis com links autenticados pela whitelist existente. Strings bane/compulsion preservam compatibilidade; criaÃ§Ã£o, ficha e campanha compartilham a mesma base, com fallback de identificaÃ§Ã£o para fichas legadas.
- Narrador da prÃ³pria mesa ativa/remove condiÃ§Ãµes em comando com revisÃ£o, idempotÃªncia e ledger existentes. Penalidades de compulsÃ£o, luz intensa e detecÃ§Ã£o eletrÃ´nica sÃ£o calculadas no servidor antes da distribuiÃ§Ã£o de Fome; comunicaÃ§Ã£o Lasombra exige contexto do Narrador e teste de Tecnologia com dificuldade 2 + severidade do perfil de sangue da campanha. ExceÃ§Ãµes aplicÃ¡veis Ã  compulsÃ£o exigem Narrador e nÃ£o dispensam Banu Haqim/Lasombra por mera tentativa. HistÃ³rico registra penalidades/fontes sem revelar dificuldade reservada nem alterar dados originais. Troca de clÃ£ limpa condiÃ§Ãµes antigas; condiÃ§Ãµes de outra mesa/clÃ£ sÃ£o ignoradas.
- Regras de alimentaÃ§Ã£o, terceiro olho, sol e repouso estÃ£o completas para consulta, incluindo exceÃ§Ã£o Banu Haqim ao beber Salubri, dados de severidade/10s do Ravnos e dano agravado Ã  Vontade Tzimisce. Esses eventos nÃ£o existem como fatos verificÃ¡veis no motor atual: consequÃªncias permanecem conduzidas pelo Narrador nos recursos da ficha. Nenhuma ativaÃ§Ã£o automÃ¡tica por falha bestial, dano automÃ¡tico por leitura, DDL, seed, migraÃ§Ã£o ou escrita de teste no PostgreSQL. Novos metadados opcionais usam game_state/rolls jÃ¡ existentes, compatÃ­veis com dados anteriores.
- SeguranÃ§a: condiÃ§Ã£o restrita ao Narrador vinculado, validaÃ§Ã£o de flags/contexto, cache privado e projeÃ§Ã£o sem orientaÃ§Ãµes internas; POST de rolagem reutiliza validaÃ§Ã£o de origem/JSON com limite de corpo. Testes cobrem 401/403, IDOR, parÃ¢metros forjados, sigilo, perfil CORE/Companion, condiÃ§Ãµes, exceÃ§Ãµes, histÃ³rico e reenvio seguro da UI.
- ValidaÃ§Ã£o conjunta desta entrega e do ajuste dev abaixo: 15 arquivos aprovados com 260 testes. VerificaÃ§Ã£o ampliada de 16 arquivos terminou com 272 testes aprovados e 11 falhas antigas em `blood-potency.test.ts` (expectativas de tabela anterior e integraÃ§Ã£o que ainda espera provider em memÃ³ria); mÃ³dulo de cÃ¡lculo de PotÃªncia nÃ£o foi alterado. Lint global com exclusÃ£o de artefatos/planejamento local aprovado com trÃªs warnings preexistentes; lint focado incluindo testes aprovado; audit com zero vulnerabilidades e busca de segredos sem achados no recorte. Tipos/build globais seguem bloqueados por testes legados; compilaÃ§Ã£o do build aprovada. QA manual visual e integraÃ§Ã£o de escrita PostgreSQL nÃ£o executados; SPEC local permanece blocked.

## 2026-10-20 22:14 BRT - fix - Perfil mestre em dev e restauraÃ§Ã£o dos seletores
- Arquivos principais: `lib/auth0.ts`, `components/character-summary/character-clan.tsx`, `components/predator-types/player-predator-selector.tsx`, `app/api/predator-types/route.ts`, `tests/dev-master-profile.test.ts`, `tests/selectors-saved-state.test.ts` e teste da rota de predaÃ§Ã£o.
- SessÃ£o sintÃ©tica `dev|local` agora inclui a claim mestre reconhecida pela aplicaÃ§Ã£o, mesmo sem possuir mesas. ProduÃ§Ã£o continua usando exclusivamente a sessÃ£o Auth0 real, sem identidade/claim injetada. O papel global nÃ£o substitui autorizaÃ§Ã£o sobre uma mesa ou ficha.
- Corrigida inicializaÃ§Ã£o anterior Ã  resposta assÃ­ncrona: clÃ£, disciplinas 2+1, preferÃªncia/categoria/Caitiff e predaÃ§Ã£o, especialidade, disciplina e escolhas adicionais passam a restaurar o estado salvo. RevalidaÃ§Ã£o nÃ£o sobrescreve ediÃ§Ã£o local nem ressuscita predaÃ§Ã£o explicitamente removida. API retorna somente campos pÃºblicos da seleÃ§Ã£o salva com cache privado/no-store.
- VerificaÃ§Ã£o local sem mutaÃ§Ãµes: consulta PostgreSQL em transaÃ§Ã£o somente leitura confirmou zero mesas e trÃªs fichas dev; nas trÃªs fichas, APIs responderam 200 com 16 clÃ£s/41 predaÃ§Ãµes. `/campaigns/new` e `/master/vantagens-defeitos` responderam 200 sem redirecionamento apÃ³s a correÃ§Ã£o. AutorizaÃ§Ã£o de produÃ§Ã£o, role ausente e sessÃ£o ausente cobertas por testes; nenhuma mesa/seed/ownership criado ou alterado. Resultados e bloqueios globais registrados na entrada acima.

## 2026-10-20 19:57 BRT - feat - SeleÃ§Ã£o de vantagens e defeitos na ficha
- Arquivos principais: `components/character-form/trait-selector-row.tsx`, `traits-editor.tsx`, `app/characters/character-form-client.tsx`, `app/api/merits-flaws/route.ts`, `lib/vtm-v5/trait-options.ts`, `tests/trait-selector-row.test.ts` e `tests/trait-options-route.test.ts`.
- Nome e descriÃ§Ã£o abrem modal no padrÃ£o dos poderes de Disciplinas, com todas as opÃ§Ãµes do tipo e pesquisa PT/EN sem distinÃ§Ã£o de acentos por nome, efeito, requisitos e fonte. SeleÃ§Ã£o preenche nome, pontos e descriÃ§Ã£o. Adicionar vantagem/defeito cria linha e abre diretamente a modal; registros personalizados sÃ£o permitidos na ficha, inclusive com catÃ¡logo indisponÃ­vel, sem publicaÃ§Ã£o global.
- ConcessÃµes preservam IDs, nome e pontos mÃ­nimos; itens somente para referÃªncia nÃ£o sÃ£o selecionÃ¡veis. Cancelar preserva valores confirmados e descarta pontuaÃ§Ã£o invÃ¡lida do rascunho para nÃ£o bloquear o formulÃ¡rio da ficha. API exige sessÃ£o, valida os filtros e projeta somente dados pÃºblicos do catÃ¡logo com cache privado/no-store; texto escapado pelo React, sem novos privilÃ©gios, schema, seed ou escrita direta no PostgreSQL.
- ValidaÃ§Ã£o: 37 testes aprovados em cinco arquivos; lint focado de produÃ§Ã£o/testes e auditoria de dependÃªncias aprovados, zero vulnerabilidades. Build compilou, mas build/TypeScript global falharam em testes legados da migraÃ§Ã£o PostgreSQL; nenhuma falha reportada nos arquivos deste recorte. Lint global interrompido apÃ³s execuÃ§Ã£o prolongada incluindo backups de build nÃ£o ignorados pela configuraÃ§Ã£o. RevisÃ£o local de seguranÃ§a e busca de segredos sem achados no recorte; `git diff --check` aprovado. Vitest encerrou com cÃ³digo 0 e aviso de servidores Vite demorando a fechar. QA manual e integraÃ§Ã£o de salvamento no PostgreSQL nÃ£o executados; SPEC local bloqueada pelos gates globais.

## 2026-10-19 22:30 BRT - feat - PontuaÃ§Ã£o de predaÃ§Ã£o definida pelo jogador
- Arquivos principais: `lib/vtm-v5/predator-types/mechanics.ts`, `supplements.ts`, `components/predator-types/player-predator-selector.tsx`, `tests/predator-defined-rating.test.ts` e testes existentes de suplementos/rotas.
- ExclusÃ£o de Presa: moradores locais de Assassino de Estrada deixa de bloquear a escolha por ausÃªncia de pontuaÃ§Ã£o na fonte. O jogador define de 1 a 5 pontos, dentro do limite atual dos traÃ§os da ficha; valor registrado em optionCodes e aplicado pelo fluxo existente de efeitos com origem. Nenhum custo foi atribuÃ­do automaticamente ao livro.
- ValidaÃ§Ã£o no servidor exige escolha Ãºnica, inteira e dentro dos limites, recusando opÃ§Ã£o desconhecida, duplicada ou ausente. HabilitaÃ§Ã£o da fonte pelo Narrador e demais bloqueios de regras incompletas preservados; sem novo campo de API, schema, seed ou acesso de escrita ao banco.
- ValidaÃ§Ã£o: 136 testes aprovados em cinco arquivos, cobrindo rota, UI, limites/parÃ¢metros forjados, alteraÃ§Ã£o/reaplicaÃ§Ã£o sem duplicaÃ§Ã£o e remoÃ§Ã£o que preserva defeitos pessoais. ESLint focado e `git diff --check` aprovados. IntegraÃ§Ã£o PostgreSQL e QA manual no navegador nÃ£o executados; gates globais da migraÃ§Ã£o permanecem pendentes.

## 2026-10-19 22:20 BRT - feat - Pesquisa de vantagens e defeitos
- Arquivos principais: `app/master/vantagens-defeitos/page.tsx`, `components/merits-flaws-research.tsx`, `lib/vtm-v5/merits-flaws-catalog.json`, `app/campaigns/page.tsx`, `UI-GUIDE.md` e dois arquivos de testes `merits-flaws-research*`.
- Importados integralmente os 209 registros do HTML fornecido: qualidades, defeitos, antecedentes e traÃ§os de domÃ­nio. Pesquisa PT/EN sem distinÃ§Ã£o de acentos, filtros por tipo/categoria/pontos/elegibilidade/livro, paginaÃ§Ã£o de 30 registros, limpeza de filtros, regras gerais, XP a partir de zero e fontes visÃ­veis. Registros nÃ£o selecionÃ¡veis e escolhas sem pontos permanecem identificados; nÃ£o hÃ¡ compra ou aplicaÃ§Ã£o automÃ¡tica de bÃ´nus.
- PÃ¡gina protegida por sessÃ£o e autorizaÃ§Ã£o de Narrador no servidor; atalho em nova guia na listagem de mesas. ConteÃºdo exibido como texto escapado, sem executar scripts do HTML. Nenhuma alteraÃ§Ã£o de schema, seed ou escrita no PostgreSQL.
- ValidaÃ§Ã£o: 11 testes aprovados, incluindo acesso nÃ£o autenticado/sem papel, filtros combinados, paginaÃ§Ã£o, escolhas especiais e texto malicioso escapado; paridade integral com o HTML confirmada. ESLint focado e auditoria completa de dependÃªncias aprovados (zero vulnerabilidades). Checagem global TypeScript segue bloqueada por testes legados da migraÃ§Ã£o PostgreSQL, sem erros nos arquivos desta entrega; lint global da revisÃ£o anterior percorreu backups `.next-backup-*` e falhou. Build e QA em navegador nÃ£o executados; SPEC local permanece com validaÃ§Ã£o global bloqueada.

## 2026-10-19 22:05 BRT - chore - AtualizaÃ§Ã£o do catÃ¡logo de disciplinas
- Arquivos principais: `lib/vtm-v5/research-catalog.json`, `tests/master-research-catalog.test.ts`, `tests/discipline-powers-route.test.ts`.
- Importadas 376 entradas do arquivo local `codex/catalogo-disciplinas-vtm-v5 (1).html`, com nomes e campos descritivos em inglÃªs, categorias e status em portuguÃªs e referÃªncias de livro/pÃ¡gina preservadas. Mantidos os 372 IDs anteriores; adicionadas as cerimÃ´nias Fortezza Sindonica, Knit the Veil e Death Rattle, alÃ©m de Squirm como captura enviada, excluÃ­do da seleÃ§Ã£o de poderes publicados.
- ValidaÃ§Ã£o: 26 testes focados aprovados; paridade dos oito campos descritivos de todas as entradas com o HTML e preservaÃ§Ã£o dos 372 IDs confirmadas; ESLint dos consumidores e `git diff --check` aprovados. O Vitest sinalizou atraso ao encerrar servidores Vite, mas terminou com cÃ³digo 0. Sem DDL, seed ou escrita direta no PostgreSQL; o catÃ¡logo usa a sincronizaÃ§Ã£o jÃ¡ existente na consulta do Narrador.

## 2026-10-19 00:51 BRT - fix - RemoÃ§Ã£o de variÃ¡veis nÃ£o utilizadas
- Arquivos principais: `app/api/campaign-events/route.ts`, `lib/character-commands.ts`.
- Removidos campos nÃ£o usados da desestruturaÃ§Ã£o do PATCH e o import `randomUUID` sem referÃªncia. Nenhum comportamento de atualizaÃ§Ã£o foi alterado.
- ValidaÃ§Ã£o: ESLint nos dois arquivos aprovado; `git diff --check` aprovado. Warnings de Fast Refresh permanecem fora deste recorte.

## 2026-10-19 00:10 BRT - fix - CorreÃ§Ãµes focadas dos achados do Sonar
- Arquivos principais: `app/globals.css`, `app/api/characters/[id]/campaign/route.ts`, `app/api/characters/[id]/disciplines/route.ts`, `components/campaign-calendar/blood-policy-settings.tsx`, componentes de resumo de personagem e calendÃ¡rio, `lib/blood-policy.ts` e `lib/vtm-v5/presets.ts`.
- Removidas declaraÃ§Ãµes CSS duplicadas, corrigidos anÃºncios acessÃ­veis de status, chave de lista e marcaÃ§Ã£o de botÃ£o; removido `await` sem Promise e simplificadas validaÃ§Ãµes/listas apontadas. Itens de seguranÃ§a e regra de domÃ­nio foram preservados.
- O arquivo Sonar foi gerado em 18/10 e alguns locais jÃ¡ estavam corrigidos no cÃ³digo (rÃ³tulo do calendÃ¡rio, `output`, optional chaining e valores de PATCH usados); esses alertas foram classificados como desatualizados. Complexidade em funÃ§Ãµes extensas, IP permitido do ambiente de desenvolvimento e `!important` de movimento reduzido permanecem para revisÃ£o especÃ­fica, sem refatoraÃ§Ã£o de lÃ³gica normativa nesta passada.
- ValidaÃ§Ã£o: ESLint focado aprovado; 157 testes focados aprovados. Uma seleÃ§Ã£o mais ampla teve 59 falhas em suÃ­tes legadas que esperam o provider em memÃ³ria e nÃ£o configuram `DATABASE_URL`; nÃ£o houve escrita no banco. `tsc` nÃ£o apontou erros nos arquivos tocados, mas a checagem global terminou com erros preexistentes em outros arquivos.

## 2026-10-18 23:46 BRT - refactor - ValidaÃ§Ã£o central das rolagens V5
- Arquivos principais: `lib/vtm-v5/dice-roll-service.ts`, `lib/character-rolls.ts`, `lib/character-roll-history.ts`, `lib/chronicle-nights.ts`, `tests/dice-roll-service.test.ts` e planejamento local em `codex/specs/game-upgrade/`.
- Centralizada a geraÃ§Ã£o de D10 e validaÃ§Ã£o da quantidade, comprimento e faces do provider; pools de ficha continuam separando dados normais e Hunger Dice. Rerrolagem e Awake tambÃ©m usam o helper, mantendo a validaÃ§Ã£o antes da persistÃªncia/cobranÃ§a.
- ValidaÃ§Ã£o: 8 testes novos aprovados; 23 testes puros do provider/avaliador e 12 casos normativos adicionais aprovados; ESLint nos arquivos alterados aprovado. A suÃ­te completa de rolagem/API falha em 57 casos por fixtures antigas incompatÃ­veis com a migraÃ§Ã£o PostgreSQL; TypeScript continua com erros preexistentes nos testes legados. Nenhum reset, DDL, seed ou escrita no PostgreSQL.
- A SPEC segue parcial: reset perigoso bloqueado, integraÃ§Ã£o PostgreSQL dos testes pendente, combate/dano/Blood Bond nÃ£o implementados, e arquivo-base normativa referenciado ausente.

## 2026-10-18 23:15 BRT - docs - ValidaÃ§Ã£o de specs concluÃ­das e inÃ­cio da spec de fontes
- Arquivos principais: `codex/specs/README.md`, `codex/specs/entregas-concluidas.md`, `codex/specs/fontes-clicaveis-nomenclatura-en/`; removida `codex/specs/refatoracao-formulario/` apÃ³s validaÃ§Ã£o.
- RevalidaÃ§Ã£o focada da refatoraÃ§Ã£o do formulÃ¡rio aprovada: 45 testes em trÃªs arquivos. Tentativa das suÃ­tes legadas de anotaÃ§Ãµes, convites, convocaÃ§Ã£o, criaÃ§Ã£o de mesa e NPCs revelou falhas decorrentes da expectativa do provider em memÃ³ria apÃ³s a migraÃ§Ã£o; essas specs foram preservadas e nÃ£o consideradas validadas/concluÃ­das.
- Iniciada spec de fontes clicÃ¡veis com inventÃ¡rio do catÃ¡logo estÃ¡tico, rota autenticada e referÃªncias no histÃ³rico; task-001 em andamento. Sem alteraÃ§Ãµes no PostgreSQL. RevisÃ£o do armazenamento S3, autorizaÃ§Ã£o por papel, licenÃ§as e execuÃ§Ã£o da rota de fontes permanecem pendentes.

## 2026-10-18 22:54 BRT - fix - ConexÃ£o PostgreSQL local
- Arquivos principais: `.env.local` (local, nÃ£o versionado), `lib/db.ts`.
- SubstituÃ­do o pool Neon via WebSocket pelo driver `pg` sobre TCP, compatÃ­vel com PostgreSQL local. Configurada a URL fornecida em `.env.local` sem registrÃ¡-la no changelog.
- ValidaÃ§Ã£o: serviÃ§o PostgreSQL ativo, porta 5432 acessÃ­vel e consulta somente leitura confirmou database `postgres`/role `postgres`; ESLint, TypeScript de `app`/`lib`/`components` e `git diff --check` aprovados. Nenhuma escrita/DDL/seed/limpeza no banco.

## 2026-10-18 22:37 BRT - docs - ExecuÃ§Ã£o da SPEC de dados, XP, NPCs e carniÃ§ais
- Arquivos principais: `codex/specs/vtm-v5-fichas-e-inicio-de-noite/requirements.md`, `tests/v5-spec-dice.test.ts`, `tests/npc-validation.test.ts`.
- Atualizada a exigÃªncia de persistÃªncia nos requisitos locais da frente. Validada a parte pura da SPEC: 12 casos normativos de dados e 3 casos de validaÃ§Ã£o de NPC passaram. A SPEC nÃ£o foi concluÃ­da.
- Bloqueio: `DATABASE_URL` existe em `.env.local`, mas conexÃ£o somente leitura falhou; testes completos de XP, NPCs e carniÃ§ais e validaÃ§Ã£o SQL nÃ£o foram executados. Nenhuma escrita, DDL, seed ou limpeza no banco.

## 2026-10-18 22:16 BRT - refactor - MigraÃ§Ã£o de persistÃªncia para PostgreSQL
- Arquivos principais: `AGENTS.md`, `lib/db.ts`, `lib/characters.ts`, `lib/character-commands.ts`, `lib/campaigns.ts`, `lib/possessions.ts`, `lib/availability.ts`, `lib/blood-policy.ts`, `lib/notes.ts`, `lib/campaign-invitations.ts`, `lib/campaign-calls.ts`, `lib/chronicle-nights.ts` e rotas associadas; planejamento local em `codex/specs/persistencia-postgresql/`.
- Runtime sem fallback em memÃ³ria: fichas, convites, clÃ£s habilitados, chamadas, noites, calendÃ¡rios, NPCs e anotaÃ§Ãµes usam PostgreSQL; sem `DATABASE_URL`, operaÃ§Ãµes de banco falham explicitamente. Regras e roteiro de SPEC atualizados para nÃ£o exigir reset local.
- ValidaÃ§Ã£o: `npx eslint` nos mÃ³dulos/rotas alterados e `git diff --check` passaram; `npx tsc --noEmit` nÃ£o reporta erros em app/lib/components, mas ainda falha por testes antigos que esperam APIs sÃ­ncronas e o provider global. `DATABASE_URL` estÃ¡ configurada em `.env.local`, mas conexÃ£o somente leitura falhou no sandbox; schema, seed e limpeza nÃ£o foram executados. SPEC segue em andamento atÃ© migrar os testes e validar PostgreSQL isolado.

## 2026-10-18 18:02 BRT - feat - Primeira fatia da SPEC de dados, XP, NPCs e carniÃ§ais
- SPEC de referÃªncia: `codex/spec-regras-dados-xp-npcs-carnicais-v5.md`. ImplementaÃ§Ã£o iniciada pela frente de dados, na ordem prevista; SPEC permanece parcial/blocked. Ledger/compras/projetos de XP, novos modelos/templates de NPCs, fluxos de carniÃ§al, configuraÃ§Ã£o ampliada do perfil e integraÃ§Ã£o completa de disputas ainda nÃ£o implementados.
- Arquivos principais: `lib/vtm-v5/dice-evaluator.ts`, `rule-profile.ts`, `lib/character-rolls.ts`, `character-roll-history.ts`, `call-roll-characters.ts`; API de rolagem existente e novas rotas de rerrolagem/adjudicaÃ§Ãµes, fontes e fichas autorizadas da chamada; `components/character-summary/character-rolls.tsx`, `roll-history.tsx`, `components/livekit/call-rolls.tsx`, `livekit-room-link.tsx`; quatro arquivos de testes `v5-*` e `UI-GUIDE.md`.
- Separadas contagem e resoluÃ§Ã£o com margem assinada, par crÃ­tico condicionado Ã  vitÃ³ria e flags independentes de falha total/bestial. Checks, Vontade e Humanidade nÃ£o recebem Fome; Taking Half e vitÃ³ria automÃ¡tica exigem Narrador e nÃ£o sorteiam dados. Comparador puro de disputa bÃ¡sica trata empate a favor do ator, sem substituir o resolvedor de combate.
- HistÃ³rico por ficha guarda originais, revisÃµes, IDs/tipos de dados, perfil inicial `v5_core_companion` v1 e referÃªncias. Rerrolagem substitui atÃ© trÃªs dados comuns distintos e marca 1 dano superficial de Vontade na mesma operaÃ§Ã£o transacional, com revisÃ£o, lock, idempotÃªncia e uma ativaÃ§Ã£o por teste. ComplicaÃ§Ãµes, resoluÃ§Ã£o de crÃ­tico com Fome como falha narrativa e oferta/aceitaÃ§Ã£o de vitÃ³ria a custo sÃ£o auditadas separadamente, sem alterar os dados ou aplicar Frenzy, Manchas ou perda de Humanidade automaticamente.
- SeguranÃ§a: DTO oculta dificuldade/resoluÃ§Ã£o reservadas e notas privadas, incluindo revisÃµes; segredos de outra mesa permanecem ocultos. Retry revalida autorizaÃ§Ã£o e reprojeta a resposta pelo papel atual, sem retornar snapshots internos. IDs de dado nÃ£o canÃ´nicos (como N:00), seleÃ§Ã£o de Fome, valores/IDs forjados e gastos sem capacidade sÃ£o rejeitados. Novas mutaÃ§Ãµes usam origem/JSON limitado pelos helpers existentes. Fontes usam whitelist autenticada e streaming privado de PDFs locais, sem caminhos no DTO. Chamadas reutilizam a UI de rolagem com seleÃ§Ã£o de fichas aprovada no servidor, sem novas permissÃµes de LiveKit.
- PreparaÃ§Ã£o Ãºnica anterior ao cÃ³digo: script existente em processo isolado NODE_ENV=test, DATABASE_URL ausente e .env simulado; modelo em memÃ³ria atual e seeds de 8 fichas/3 mesas inicializados, integridade aprovada 1/1. Sem alteraÃ§Ã£o estrutural de schema, migraÃ§Ã£o, PostgreSQL ou servidor ativo. Teste temporÃ¡rio removido apÃ³s a preparaÃ§Ã£o; gameState JSON existente foi reutilizado.
- ValidaÃ§Ã£o: 133/133 testes focados em 9 arquivos; regressÃ£o ampliada 973/973 em 80 arquivos antes das trÃªs Ãºltimas regressÃµes adicionais (todas aprovadas no foco). Tipos, lint do recorte e build aprovados; npm audit sem vulnerabilidades; padrÃµes de segredos e whitespace em 18 arquivos sem achados. RevisÃ£o pela skill local pre-commit-review, sem vulnerabilidades crÃ­ticas/altas conhecidas no recorte.
- Bloqueios globais reconfirmados: `blood-potency.test.ts` tem 9 expectativas divergentes e `notes-preparation.test.ts` falha ao carregar DATABASE_URL do .env e aborta antes do reset (14/24 testes aprovados nesses dois arquivos); lint da aplicaÃ§Ã£o tem 7 variÃ¡veis nÃ£o usadas em `app/api/campaign-events/route.ts:168` e 3 avisos existentes. Arquivos fora do recorte preservados. SPEC permanece blocked conforme AGENTS.md, sem recomendar commit ou dispensar validaÃ§Ãµes. QA visual/manual, serviÃ§o LiveKit real, SQL e escala do histÃ³rico nÃ£o foram validados; backlog local atualizado. Sem staging, commit ou push; PDFs jÃ¡ staged e alteraÃ§Ãµes anteriores preservados.

## 2026-10-18 17:28 BRT - fix - Humanidade, criaÃ§Ã£o independente e AparÃªncia Nosferatu
- Arquivos principais: `app/characters/character-form-client.tsx`, `app/campaigns/page.tsx`, APIs de status/validaÃ§Ã£o de fichas, componentes de atributos/habilidades/clÃ£/resumo/recursos, `lib/characters.ts`, `character-clans.ts`, `discipline-allocation.ts`, `predator-effects.ts`, regras V5 de clÃ£/validaÃ§Ã£o, testes correspondentes, snapshots e `UI-GUIDE.md`.
- Humanidade recebe botÃ£o redutor acessÃ­vel com limite zero e os mesmos comandos autorizados, salvamento automÃ¡tico, revisÃ£o e idempotÃªncia. Sem mesa, distribuiÃ§Ã£o de atributos/habilidades/Disciplinas Ã© livre dentro dos limites, escolhas de clÃ£ nÃ£o exigem pacote 2+1 nem apagam Disciplinas existentes e requisitos de criaÃ§Ã£o viram avisos. Pontos iniciais de clÃ£ tornam-se manuais ao editar a ficha independente; concessÃµes de predaÃ§Ã£o, compras XP, recursos e permissÃµes permanecem protegidos. O servidor deriva a dispensa do vÃ­nculo persistido; flags do cliente nÃ£o dispensam regras em mesas. VÃ­nculo posterior retorna a ficha para DRAFT e exige regras da mesa na prÃ³xima validaÃ§Ã£o/conclusÃ£o.
- â€œPesquisa de habilidadesâ€ substitui â€œFonte de pesquisaâ€ e abre nova guia com `noopener noreferrer`. Nosferatu nÃ£o rejeita Siren/AparÃªncia positiva: cadastro e origens sÃ£o preservados, resumo indica AparÃªncia âˆ’2 e identifica bÃ´nus positivos como ignorados. Rolagens genÃ©ricas existentes nÃ£o possuem contexto de AparÃªncia e nÃ£o receberam modificador global.
- PreparaÃ§Ã£o Ãºnica antes da implementaÃ§Ã£o: script existente em processo isolado NODE_ENV=test, DATABASE_URL ausente e carregamento de .env simulado. Modelo em memÃ³ria atual inicializado; seeds de 8 fichas/3 mesas e integridade aprovados (1/1). Sem mudanÃ§a estrutural de schema, PostgreSQL, migraÃ§Ã£o ou alteraÃ§Ã£o do servidor ativo. Teste temporÃ¡rio removido apÃ³s a preparaÃ§Ã£o.
- ValidaÃ§Ãµes: 191/191 testes focados em 14 arquivos; regressÃ£o ampliada 931/931 em 76 arquivos excluindo `blood-potency.test.ts` e `notes-preparation.test.ts`, que falharam na execuÃ§Ã£o geral (9 expectativas de PotÃªncia do Sangue e 1 preparaÃ§Ã£o antiga que carrega DATABASE_URL do .env e bloqueia antes do reset). Esses arquivos e implementaÃ§Ã£o de PotÃªncia do Sangue nÃ£o foram alterados. Snapshots de formulÃ¡rio atualizados para markup vigente; testes de orientaÃ§Ã£o distinguem fichas livres e vinculadas. Tipos e build aprovados; npm audit com zero vulnerabilidades. VerificaÃ§Ãµes incluem 401/403, isolamento/propriedade, limites, flags forjadas, integridade de concessÃµes e manutenÃ§Ã£o das regras vinculadas.
- ValidaÃ§Ã£o geral blocked: lint da aplicaÃ§Ã£o encontrou 7 variÃ¡veis nÃ£o utilizadas em `app/api/campaign-events/route.ts:168` (arquivo nÃ£o alterado), alÃ©m de 3 avisos existentes. RevisÃ£o pela skill local pre-commit-review e varredura de padrÃµes de segredos no recorte realizadas, sem vulnerabilidades crÃ­ticas/altas conhecidas relacionadas Ã  alteraÃ§Ã£o. QA visual/manual, teclado real e responsividade pendentes no backlog local. Sem staging, commit ou push; alteraÃ§Ãµes anteriores preservadas.
- Lint focado nos arquivos do recorte aprovado; varredura de padrÃµes de segredos em 23 arquivos de cÃ³digo sem achados. `npm run lint` tambÃ©m percorreu backups gerados `.next-backup-*`, resultando em 195239 problemas globais; backups e configuraÃ§Ã£o existentes nÃ£o foram alterados. `git diff --check` aprovado no recorte (a linha em branco final de `.env.local.example` pertence Ã  alteraÃ§Ã£o anterior preservada).
- VerificaÃ§Ã£o final adicional: 35/35 testes de clÃ£/formulÃ¡rio, incluindo regressÃ£o que reduz pontos iniciais de clÃ£ na ficha independente e preserva Repulsivo 2. Arquivos gerados `next-env.d.ts` e `tsconfig.tsbuildinfo` restaurados apÃ³s build/tipos.

## 2026-10-17 22:46 BRT - feat - Novos tipos de predaÃ§Ã£o e fontes do catÃ¡logo
- Arquivos: lib/vtm-v5/predator-types/{catalog,supplements,types,mechanics,normalize,projections,validation}.ts; lib/predator-types.ts, character-clans.ts e vtm-v5/validation.ts; APIs predator-types e characters/[id]/{predator-type,campaign}; componentes predator-types, app/campaigns/new/page.tsx, UI-GUIDE.md e testes de predaÃ§Ã£o/seletores.
- Documento docs/regras/novos-tipos-predacao-vtm-v5.md integrado ao catÃ¡logo compartilhado pelo provider de desenvolvimento e APIs: 40 tipos e uma variante de Bagger, sem duplicar os 18 comunitÃ¡rios existentes ou reimpressÃµes de Roadside Killer. Nomes editoriais em portuguÃªs, aliases originais, referÃªncias/pÃ¡ginas e pacotes pÃºblicos preservados; fontes comunitÃ¡rias identificadas como Bully (2021), distintas do livro oficial. NÃ£o foi criada tabela SQL redundante nem executada operaÃ§Ã£o persistente.
- Cadastro de Roadside Killer, Tithe Collector, Extortionist, Graverobber, oito tipos Sabbat alternativos e variante Bagger com OblÃ­vio. Escolhas de Extorsionista distribuem trÃªs pontos; Tributos exige Ancilla e trÃªs pontos exclusivos em DomÃ­nio ou Status. Variante herda custos/benefÃ­cios e restriÃ§Ã£o Ventrue, sem duplicaÃ§Ã£o ao trocar/reaplicar/remover. Corrigidos Remorso/Habitante do Memoriam de Confidente e Subestimado de Lobo como benefÃ­cios. Preservados defeitos de um ponto de Street Feeder/Watcher, modos de Graverobber e parada atÃ­pica com Fortitude de Lobo; nÃ£o foi criado motor de caÃ§a.
- Suplementos desativados por padrÃ£o, inclusive para ficha independente; consulta independente mostra todos os registros, motivos e fontes, enquanto mesas mostram os habilitados. HabilitaÃ§Ã£o Ã© escolha do Narrador nas regras existentes. Roadside permanece bloqueado pela pontuaÃ§Ã£o ausente; Sabbat permanece consultÃ¡vel e bloqueado por depender do conjunto alternativo ainda sem suporte, incluindo dois pontos de Disciplina e alimentaÃ§Ã£o/Trilhas. PrÃ©-publicaÃ§Ãµes sÃ£o identificadas e nÃ£o foram conferidas contra ediÃ§Ãµes finais. Nenhum ponto foi inventado ou aplicado a cada caÃ§a.
- PreparaÃ§Ã£o Ãºnica anterior Ã  implementaÃ§Ã£o: script existente em processo isolado NODE_ENV=test, DATABASE_URL vazia e carregamento de .env simulado; modelo em memÃ³ria atual inicializado, seeds de 8 fichas/3 mesas e integridade aprovados (1/1). Sem alteraÃ§Ã£o estrutural de schema, reset de PostgreSQL ou mudanÃ§a no servidor em execuÃ§Ã£o. Teste temporÃ¡rio de preparaÃ§Ã£o removido apÃ³s execuÃ§Ã£o; testes de regressÃ£o mantÃªm seus prÃ³prios fixtures isolados.
- ValidaÃ§Ãµes: 276/276 testes focados em 12 arquivos; tipos e build aprovados, lint sem erros/3 avisos existentes, npm audit sem vulnerabilidades e varredura local de padrÃµes de segredos sem achados. Cobertura inclui 401/403, isolamento, escolhas/IDs invÃ¡lidos, habilitaÃ§Ã£o, perfil Ancilla vindo do servidor, bloqueios resistentes a override, DTO sem notas privadas e aplicaÃ§Ã£o/reversÃ£o idempotente da variante. RevisÃ£o pela skill local pre-commit-review sem vulnerabilidades crÃ­ticas/altas conhecidas no recorte.
- ValidaÃ§Ã£o geral bloqueada: suÃ­te completa executada com 925/941 testes aprovados; 16 snapshots de HTML em tests/character-form-refactor.test.ts divergentes nas etapas atributos/habilidades/disciplinas/recursos, que tÃªm outras alteraÃ§Ãµes em andamento no workspace. Snapshots preservados; SPEC local permanece blocked na validaÃ§Ã£o geral. Vitest focado encerrou com cÃ³digo 0 e aviso de fechamento de dois servidores Vite. QA visual/manual e responsividade nÃ£o executados, registrados no backlog local. Sem staging, commit ou push.

## 2026-10-17 22:26 BRT - fix - Credenciais do Sonar export pelo .env
- Arquivos: sonar-export.ps1 e tests/sonar-export.test.ps1.
- Script lÃª o .env ao lado do prÃ³prio arquivo, usando dotenv jÃ¡ instalado para respeitar aspas, comentÃ¡rios e valores literais. SONAR_TOKEN e SONAR_PROJECT_KEY (ou o alias SONAR_PROJECTKEY existente no projeto) tÃªm prioridade sobre o terminal; variÃ¡veis ausentes no arquivo mantÃªm a alternativa pelo ambiente. Valores vazios sÃ£o rejeitados antes de chamar a rede. Credenciais ficam no escopo do script, sem alterar o ambiente do terminal ou imprimir segredos.
- PaginaÃ§Ã£o e proteÃ§Ã£o contra pÃ¡gina vazia preservadas. Self-check PowerShell com arquivo/rede/export simulados aprovado: prioridade do arquivo, dois nomes de projeto, valores com aspas/comentÃ¡rios, expressÃ£o tratada como texto, fallback, paginaÃ§Ã£o e ausÃªncia de credenciais sem requisiÃ§Ã£o. Sintaxe PowerShell e diff conferidos. RevisÃ£o de seguranÃ§a focada no carregamento sem execuÃ§Ã£o do .env e no transporte local via stdin/saÃ­da capturada, sem argumentos contendo segredos; nenhuma dependÃªncia nova.
- Nenhuma alteraÃ§Ã£o no .env ou exportaÃ§Ã£o real executada. Sem mudanÃ§as em aplicaÃ§Ã£o/banco, nova SPEC ou reset; tipos/build/lint de aplicaÃ§Ã£o nÃ£o repetidos para este ajuste exclusivo PowerShell. Sem staging, commit ou push.

## 2026-10-17 22:21 BRT - feat - SeleÃ§Ã£o de poderes de Disciplina em modal
- Arquivos: components/character-form/discipline-power-row.tsx e disciplines-step.tsx; lib/vtm-v5/discipline-powers.ts; app/api/discipline-powers/route.ts; testes discipline-power-row/discipline-powers-route/character-form-steps, snapshots e UI-GUIDE.md.
- Clicar em qualquer um dos dez campos de uma linha de poder abre a mesma modal. Disciplina vem do contexto da ficha e nÃ­vel Ã© limitado ao menor entre a linha e o nÃ­vel atual da Disciplina, permitindo filtrar opÃ§Ãµes inferiores. Selecionar preenche nome, efeito, custo, prÃ©-requisito, amÃ¡lgama, duraÃ§Ã£o, paradas, notas e fonte da linha; cancelar/Escape mantÃ©m os valores. Campos preservam names no formulÃ¡rio e usam botÃµes com nomes acessÃ­veis, foco nativo do dialog e texto resumido na tabela.
- CatÃ¡logo carregado sob demanda por API autenticada, com validaÃ§Ã£o de filtros/duplicados e cache privado no-store. Retorna somente poderes classificados como publicaÃ§Ã£o no acervo local, excluindo rituais/cerimÃ´nias/fÃ³rmulas e registros comunitÃ¡rios/prÃ©-publicaÃ§Ã£o; fonte e requisitos visÃ­veis. DTO nÃ£o retorna caminhos/nomes de arquivo ou dados de usuÃ¡rios/mesas; observaÃ§Ãµes retornadas sÃ£o o texto de sistema do catÃ¡logo de regras. NÃ£o concede XP/nÃ­veis nem dispensa prÃ©-requisitos ou autorizaÃ§Ã£o existentes. Sem nova dependÃªncia.
- PreparaÃ§Ã£o Ãºnica antes de implementar, pelo script existente em processo isolado NODE_ENV=test, DATABASE_URL vazia e sem carregar .env: modelo em memÃ³ria atual inicializado, seeds de 8 fichas/3 mesas e integridade aprovada 1/1. Sem alteraÃ§Ã£o estrutural de schema, migraÃ§Ã£o, PostgreSQL ou servidor em execuÃ§Ã£o.
- ValidaÃ§Ãµes: suÃ­te 840/840 em 72 arquivos, preparaÃ§Ã£o excluÃ­da da regressÃ£o para nÃ£o repetir reset; 5/5 testes da modal apÃ³s ajuste final de apresentaÃ§Ã£o. Tipos/build aprovados, lint sem erros/3 avisos preexistentes, auditoria 0 vulnerabilidades e varredura local de padrÃµes de segredos em 8 arquivos sem achados. Cobertura de 401, filtros invÃ¡lidos/manipulados, DTO pÃºblico, XSS como texto, dez campos, preenchimento, filtro e cancelamento; nÃ£o hÃ¡ recurso de usuÃ¡rio nesta API de referÃªncia que exija teste de IDOR. Quatro snapshots atualizados pela orientaÃ§Ã£o de uso da modal. RevisÃ£o pela skill local pre-commit-review, sem vulnerabilidade crÃ­tica/alta conhecida no recorte.
- QA visual/manual, teclado real e responsividade pendentes no backlog local; testes de markup/handlers nÃ£o substituem QA no navegador. Vitest focado apresentou aviso de encerramento Vite com cÃ³digo final 0. Sem staging, commit ou push; alteraÃ§Ãµes anteriores preservadas.

## 2026-10-17 22:05 BRT - fix - CriaÃ§Ã£o, vÃ­nculo e revisÃ£o de fichas na mesa
- Arquivos principais: `app/create-characters/page.tsx`, `app/characters/character-form-client.tsx`, `app/campaigns/[id]/page.tsx`, APIs `characters` e `characters/[id]/campaign`, `components/campaign-creation-gate.tsx`, seletores/resumo, `lib/character-summary.ts`, `character-commands.ts`, `characters.ts`, catÃ¡logos/regras V5 e testes correspondentes; `UI-GUIDE.md` sincronizado.
- CriaÃ§Ã£o geral oferece somente tipos jogÃ¡veis; NPC humano/vampiro usa exclusivamente a criaÃ§Ã£o jÃ¡ existente na mesa. Bloqueada conversÃ£o de tipo por ediÃ§Ã£o/API. VÃ­nculo aparece no inÃ­cio apenas do editor independente de jogador, reutilizando convite aceito; servidor valida propriedade, regras de clÃ£/predaÃ§Ã£o, revisÃ£o, origem e idempotÃªncia. Token nÃ£o entra no histÃ³rico; desvinculaÃ§Ã£o/troca de mesa continuam bloqueadas pelo servidor.
- AnotaÃ§Ãµes do Narrador abrem nova guia filtrada pela mesa. Resumo da gestÃ£o sem link de evoluÃ§Ã£o, com pilares/convicÃ§Ãµes antes dos atributos, leitura canÃ´nica das habilidades com pontos e vantagens/defeitos preenchidos. Confirmar clÃ£ salva e atualiza a ficha, regras do clÃ£ e opÃ§Ãµes de predaÃ§Ã£o, inclusive no primeiro rascunho.
- Nomenclatura de apresentaÃ§Ã£o revisada para Proteanismo e sangue-ralo, inclusive no catÃ¡logo de pesquisa; IDs preservados e aliases antigos reconhecidos sem backfill. Disciplina validamente escolhida por predaÃ§Ã£o usa XP de clÃ£ (novo nÃ­vel Ã—5), preservando Caitiff Ã—6 e autorizaÃ§Ã£o de aprendizado. Exemplo fora do clÃ£: nÃ­vel 2 custa 10 XP.
- ValidaÃ§Ã£o de NPC cobre modo, dificuldade/paradas, atributos/habilidades da ficha completa, poderes por ponto e origem de vampiro, sem impor distribuiÃ§Ã£o inicial de jogador. Testes de validaÃ§Ã£o/autorizaÃ§Ã£o usam dados persistidos no provider descartÃ¡vel. Despertar verificado pelos testes de rota/domÃ­nio existentes, sem alterar sua lÃ³gica.
- PreparaÃ§Ã£o Ãºnica: script existente em processo isolado `NODE_ENV=test`, sem `DATABASE_URL` e sem carregar `.env`; memÃ³ria reinicializada com modelo atual, seeds de 8 fichas/3 mesas e integridade aprovada. Nenhuma alteraÃ§Ã£o estrutural de schema necessÃ¡ria; nenhum PostgreSQL ou servidor em execuÃ§Ã£o modificado.
- ValidaÃ§Ãµes: suÃ­te completa 819/819 testes em 70 arquivos; rodada final focada 20/20, incluindo dois testes adicionais de conversÃ£o indevida. PreparaÃ§Ã£o validada separadamente 1/1 e excluÃ­da da regressÃ£o para nÃ£o repetir reset. Tipos e build aprovados; lint 0 erros/3 avisos preexistentes; auditoria 0 vulnerabilidades. TrÃªs snapshots atualizados por nomenclatura; testes antigos de custo/navegaÃ§Ã£o sincronizados. Varredura de padrÃµes de segredos em 41 arquivos sem achados. RevisÃ£o pela skill local `pre-commit-review`, sem vulnerabilidades crÃ­ticas/altas conhecidas no recorte. Vitest focado apresentou aviso ao encerrar servidores Vite, com cÃ³digo final 0.
- PendÃªncias: QA manual visual, teclado e responsividade registrado localmente; PostgreSQL externo nÃ£o validado, vÃ­nculo/convite/NPC novos continuam limitados ao provider de desenvolvimento. Sem staging, commit ou push; alteraÃ§Ãµes locais anteriores preservadas.

## 2026-10-17 17:26 BRT - feat - Persistir catÃ¡logo de habilidades e Disciplinas no PostgreSQL
- Arquivos principais: `lib/db.ts`, `app/master/catalogo/page.tsx`, SPEC local `persistencia-postgresql`.
- Driver atualizado para `pg`/Drizzle Node PostgreSQL, necessÃ¡rio para conectar via TCP ao PostgreSQL local. Schema aditivo inclui `discipline_catalog`, `clan_disciplines`, `skill_catalog` e `discipline_research_catalog`, usando IDs estÃ¡veis.
- PÃ¡gina de pesquisa do Narrador carrega dados do PostgreSQL. Seed transacional e repetÃ­vel gravou 12 Disciplinas, 43 relaÃ§Ãµes, 27 habilidades e 372 conteÃºdos no banco local `localhost:5432/postgres`; destino inspecionado antes da gravaÃ§Ã£o, com 14 tabelas e 0 linhas de aplicaÃ§Ã£o. Nenhuma tabela ou dado foi apagado.
- ValidaÃ§Ã£o de integraÃ§Ã£o com banco local: 1 teste aprovado; TypeScript aprovado. RemoÃ§Ã£o global do provider em memÃ³ria permanece incompleta: notas, convocaÃ§Ãµes, convites, clÃ£s e outras rotas ainda dependem dele e estÃ£o registradas como trabalho pendente na SPEC. NÃ£o afirmar migraÃ§Ã£o integral nem prontidÃ£o de produÃ§Ã£o.

## 2026-10-17 17:12 BRT - feat - CatÃ¡logo de pesquisa do Narrador
- Arquivos principais: `codex/catalogo-disciplinas-vtm-v5.html`, `lib/vtm-v5/research-catalog.json`, `lib/vtm-v5/research-catalog.ts`, `lib/dev-db.ts`, `app/master/catalogo/page.tsx`, `components/master-research-catalog.tsx`, `app/campaigns/page.tsx`, teste `master-research-catalog` e `UI-GUIDE.md`.
- Importados 372 registros do catÃ¡logo com IDs estÃ¡veis por Disciplina, tipo, nÃ­vel, fonte, pÃ¡gina e nome; os 27 registros de habilidades existentes tambÃ©m sÃ£o semeados no provider em memÃ³ria. As paradas de dados ligam os conteÃºdos Ã s habilidades canÃ´nicas encontradas.
- Criada pÃ¡gina pesquisÃ¡vel por nome, efeito, requisito e fonte, com filtros por Disciplina, tipo e situaÃ§Ã£o, paginaÃ§Ã£o e exibiÃ§Ã£o de referÃªncias. Link disponÃ­vel no painel de Narradores.
- A pÃ¡gina exige sessÃ£o e autorizaÃ§Ã£o de Narrador no servidor. Sem migraÃ§Ã£o, reset ou comandos contra PostgreSQL; uso do seed descartÃ¡vel em memÃ³ria. Texto e situaÃ§Ã£o de publicaÃ§Ã£o mantÃªm as classificaÃ§Ãµes do catÃ¡logo de origem e precisam ser confirmados pelo Narrador.
- ValidaÃ§Ã£o: 33 testes pertinentes aprovados; TypeScript/build aprovados; lint sem erros (3 avisos preexistentes); `npm audit --audit-level=high` encontrou 0 vulnerabilidades. Vitest relatou timeout ao encerrar 2 servidores Vite, mas retornou cÃ³digo 0 com os testes aprovados. QA visual manual pendente no backlog.

## 2026-10-17 17:00 BRT - style - PÃ¡gina dedicada de evoluÃ§Ã£o do personagem
- Arquivos: `app/characters/[id]/evolution/page.tsx`, cliente de resumo, gestÃ£o da mesa, testes `character-evolution-page`/`character-summary-notes`, `UI-GUIDE.md` e guia de Disciplinas por origem.
- Disciplinas e especialidades movidas para pÃ¡gina prÃ³pria. BotÃ£o EvoluÃ§Ã£o junto ao nome abre nova guia, como AnotaÃ§Ãµes, com aviso acessÃ­vel e noopener/noreferrer. Removidos painÃ©is equivalentes do resumo; gestÃ£o da mesa usa acesso Ã  mesma pÃ¡gina. Editor de criaÃ§Ã£o continua com seus controles de concessÃ£o.
- PÃ¡gina valida sessÃ£o, UUID, tipo jogÃ¡vel e propriedade/Narrador atual no servidor antes de renderizar; terceiros e identificadores invÃ¡lidos nÃ£o acessam o conteÃºdo. APIs, custos, autorizaÃ§Ã£o, idempotÃªncia e regras de aquisiÃ§Ã£o reutilizados.
- ValidaÃ§Ã£o: rodada de 47 testes funcionais/seguranÃ§a/interface e rodada de 34 testes de navegaÃ§Ã£o/resumo (com sobreposiÃ§Ã£o) aprovadas. TypeScript/build aprovados, lint sem erros/3 avisos anteriores, npm audit sem vulnerabilidades. RevisÃ£o focada pela skill pre-commit-review sem bloqueios conhecidos; diff/segredos conferidos.
- Retomada da SPEC existente, sem novo reset, schema ou seeds. QA manual visual/teclado/responsividade pendente no backlog; sem validaÃ§Ã£o PostgreSQL. Sem staging, commit ou push.

## 2026-10-17 16:45 BRT - feat - Acesso a Disciplinas por origem
- Arquivos principais: catÃ¡logos `lib/vtm-v5/disciplines.ts`, `discipline-access.ts` e `discipline-contents.ts`; `lib/discipline-allocation.ts`, `character-disciplines.ts`, clÃ£s/criaÃ§Ã£o/predaÃ§Ã£o/personagens/duplicaÃ§Ã£o; API `characters/[id]/disciplines`, criaÃ§Ã£o/ediÃ§Ã£o/status/validaÃ§Ã£o; editor, seletores, painel de evoluÃ§Ã£o e gestÃ£o da mesa; `lib/dev-db.ts`, testes e `docs/regras/disciplinas-por-origem.md`/`UI-GUIDE.md`.
- Matriz integral: 12 Disciplinas e 43 relaÃ§Ãµes, com IDs estÃ¡veis; inclusÃ£o dos clÃ£s ausentes, seleÃ§Ã£o inicial 2+1 validada no servidor, polÃ­ticas prÃ³prias Caitiff/sangue-fraco e Metamorfose como apresentaÃ§Ã£o de PROTEAN. Escolhas de clÃ£ persistem IDs; nomes/aliases nÃ£o duplicam uma mesma Disciplina.
- Origem por aquisiÃ§Ã£o em `gameState`, nÃ­veis atuais em `data.disciplinas`, grants especÃ­ficos por requisito/origem/nÃ­vel/clÃ£/mesa. Reaproveitado schema JSON existente; sem tabelas SQL redundantes ou migraÃ§Ã£o/backfill de memÃ³ria. CÃ³pia conserva origens pÃºblicas sem transportar autorizaÃ§Ã£o privada da mesa.
- EvoluÃ§Ã£o cobra prÃ³ximo nÃ­vel Ã—5/Ã—7/Ã—6 conforme catÃ¡logo local, exige aprovaÃ§Ã£o especÃ­fica de aprendizado pelo Narrador atual e grava nÃ­vel, XP, origem e histÃ³rico no comando atÃ´mico/idempotente existente. Autorizar/revogar nÃ£o cria pontos ou XP; revogar exceÃ§Ã£o inicial reabre revisÃ£o. Interface mostra custos/bloqueios e disponibiliza controles do Narrador na gestÃ£o.
- Editor filtra opÃ§Ãµes iniciais, explica origem da predaÃ§Ã£o, permite corrigir escolhas manuais e bloqueia conclusÃ£o incompatÃ­vel; poderes existentes preservados. Rituais/cerimÃ´nias cadastrados como metadados vinculados com requisitos prÃ³prios (catÃ¡logo inicial de dois conteÃºdos); compra/execuÃ§Ã£o desses conteÃºdos e catÃ¡logo completo nÃ£o implementados. Alquimia permanente continua bloqueada atÃ© definiÃ§Ã£o de suas regras.
- SeguranÃ§a: 401/403/IDOR, CSRF/JSON/corpo limitado, saldo/custo/permissÃµes obtidos no servidor, resposta privada sem cache e justificativas privadas filtradas. Fechadas reutilizaÃ§Ã£o de ID de linha para duplicar origem e duplicaÃ§Ã£o por aliases; grants de outra mesa/Narrador/revogados nÃ£o autorizam compras.
- PreparaÃ§Ã£o Ãºnica: processo isolado NODE_ENV=test, DATABASE_URL removida e load de .env desabilitado; reset sÃ³ da memÃ³ria, modelo atual, seeds 8 fichas/3 mesas e integridade aprovados (1/1). Primeira tentativa abortou antes do reset ao detectar conexÃ£o configurada; PostgreSQL e servidor corrente intocados. CatÃ¡logo/seeds atualizados e integridade das 43 relaÃ§Ãµes verificada nos testes.
- ValidaÃ§Ã£o final: 789/789 testes em 64 arquivos, TypeScript/build aprovados, lint 0 erros/3 avisos anteriores, npm audit 0 vulnerabilidades. PreparaÃ§Ã£o P2 excluÃ­da da regressÃ£o para nÃ£o repetir reset; preparaÃ§Ã£o desta SPEC validada separadamente. Quatro snapshots de Disciplinas atualizados pela mudanÃ§a intencional de controles/rÃ³tulos. Teste antigo de predaÃ§Ã£o sincronizado com conversÃ£o de especialidade para habilidade jÃ¡ presente localmente.
- RevisÃ£o pela skill pre-commit-review concluÃ­da no recorte; nenhum bloqueio crÃ­tico/alto conhecido ou segredo novo detectado. QA manual visual/teclado/responsividade e SQL externo nÃ£o executados, com backlog. Demais alteraÃ§Ãµes locais preservadas; sem staging, commit ou push.

## 2026-10-17 15:53 BRT - style - AnotaÃ§Ãµes da ficha em nova guia
- Arquivos: `app/characters/[id]/character-summary-client.tsx`, `app/characters/[id]/summary/page.tsx`, `tests/character-summary-notes.test.ts` e `UI-GUIDE.md`.
- Removido card AnotaÃ§Ãµes relacionadas do resumo compartilhado. BotÃ£o AnotaÃ§Ãµes junto ao nome abre /notes em nova guia, com filtro CHARACTER/NPC e identificador da ficha, rel noopener noreferrer e aviso acessÃ­vel. Removido modal da pÃ¡gina de resumo; destino e autorizaÃ§Ã£o existentes reutilizados.
- Validado o candidato em worktree isolado: 28/28 testes, tipos e build --webpack aprovados; lint 0 erros/3 avisos anteriores; audit 0 vulnerabilidades. Build com avisos de dependÃªncia Auth0 e configuraÃ§Ã£o Auth0 ausente no worktree sem .env. RevisÃ£o pre-commit sem bloqueios no candidato; erro de tipos local de outra tarefa excluÃ­do deste commit. QA manual pendente; sem novo reset/banco.

## 2026-10-17 15:23 BRT - style - Simplificar o resumo da ficha
- Arquivos: pÃ¡gina de resumo, character-summary-client, CharacterSummary, SummaryHeader, CharacterRolls, CampaignNotesDialog, UI-GUIDE e testes archive-visual/character-rolls-ui.
- Retirado campo de motivo da rolagem; comando registra automaticamente atributo e habilidade, preservando validaÃ§Ã£o e cÃ¡lculo no servidor. ClÃ£ apÃ³s cabeÃ§alho; botÃ£o compacto AnotaÃ§Ãµes junto ao nome; removido tÃ­tulo redundante VisÃ£o Geral.
- 147/147 testes pertinentes aprovados, tipos aprovados, lint sem erros/3 avisos anteriores, audit sem vulnerabilidades. RevisÃ£o pela skill pre-commit-review sem bloqueios no recorte. Build aprovado. QA manual e PostgreSQL pendentes; sem novo reset/schema/seeds.

## 2026-10-17 15:17 BRT â€” fix â€” Especialidades de OfÃ­cios conforme o livro bÃ¡sico
- Arquivos: `lib/vtm-v5/specialties.ts`, testes de domÃ­nio/habilidades/seletor/comandos e `docs/regras/especialidades-v5.md`.
- Corrigida exceÃ§Ã£o explÃ­cita de Craft/OfÃ­cios (Corebook p.159â€“160): permite mais especialidades que pontos, preservando habilidade positiva, duplicatas, concessÃµes, custos de XP, autorizaÃ§Ã£o e limites internos explÃ­citos. CritÃ©rio compartilhado pelo seletor e validador.
- 85 testes pertinentes aprovados, incluindo cobertura das 27 habilidades, estado salvo/em ediÃ§Ã£o e compra idempotente. Tipos e lint dos arquivos alterados aprovados; auditoria sem vulnerabilidades. ComparaÃ§Ã£o de fontes distingue suplemento comunitÃ¡rio do Players Guide oficial. Sem migraÃ§Ã£o/reset ou mudanÃ§a em APIs.
- PendÃªncias documentadas: conversÃ£o de predaÃ§Ã£o para habilidade zerada e regras opcionais de vantagens comunitÃ¡rias; nÃ£o foram habilitadas implicitamente. QA manual visual nÃ£o executado.


## 2026-10-17 15:17 BRT - fix - Permitir recursos narrativos ao proprietÃ¡rio
- Arquivos: `lib/character-resources.ts`, `app/api/characters/[id]/resources/route.ts`, `components/character-summary/session-resources.tsx`, testes de comandos/interface e `UI-GUIDE.md`.
- ProprietÃ¡rio e Narrador podem alterar Humanidade e Manchas; removidos avisos de exclusividade do Narrador. Humanidade conserva somente + na interface e Manchas conserva âˆ’/+. AutorizaÃ§Ã£o no servidor, limites, histÃ³rico, revisÃ£o/idempotÃªncia e sigilo da causa de torpor preservados.
- 56/56 testes pertinentes aprovados, TypeScript aprovado, lint sem erros (3 avisos anteriores), npm audit sem vulnerabilidades. RevisÃ£o focada pela skill local pre-commit-review sem bloqueios ou padrÃµes de segredos no diff. Build aprovado; QA manual e PostgreSQL nÃ£o executados. Retomada da SPEC sem repetir reset e sem alteraÃ§Ã£o de schema/seeds. AlteraÃ§Ãµes locais de outras tarefas preservadas.

## 2026-10-17 14:39 BRT - style - Centralizar marcadores de recursos
- Arquivos: `components/character-summary/session-resources.tsx`, `app/globals.css` e `UI-GUIDE.md`.
- Centralizados os nomes, valores e controles; Manchas integrado na mesma grade, com cinco colunas a partir de 1280px. Preservados limites, permissoes e salvamento automatico. Sem mudancas em APIs ou banco, sem novo reset.
- Testes pertinentes: 55/55 aprovados; tipos e build aprovados; lint sem erros (3 avisos anteriores); auditoria sem vulnerabilidades. QA visual em navegador pendente. Skill pre-commit-review nao localizada; revisao formal bloqueada, sem recomendacao de commit.

## 2026-10-16 01:34 BRT â€” chore â€” RevisÃ£o prÃ©-commit da interface e recursos
- Candidato: 39 arquivos de interface, resumos/notas/gestÃ£o de mesas, recursos com autosave, testes e guias; inclui a pÃ¡gina dedicada de criaÃ§Ã£o de NPC e `campaignId` no resumo autorizado.
- RevisÃ£o pela skill pre-commit-review sem bloqueios crÃ­ticos/altos conhecidos no candidato. Ajustada a posiÃ§Ã£o do legend de vÃ­nculos para primeiro filho do fieldset; comentÃ¡rios da pÃ¡gina de mesas corrigidos. Sem alteraÃ§Ã£o de APIs, autenticaÃ§Ã£o ou schema.
- ValidaÃ§Ã£o reexecutada: 716 testes/60 arquivos aprovados, TypeScript e build aprovados; lint sem erros/trÃªs avisos anteriores; npm audit sem vulnerabilidades. AlteraÃ§Ãµes locais de ambiente, relatÃ³rios, gerados, codex/.codex, exclusÃµes .kiro, script de preparaÃ§Ã£o e rÃ³tulo avulso do calendÃ¡rio ficam fora do candidato.
- QA manual visual/acessibilidade/responsividade e integraÃ§Ã£o PostgreSQL continuam pendentes; sem alegaÃ§Ã£o de produÃ§Ã£o. PreparaÃ§Ã£o em memÃ³ria nÃ£o repetida nesta revisÃ£o.


## 2026-10-16 01:24 BRT â€” feat â€” Contadores compactos com salvamento automÃ¡tico
- Arquivos: `components/character-summary/session-resources.tsx`, `app/globals.css`, `UI-GUIDE.md`, `tests/session-resources-ui.test.ts` e `tests/archive-visual.test.ts`.
- BotÃµes visÃ­veis somente âˆ’ / + com rÃ³tulos acessÃ­veis; Humanidade tem apenas +, exclusivo do Narrador. Vitalidade/Vontade mostram linhas separadas por dano superficial/agravado com contador e botÃµes ao lado: âˆ’ remove dano e + adiciona dano, respeitando o mÃ¡ximo compartilhado. Manchas mantÃªm controle exclusivo do Narrador.
- Cada clique vÃ¡lido salva automaticamente pelo comando existente com motivo contextual, revisÃ£o e idempotÃªncia; removida etapa manual de motivo/salvar e inputs numÃ©ricos de rascunho. Contadores/bolinhas mudam apÃ³s resposta confirmada. Falhas preservam o Ãºltimo valor confirmado; envios em voo sÃ£o bloqueados e retry reaproveita comando/chave.
- Fome 1â†’0 mantÃ©m confirmaÃ§Ã£o de aÃ§Ã£o tabu com Cancelar como padrÃ£o; confirmar salva imediatamente com motivo especÃ­fico no histÃ³rico, sem XP ou penalidades automÃ¡ticas. Grade 1/2/4 colunas para acomodar os controles em celular/tablet/desktop.
- Retomada da SPEC existente: sem repetir preparaÃ§Ã£o/reset e sem alteraÃ§Ã£o de APIs, autorizaÃ§Ã£o ou banco. RegressÃ£o 716 testes/60 arquivos aprovada; tipos/build aprovados; lint sem erros/trÃªs avisos anteriores; audit sem vulnerabilidades. RevisÃ£o pela skill pre-commit-review e verificaÃ§Ã£o de segredos/whitespace do recorte sem bloqueios.
- QA manual visual/teclado/leitor de tela e integraÃ§Ã£o PostgreSQL nÃ£o executados nesta rodada, com pendÃªncia no backlog local. Sem novas dependÃªncias, staging, commit ou push.


## 2026-10-16 01:11 BRT â€” feat â€” Controles dos recursos da sessÃ£o e confirmaÃ§Ã£o de Fome zero
- Arquivos principais: `components/character-summary/session-resources.tsx`, `app/globals.css`, `UI-GUIDE.md`, `tests/session-resources-ui.test.ts`, `tests/character-resources-command.test.ts` e `tests/archive-visual.test.ts`.
- BotÃµes âˆ’ Reduzir / + Aumentar abaixo dos recursos; Humanidade/manchas continuam exclusivas do Narrador. Vitalidade/Vontade usam tipo de dano superficial/agravado explicitamente selecionado, mantendo campos independentes e mÃ¡ximos calculados no servidor.
- Fome em cinco bolinhas horizontais entre 0â€“5, sem XP. Reduzir 1â†’0 abre confirmaÃ§Ã£o de aÃ§Ã£o tabu com Cancelar em foco inicial; cancelar mantÃ©m 1 e confirmar prepara 0. Motivo e salvamento explÃ­citos registram a alteraÃ§Ã£o pelo comando/histÃ³rico existente, sem penalidades automÃ¡ticas.
- Resumo, campos e botÃµes compartilham o rascunho e indicam alteraÃ§Ãµes nÃ£o salvas. Bloqueio sÃ­ncrono contra duplo envio; retry conserva comando/chave; resposta invÃ¡lida, falha ou conflito nÃ£o exibem sucesso. Cache atualizado com estado/revisÃ£o retornados pelo servidor; aÃ§Ã£o de recarregar disponÃ­vel em erros.
- PreparaÃ§Ã£o Ãºnica de inÃ­cio da SPEC em processo test-memory sem DATABASE_URL: reset descartÃ¡vel, modelo atual sem alteraÃ§Ã£o de schema, seeds 8 fichas/3 mesas e integridade aprovados. PostgreSQL e servidor corrente intocados.
- ValidaÃ§Ã£o: preparaÃ§Ã£o 1/1 separada; regressÃ£o 716 testes/60 arquivos aprovada, incluindo limites, permissÃµes, danos distintos, confirmaÃ§Ã£o/cancelamento, motivo, erros, conflitos e duplicidade. Testes reais do provider em memÃ³ria e rotas cobrem 401/403/IDOR, escalada narrativa, entradas invÃ¡lidas, histÃ³rico e omissÃ£o de dados privados. Tipos/build aprovados; lint sem erros/trÃªs avisos anteriores; npm audit sem vulnerabilidades.
- RevisÃ£o focada pela skill pre-commit-review: sem novos endpoints, mudanÃ§as na autorizaÃ§Ã£o ou segredos detectados no recorte; nenhuma vulnerabilidade crÃ­tica/alta conhecida relacionada. QA visual/teclado/leitor de tela em navegador permanece pendente no backlog local. IntegraÃ§Ã£o SQL externa nÃ£o validada nesta entrega; sem nova dependÃªncia, staging, commit ou push.


## 2026-10-16 00:42 BRT â€” style â€” AnotaÃ§Ãµes ao lado do nome no resumo
- Arquivos: pÃ¡gina de resumo, cliente/resumo/cabeÃ§alho da ficha e `components/notes/campaign-notes-dialog.tsx`. BotÃ£o compacto de anotaÃ§Ãµes junto ao nome, com quebra de linha em telas estreitas.
- CondiÃ§Ã£o de mesa vinculada/ficha de jogador e modal/permissÃµes preservados; painel do Narrador mantÃ©m apresentaÃ§Ã£o anterior.
- ValidaÃ§Ã£o: 40 testes pertinentes aprovados (notas, autorizaÃ§Ã£o, cabeÃ§alho e resumo), TypeScript e lint dos arquivos alterados sem erros. RevisÃ£o focada sem alteraÃ§Ã£o de APIs/autorizaÃ§Ã£o/segredos; QA visual em navegador e novo build nÃ£o executados nesta alteraÃ§Ã£o pontual.



## 2026-10-16 00:21 BRT â€” style â€” PÃ¡ginas alinhadas Ã s referÃªncias Arquivos da Noite
- Arquivos principais: `app/page.tsx`, `app/layout.tsx`, `app/globals.css`, pÃ¡ginas de personagens/criaÃ§Ã£o/ficha, mesas/criaÃ§Ã£o/gestÃ£o/NPC e anotaÃ§Ãµes; `components/archive-header.tsx`, resumos/recursos, notas, criaÃ§Ã£o de NPC, ferramentas da mesa e `components/master-panel.tsx`.
- PDF local com 16 pÃ¡ginas renderizado e inspecionado. CabeÃ§alho compartilhado com navegaÃ§Ã£o mobile nativa, largura e hierarquia editorial, cards com conceito/status em portuguÃªs, aÃ§Ãµes separadas, formulÃ¡rios verticais e notas em duas colunas. Removido controle de autenticaÃ§Ã£o duplicado no layout; Auth0 preservado. Recursos reais/autorizados no topo da ficha, com editor recolhido, motivo e revisÃ£o preservados.
- `UI-GUIDE.md` e `design-system.md` revisados: marca Arquivos da Noite, referÃªncia por tela, tokens complementares, classes reais, dimensÃµes responsivas e limites do protÃ³tipo. Nenhuma mecÃ¢nica de bÃ´nus ou informaÃ§Ã£o demonstrativa foi adicionada ao domÃ­nio.
- PreparaÃ§Ã£o inicial Ãºnica por `tests/notes-preparation.test.ts`: processo test-memory sem DATABASE_URL; reset, modelo atual sem alteraÃ§Ã£o de schema, seeds 8 fichas/3 mesas e relaÃ§Ãµes Ã­ntegros. Nenhum PostgreSQL ou servidor corrente reinicializado.
- ValidaÃ§Ã£o: preparaÃ§Ã£o aprovada separadamente; regressÃ£o de 693 testes/59 arquivos aprovada, incluindo trÃªs testes novos de navegaÃ§Ã£o, recursos autorizados e ordem da ficha. Snapshots visuais do formulÃ¡rio atualizados intencionalmente; testes de seletores/convite alinhados aos cards e textos vigentes. TypeScript e build aprovados; lint sem erros/trÃªs avisos anteriores; npm audit sem vulnerabilidades.
- RevisÃ£o pela skill local pre-commit-review: autorizaÃ§Ã£o/isolamento, APIs, recursos e dados privados preservados, sem novo endpoint ou segredo no recorte. QA manual visual/acessibilidade/responsividade em navegador permanece pendente no backlog local; fontes usam fallbacks disponÃ­veis e nÃ£o hÃ¡ alegaÃ§Ã£o de equivalÃªncia pixel a pixel. AlteraÃ§Ãµes locais anteriores preservadas; sem staging, commit ou push.

## 2026-10-15 23:32 BRT â€” docs â€” PrÃ©via navegÃ¡vel da criaÃ§Ã£o de personagem
- Adicionado `docs/ui/criacao-personagem.html`: seis etapas visuais de atributos, habilidades/especialidades, disciplinas, recursos, vantagens/pertences e histÃ³rico, com navegaÃ§Ã£o nativa e dados fictÃ­cios.
- Artefato independente, sem scripts, persistÃªncia, APIs ou mudanÃ§a nas regras/autorizaÃ§Ã£o da aplicaÃ§Ã£o. AÃ§Ãµes de salvar/validar ficam desabilitadas; nÃ£o representa validaÃ§Ã£o funcional da ficha.
- Ajuste visual da prÃ©via: contadores permanecem em uma Ãºnica linha, sem comprimir as bolinhas; rolagem horizontal local quando necessÃ¡rio em telas estreitas.
- RevisÃ£o prÃ©-commit: 691 testes aprovados, TypeScript sem erros, lint sem erros e trÃªs avisos preexistentes, auditoria sem vulnerabilidades conhecidas. VerificaÃ§Ã£o estÃ¡tica da prÃ©via e whitespace aprovadas; QA visual ainda pendente.

## 2026-10-15 00:33 BRT â€” chore â€” ValidaÃ§Ã£o prÃ©-commit de NPCs e refatoraÃ§Ã£o
- Candidato com 23 arquivos: NPCs da mesa, extraÃ§Ã£o visual do formulÃ¡rio, testes/snapshot, README e CHANGELOG. RevisÃ£o pre-commit-review focada sem bloqueios crÃ­ticos/altos conhecidos relacionados; documentaÃ§Ã£o local, env, relatÃ³rios, gerados, exclusÃµes .kiro e alteraÃ§Ãµes alheias fora do staging.
- ReexecuÃ§Ã£o aprovada: 691 testes/59 arquivos, TypeScript sem emissÃ£o, lint zero erros/trÃªs avisos anteriores, Next build com tipos e pnpm audit sem vulnerabilidades. Diff staged sem erros de whitespace e sem padrÃµes de credenciais identificados.
- QA visual/integraÃ§Ãµes externas continuam nÃ£o executados; documentaÃ§Ã£o local mantÃ©m evidÃªncias e limites de cada recorte.

## 2026-10-15 00:33 BRT â€” chore â€” ValidaÃ§Ã£o prÃ©-commit de NPCs e refatoraÃ§Ã£o
- Candidato com 23 arquivos: NPCs da mesa, extraÃ§Ã£o visual do formulÃ¡rio, testes/snapshot, README e CHANGELOG. RevisÃ£o pre-commit-review focada sem bloqueios crÃ­ticos/altos conhecidos relacionados; documentaÃ§Ã£o local, env, relatÃ³rios, gerados, exclusÃµes .kiro e alteraÃ§Ãµes alheias fora do staging.
- ReexecuÃ§Ã£o aprovada: 691 testes/59 arquivos, TypeScript sem emissÃ£o, lint zero erros/trÃªs avisos anteriores, Next build com tipos e pnpm audit sem vulnerabilidades. Diff staged sem erros de whitespace e sem padrÃµes de credenciais identificados.
- QA visual/integraÃ§Ãµes externas continuam nÃ£o executados; documentaÃ§Ã£o local mantÃ©m evidÃªncias e limites de cada recorte.

## 2026-10-15 00:19 BRT â€” docs â€” OrganizaÃ§Ã£o de SPECs, concluÃ­das, backlog e README
- Arquivos: `README.md`, `codex/README.md`, Ã­ndices de specs/backlog/concluÃ­das e tasks selecionadas de personagens, regras V5, clÃ£s e PotÃªncia do Sangue.
- README da aplicaÃ§Ã£o em portuguÃªs com execuÃ§Ã£o/validaÃ§Ã£o, ambiente em memÃ³ria e limites; removida afirmaÃ§Ã£o nÃ£o verificada de deploy automÃ¡tico. Central local e visÃ£o das 15 frentes separam entregas, recortes parciais e propostas.
- Tarefas comprovadas reconciliadas: criaÃ§Ã£o/ediÃ§Ã£o/cÃ³pia independentes, atributos secundÃ¡rios, preparaÃ§Ã£o PS-003 e configuraÃ§Ã£o inicial de clÃ£s/predaÃ§Ã£o. OperaÃ§Ãµes de vÃ­nculo posterior/desvÃ­nculo/exclusÃ£o e regras avanÃ§adas continuam pendentes; nenhum fechamento em lote de tarefas compostas.
- RelatÃ³rios antigos preservados com aviso histÃ³rico; SQL/QA fora do gate da memÃ³ria, override individual substituÃ­do e backfill em memÃ³ria descartado explicitados. Backlog mestre mantÃ©m prioridades P1â€“P4 e aponta execuÃ§Ã£o nas SPECs, sem duplicar tarefas.
- Checagem de links Markdown relativos em README e codex: zero destinos locais inexistentes; diff sem erros de whitespace. EvidÃªncia anterior de 691 testes/59 arquivos mantida como histÃ³rica, sem reexecutar testes/tipos/lint/build/audit nesta alteraÃ§Ã£o exclusivamente documental. Sem reset, mudanÃ§a de cÃ³digo, staging, commit ou push nesta rodada.

## 2026-10-15 00:07 BRT â€” refactor â€” Primeira fatia visual do formulÃ¡rio de personagem
- Arquivos: `app/characters/character-form-client.tsx`, `components/character-form/`, `tests/character-form-refactor.test.ts`, `tests/character-form-steps.test.ts` e snapshot de caracterizaÃ§Ã£o.
- Atributos, habilidades, disciplinas, recursos/convicÃ§Ãµes e histÃ³rico extraÃ­dos como componentes controlados. Controles/opÃ§Ãµes/tipos atuais compartilhados; estado, cÃ¡lculos, concessÃµes, carregamento, salvamento, names, campos ocultos e contratos permanecem existentes.
- 20 fingerprints do HTML SSR completo capturados antes da extraÃ§Ã£o e preservados sem atualizar a baseline; cinco testes adicionais de callbacks/campos/bloqueios/origens. RegressÃ£o: 691 testes/59 arquivos, tipos/build aprovados, lint sem erros/trÃªs avisos anteriores, audit sem vulnerabilidades.
- RevisÃ£o focada pre-commit-review/seguranÃ§a: nenhum novo acesso a API/segredo/autorizaÃ§Ã£o ou persistÃªncia; diff e arquivos novos sem padrÃµes de credenciais. Achados/estimativas, SPEC local e backlog QA atualizados. Sem commit/push.
- Limites: identidade, vantagens/pertences e estado/carregamento ainda nÃ£o refatorados. QA visual/integraÃ§Ãµes externas nÃ£o executados; estilos/textos legados preservados. Sem novas dependÃªncias, schema ou alegaÃ§Ã£o de ganho de performance.

## 2026-10-14 23:59 BRT â€” chore â€” PreparaÃ§Ã£o da refatoraÃ§Ã£o incremental do formulÃ¡rio
- Achados/estimativas registrados no backlog local e SPEC da primeira fatia: separar cinco etapas visuais, preservando estado/regras/contratos e editor atual.
- PreparaÃ§Ã£o Ãºnica por `tests/notes-preparation.test.ts`, test-memory sem DATABASE_URL: modelo existente sem mudanÃ§a de schema, seeds 8 fichas/3 mesas, relaÃ§Ãµes Ã­ntegras. Nenhum servidor corrente ou banco externo reinicializado.

## 2026-10-14 23:25 BRT â€” feat â€” NPCs vinculados Ã  mesa no gerenciamento
- Arquivos: `app/campaigns/[id]/page.tsx`, `components/campaign-npc-creator.tsx`, `app/api/campaigns/[id]/npcs/route.ts`, `lib/characters.ts`, `lib/dev-db.ts`, testes de NPC/interface/ordem da gestÃ£o.
- Narrador cria NPC humano/vampiro com nome e abre o editor existente. Rascunho sempre vinculado Ã  mesa da rota; ediÃ§Ã£o geral nÃ£o permite desvÃ­nculo.
- SeguranÃ§a: dono da mesa validado no servidor; origem/JSON/UUID/nome/tipo/campos estritos, sem aceitar campanha do payload ou papel global como permissÃ£o. ST_ONLY evita descoberta tambÃ©m nas anotaÃ§Ãµes dos jogadores. Demais criaÃ§Ãµes preservam visibilidade padrÃ£o anterior.
- Falhas de rede/HTTP/JSON preservam campos, liberam tentativa e exibem alerta; controles bloqueados durante criaÃ§Ã£o. Novo fluxo retorna 503 em produÃ§Ã£o/provider externo; SQL apenas mantÃ©m referÃªncia parametrizada Ã  coluna existente, sem validaÃ§Ã£o externa ou alteraÃ§Ã£o de schema.
- 666 testes/57 arquivos, tipos e build aprovados; lint sem erros/trÃªs avisos anteriores, audit sem vulnerabilidades. RevisÃ£o focada pre-commit-review/seguranÃ§a, diff e segredos sem bloqueios relacionados; SPEC local e backlog QA atualizados.
- QA visual/responsivo e integraÃ§Ãµes reais nÃ£o executados. Rascunho permanece salvo ao abandonar editor; sem novas dependÃªncias, commit ou push nesta entrega.

## 2026-10-14 23:18 BRT â€” chore â€” PreparaÃ§Ã£o da SPEC NPCs da mesa
- SPEC local de NPCs planejada com vÃ­nculo obrigatÃ³rio Ã  mesa atual e autorizaÃ§Ã£o por dono; reutilizaÃ§Ã£o do editor e modelo existentes.
- PreparaÃ§Ã£o Ãºnica via teste isolado `tests/notes-preparation.test.ts`: test-memory sem DATABASE_URL, modelo atual sem alteraÃ§Ã£o de schema, seeds 8 fichas/3 mesas e integridade aprovada. Sem reset de servidor corrente, autenticaÃ§Ã£o ou banco externo.

## 2026-10-14 23:05 BRT â€” fix â€” Continuidade da auditoria da aplicaÃ§Ã£o
- Arquivos: `lib/auth0.ts`, `lib/availability.ts`, `lib/dev-db.ts`, API/component de disponibilidade, `next.config.mjs`, `lib/character-summary.ts`, pÃ¡ginas de ficha/resumo e testes correspondentes.
- ProduÃ§Ã£o ignora DEV_AUTH_BYPASS e exige sessÃ£o Auth0; testes com SDK simulado, sem alegaÃ§Ã£o de login real.
- HorÃ¡rios persistidos por mesa em memÃ³ria; destaque por identidade, rascunho Ãºnico para exibir/enviar e ediÃ§Ã£o preservada em falhas HTTP/rede/JSON com alerta e liberaÃ§Ã£o dos controles. POST preserva sugestÃ£o e PATCH alterna/cria uma vez.
- SeguranÃ§a: API valida origem, participaÃ§Ã£o/dono por campanha, identificadores/datas/intervalos/JSON e nÃ£o expÃµe detalhes internos; leitura privada/no-store.
- Build volta a verificar TypeScript; teste isolado do verificador Next rejeita erro proposital e aceita cÃ³digo vÃ¡lido. ProjeÃ§Ã£o Ãºnica preserva autorizaÃ§Ã£o e corrige habilidades zeradas no resumo por chaves incorretas.
- 647 testes/55 arquivos aprovados, TypeScript/build aprovados, lint sem erros/trÃªs avisos anteriores e audit sem vulnerabilidades. RevisÃ£o focada de seguranÃ§a/pre-commit e segredos realizada; documentaÃ§Ã£o local sincronizada.
- Sem dependÃªncias novas, reset externo, commit ou push. QA visual, Auth0/SQL/LiveKit reais e pipeline externa nÃ£o verificados. ExecuÃ§Ãµes focadas emitiram aviso de encerramento tardio do Vite; suÃ­te completa encerrou com sucesso.

## 2026-10-14 21:50 BRT â€” feat â€” Convite e regras de criaÃ§Ã£o da mesa
- Arquivos: APIs/formulÃ¡rios de campanhas e personagens, `lib/campaign-invitations.ts`, `lib/campaign-exception-options.ts`, `lib/dev-db.ts`, `components/campaign-creation-gate.tsx`, serviÃ§os/catÃ¡logos de clÃ£/predaÃ§Ã£o, validaÃ§Ã£o/conclusÃ£o, disponibilidade e testes correspondentes.
- Narrador define exceÃ§Ãµes predefinidas opcionais somente na criaÃ§Ã£o da mesa e recebe link reutilizÃ¡vel. Convite usa token aleatÃ³rio/hash no servidor, fragmento no link e consulta POST autenticada/no-store com DTO mÃ­nimo.
- Nova ficha pergunta por mesa planejada: sem mesa segue independente; com convite mostra restriÃ§Ãµes/exceÃ§Ãµes e exige ciÃªncia. Aceite cria primeiro rascunho vinculado e concede acesso como jogador, sem aprovar ficha/pertences, elevar papel ou dispensar convocaÃ§Ã£o da sessÃ£o.
- RestriÃ§Ãµes/exceÃ§Ãµes canÃ´nicas aplicadas nos catÃ¡logos, escolhas, ediÃ§Ã£o e validaÃ§Ã£o final. Painel individual removido, endpoint antigo retorna 410 sem mutaÃ§Ã£o e polÃ­tica das novas mesas nÃ£o Ã© editÃ¡vel depois da criaÃ§Ã£o. CÃ³pia nÃ£o transfere acesso/ciÃªncia.
- SeguranÃ§a: identificaÃ§Ã£o do dono em memÃ³ria e permissÃ£o de sugestÃ£o especÃ­fica da mesa corrigidas para que Narrador de outra campanha ingresse sem privilÃ©gios de planejamento. Token nÃ£o Ã© persistido em ficha/ledger; testes cobrem 401/403, origem, falsificaÃ§Ã£o, ciÃªncia, privacidade, tipos, clÃ£s, duplicaÃ§Ã£o e isolamento.
- 628 testes/51 arquivos, TypeScript/build aprovados, lint sem erros/3 avisos anteriores e audit sem vulnerabilidades; revisÃ£o focada de seguranÃ§a/pre-commit, diff e segredos aprovada. DocumentaÃ§Ã£o local sincronizada, sem commit/push solicitado.
- ProteÃ§Ã£o de origem/JSON e confirmaÃ§Ã£o da identidade tambÃ©m na aceitaÃ§Ã£o; tentativa cross-site recusada sem criar vÃ­nculo. RevalidaÃ§Ã£o final em 21:56 BRT mantÃ©m 628 testes/51 arquivos e tipos/lint/build/audit aprovados.
- Limites: convites de novas mesas em memÃ³ria, reutilizÃ¡veis, sem expiraÃ§Ã£o/rotaÃ§Ã£o, exibidos uma vez ao Narrador. Copiar antes de sair e distribuir somente aos convidados. SQL/produÃ§Ã£o indisponÃ­vel; sem migraÃ§Ã£o de mesas antigas, QA visual/Auth0 multiusuÃ¡rio e integraÃ§Ãµes externas nÃ£o executados.

## 2026-10-14 21:27 BRT â€” chore â€” PreparaÃ§Ã£o da SPEC regras da mesa
- PreparaÃ§Ã£o isolada do provider em memÃ³ria via teste/script existente: ambiente nÃ£o produtivo sem DATABASE_URL, reset Ãºnico no processo, modelo vigente e seeds de 8 fichas/3 campanhas com relaÃ§Ãµes Ã­ntegras. Nenhum servidor corrente, autenticaÃ§Ã£o ou banco externo alterado.
- SPEC atualizada: convite vÃ¡lido + ciÃªncia concede vÃ­nculo inicial como jogador; ID da campanha isolado nÃ£o concede acesso. ExceÃ§Ãµes predefinidas somente na criaÃ§Ã£o, sem override individual posterior.

## 2026-10-14 20:18 BRT â€” fix â€” Mesa virtual somente apÃ³s convocaÃ§Ã£o
- Arquivos: `components/livekit/livekit-room-link.tsx` e `tests/campaign-call-ui.test.ts`.
- Card completo oculto para jogador sem convocaÃ§Ã£o ativa confirmada, inclusive carregamento/erro; consulta periÃ³dica permanece montada para exibir o card apÃ³s convocaÃ§Ã£o. Narrador mantÃ©m painel e diagnÃ³stico, sem liberaÃ§Ã£o da entrada em erro.
- 616 testes/49 arquivos aprovados, cobrindo ausÃªncia/ativaÃ§Ã£o, erro com dados em cache e visÃ£o do Narrador. RevisÃ£o focada preserva hooks, autorizaÃ§Ã£o/token no servidor e isolamento; nenhuma nova dependÃªncia/credencial. NÃ£o implementa provider externo de convocaÃ§Ã£o, que segue indisponÃ­vel. QA visual/SQL/LiveKit reais posteriores.
- TypeScript/build aprovados; lint sem erros/3 avisos anteriores, audit sem vulnerabilidades e diff focado sem erros de whitespace. Nenhum commit solicitado nesta alteraÃ§Ã£o.

## 2026-10-14 01:00 BRT â€” chore â€” ExportaÃ§Ã£o Sonar e revisÃ£o prÃ©-commit
- Arquivos: `package.json`, `sonar-export.ps1`, `tests/sonar-export.test.ps1`; candidato inclui correÃ§Ãµes das duas rodadas Sonar descritas abaixo.
- Comando `pnpm sonar:export` pagina issues abertas do SonarCloud usando token/projeto do ambiente, sem credenciais embutidas. PÃ¡gina vazia antes do total interrompe execuÃ§Ã£o sem substituir export, evitando loop infinito.
- Self-check PowerShell valida paginaÃ§Ã£o, token ausente e pÃ¡gina vazia sem rede/escrita; package JSON validado. CorreÃ§Ãµes de aplicaÃ§Ã£o previamente validadas com 614 testes/49 arquivos, tsc/build aprovados, lint sem erros/3 avisos prÃ©vios e audit sem vulnerabilidades. RevisÃ£o conforme pre-commit-review preserva permissÃµes, validaÃ§Ã£o e ledger; nenhum segredo novo identificado.
- Fora do commit: env, specs/backlogs locais, export JSON, exclusÃµes `.kiro`, arquivos gerados e alteraÃ§Ãµes nÃ£o relacionadas de label/seed. NÃ£o executado scan/export real ou QA manual; achados restantes continuam pendentes.

## 2026-10-14 00:48 BRT â€” refactor â€” Segunda rodada Sonar
- Arquivos: rota de override de predaÃ§Ã£o, pÃ¡ginas de ficha/resumo, normalizaÃ§Ã£o de avisos de predaÃ§Ã£o e calendÃ¡rio de disponibilidade; testes de rotas de Narrador e normalizaÃ§Ã£o textual.
- Separadas validaÃ§Ã£o do pedido e criaÃ§Ã£o/revogaÃ§Ã£o de overrides para reduzir complexidade; mesma autorizaÃ§Ã£o, revisÃ£o, cÃ³digos de erro e registro em ledger. Cobertas entradas malformadas, regras nÃ£o permitidas e revogaÃ§Ã£o inexistente.
- Helper textual da rodada anterior reutilizado nos resumos e avisos de dados legados para impedir stringificaÃ§Ã£o de objetos. Reducer do calendÃ¡rio com escopos claros e dependÃªncia estÃ¡vel no useMemo.
- 614 testes/49 arquivos aprovados. Export ainda contÃ©m 227 achados e trechos anteriores Ã s correÃ§Ãµes; nenhum novo scan executado, sem alegaÃ§Ã£o de relatÃ³rio zerado. RevisÃ£o focada preserva autenticaÃ§Ã£o/isolamento, regras e dados, sem novas dependÃªncias/segredos. PendÃªncias na triagem local; QA manual/SQL/LiveKit posteriores.
- TypeScript/build aprovados, lint sem erros/3 avisos anteriores (aviso do calendÃ¡rio corrigido), audit sem vulnerabilidades; diff focado sem erros de whitespace. Nenhum commit nesta rodada.

## 2026-10-14 00:34 BRT â€” fix â€” Triagem dos achados Sonar
- Arquivos: `lib/vtm-v5/text.ts`, normalizaÃ§Ã£o de ficha, serviÃ§os/APIs de predaÃ§Ã£o, `lib/characters.ts`, especialidades, estado de sessÃ£o, clÃ£s e painÃ©is de calendÃ¡rios/override; testes em `tests/sonar-input-normalization.test.ts`.
- Evitada conversÃ£o implÃ­cita de objetos em texto para nomes, convicÃ§Ãµes, clÃ£, predaÃ§Ã£o e listas; strings/nÃºmeros finitos preservados. OrdenaÃ§Ã£o numÃ©rica explÃ­cita, escopos/indentaÃ§Ã£o claros sem alterar condiÃ§Ãµes, rejeiÃ§Ãµes Promise com Error e type submit no botÃ£o de override.
- 227 achados avaliados por categoria; triagem e pendÃªncias registradas localmente em `codex/backlog/sonar-triagem.md`. Sem substituiÃ§Ãµes indiscriminadas de roles acessÃ­veis nem paralelizaÃ§Ã£o de transaÃ§Ãµes; contrato assÃ­ncrono do token mantido. Complexidade, chaves e demais ajustes cosmÃ©ticos permanecem em backlog, sem declarar resoluÃ§Ã£o completa.
- 607 testes/49 arquivos aprovados, incluindo entradas malformadas e objetos com toString malicioso. RevisÃ£o de seguranÃ§a focada preserva autenticaÃ§Ã£o/autorizaÃ§Ã£o, transaÃ§Ãµes e validaÃ§Ãµes; sem novos segredos/dependÃªncias. Export original preservado; nenhum novo scan Sonar ou QA manual/SQL/LiveKit realizado.
- TypeScript/build aprovados, lint sem erros (4 avisos anteriores), audit sem vulnerabilidades; diff focado sem erros de whitespace. Nenhum commit solicitado nesta rodada.

## 2026-10-14 00:17 BRT â€” feat â€” ConfiguraÃ§Ã£o inicial de clÃ£s e predaÃ§Ãµes
- Arquivos: API e formulÃ¡rio de criaÃ§Ã£o de campanhas, `lib/campaigns.ts`, `lib/campaign-clans.ts`, `lib/character-clans.ts` e testes de criaÃ§Ã£o.
- Narrador escolhe clÃ£s/predaÃ§Ãµes ao criar mesa em memÃ³ria; servidor valida catÃ¡logo, duplicatas e autorizaÃ§Ã£o. SeleÃ§Ã£o de clÃ£ respeita configuraÃ§Ã£o persistida, sem expor orientaÃ§Ãµes privadas ao jogador. SQL externo retorna indisponibilidade para configuraÃ§Ã£o nÃ£o implementada.
- RevisÃ£o prÃ©-commit inclui funcionalidades de ficha/convocaÃ§Ã£o/layout registradas nas entradas anteriores. Mantidos fora `.env`, specs/backlogs, exclusÃµes `.kiro`, arquivos gerados, label local de calendÃ¡rio e alteraÃ§Ã£o textual de seed. Corrigido JSON invÃ¡lido local do package.json restaurando formato anterior; sem alteraÃ§Ã£o de dependÃªncias.
- Candidato validado com 598 testes/48 arquivos, TypeScript e build aprovados, lint sem erros (4 avisos anteriores) e auditoria sem vulnerabilidades. Staging conferido sem arquivos locais proibidos, padrÃµes de credenciais ou erros de whitespace. AutorizaÃ§Ã£o, isolamento, concessÃµes/XP e emissÃ£o de tokens revisados conforme pre-commit-review; funcionalidades externas nÃ£o validadas permanecem indisponÃ­veis, sem alegaÃ§Ã£o de prontidÃ£o SQL/LiveKit. QA manual posterior.
- Candidato validado com 598 testes/48 arquivos, TypeScript e build aprovados, lint sem erros (4 avisos anteriores) e auditoria sem vulnerabilidades. Staging conferido sem arquivos locais proibidos, padrÃµes de credenciais ou erros de whitespace. AutorizaÃ§Ã£o, isolamento, concessÃµes/XP e emissÃ£o de tokens revisados conforme pre-commit-review; funcionalidades externas nÃ£o validadas permanecem indisponÃ­veis, sem alegaÃ§Ã£o de prontidÃ£o SQL/LiveKit. QA manual posterior.

## 2026-10-13 23:54 BRT â€” style â€” Ordem da gestÃ£o da mesa
- Arquivos: `app/campaigns/[id]/page.tsx` e `tests/campaign-layout-order.test.ts`.
- ConteÃºdo apÃ³s o tÃ­tulo: anotaÃ§Ãµes, calendÃ¡rios, acesso Ã  sessÃ£o, inÃ­cio da noite, revisÃµes/gestÃ£o e depois clÃ£s e predaÃ§Ãµes. Reutilizados componentes existentes, sem novas dependÃªncias, endpoints ou alteraÃ§Ãµes de dados/permissÃµes.
- Testes de ordem e presenÃ§a Ãºnica dos painÃ©is adicionados; 593 testes/47 arquivos aprovados. RevisÃ£o focada preserva autorizaÃ§Ã£o no servidor e sequÃªncia DOM/teclado, sem novos segredos. QA visual/responsividade permanece posterior.
- TypeScript/build aprovados, lint sem erros (4 avisos anteriores), audit sem vulnerabilidades; diff focado sem problemas de whitespace.

## 2026-10-13 22:40 BRT â€” fix â€” AprovaÃ§Ã£o somente para fichas vinculadas
- Arquivos: `lib/character-specialties.ts`, `lib/predator-effects.ts`, `lib/characters.ts`, `lib/dev-db.ts`, `lib/possessions.ts`, `lib/character-rolls.ts`, API de rolagens, formulÃ¡rio, painÃ©is de especialidades/rolagens e testes correspondentes.
- Pertences e especialidades gratuitas, de predaÃ§Ã£o e compradas com XP recebem aprovaÃ§Ã£o automÃ¡tica em fichas independentes. CÃ³pias independentes recebem concessÃµes prÃ³prias; compras continuam custando 3 XP, com retry idempotente.
- Interface permite cadastrar pertence em ficha salva sem mesa e explica a dispensa. ProprietÃ¡rio independente pode aplicar especialidade aprovada em rolagem pÃºblica; rolagens secretas e revisÃ£o em mesa continuam restritas ao Narrador.
- SeguranÃ§a: vÃ­nculo derivado do servidor (inclusive no INSERT SQL), sem aceitar campanha/status enviados como autoridade; limites, habilidades, saldo e isolamento preservados. Testes reais cobrem dispensa, XP/retry, predaÃ§Ã£o/cÃ³pia, autorizaÃ§Ã£o e rolagens; 591 testes/46 arquivos aprovados, auditoria sem vulnerabilidades. RevisÃ£o de seguranÃ§a focada na alteraÃ§Ã£o, sem aprovaÃ§Ã£o do restante do WIP.
- Sem migraÃ§Ã£o de registros anteriores em memÃ³ria. QA visual e integraÃ§Ã£o PostgreSQL nÃ£o executados. Entrada futura em mesa deve reavaliar aprovaÃ§Ãµes no fluxo de vÃ­nculo ainda pendente.
- TypeScript e build aprovados; lint sem erros (4 avisos anteriores), diff focado sem problemas de whitespace.

## [2026-10-13] Resumo somente com itens preenchidos
**HorÃ¡rio:** 22:01 BRT
**Tipo:** fix | style
**Arquivos principais:** components/character-summary/summary-merits.tsx, components/character-summary/summary-disciplines.tsx, components/character-summary/summary-header.tsx, lib/vtm-v5/summary.ts, tests/character-summary-filled.test.ts

- Resumo oculta nomes vazios/whitespace/placeholders Sem nome, vantagens/defeitos e disciplinas vazias, poderes sem nome e textos de ausÃªncia. Colunas/seÃ§Ãµes sem conteÃºdo nÃ£o aparecem; itens nomeados/notas continuam visÃ­veis sem nÃ­vel zero presumido.
- Filtragem somente de apresentaÃ§Ã£o: nenhum dado/ponto/poder Ã© apagado, cÃ¡lculos/recursos zero vÃ¡lidos e autorizaÃ§Ãµes permanecem inalterados. Nome padrÃ£o do personagem passa a tÃ­tulo neutro Resumo da ficha.
- 584 testes/46 arquivos, TypeScript/lint/build aprovados (4 avisos anteriores), auditoria sem vulnerabilidades. QA manual posterior.

## [2026-10-13] Chaves Ãºnicas no relatÃ³rio de validaÃ§Ã£o
**HorÃ¡rio:** 21:45 BRT
**Tipo:** fix
**Arquivos principais:** app/characters/character-form-client.tsx, tests/vtm-v5-creation-guidance.test.ts

- Confirmada colisÃ£o: mÃºltiplas disciplinas sem poderes usam cÃ³digo/campo iguais em mensagens diferentes. Chaves dos erros/avisos passam a incluir a posiÃ§Ã£o no snapshot, sem suprimir mensagens nem mudar contratos de validaÃ§Ã£o.
- 24 testes especÃ­ficos, assert JSX, TypeScript e lint aprovados. QA manual/build nÃ£o repetidos nesta correÃ§Ã£o de chave.

## [2026-10-13] Poderes editÃ¡veis em disciplinas concedidas
**HorÃ¡rio:** 21:39 BRT
**Tipo:** fix
**Arquivos principais:** app/characters/character-form-client.tsx, lib/vtm-v5/discipline-editor.ts, tests/discipline-editor.test.ts

- Corrigida origem do bloqueio: concessÃµes persistem nÃ­vel com powers vazio; ediÃ§Ã£o mapeava array vazio e descartava texto digitado. Carregamento inicializa uma entrada independente por ponto, sem escolher poderes automaticamente nem apagar existentes/notas adicionais.
- 569 testes/45 arquivos, TypeScript/lint/build aprovados (4 avisos anteriores), auditoria sem vulnerabilidades. QA manual de navegador posterior.

## [2026-10-13] ConcessÃµes contam no preenchimento de vantagens/defeitos
**HorÃ¡rio:** 21:35 BRT
**Tipo:** fix
**Arquivos principais:** lib/vtm-v5/normalize.ts, app/characters/character-form-client.tsx, tests/vtm-v5-creation-guidance.test.ts

- Conforme decisÃ£o do usuÃ¡rio, concessÃµes de clÃ£/predaÃ§Ã£o entram no total de vantagens/defeitos exibido e validado. Removido desconto de creationAdvantageDots/creationFlawDots; origens e aplicaÃ§Ã£o/reversÃ£o das concessÃµes preservadas.
- Limites do perfil mantidos: concessÃµes de defeitos ajudam a atingir o mÃ­nimo e concessÃµes de vantagens tambÃ©m podem atingir/exceder o limite. Metadados nÃ£o podem mais mascarar a contagem real.
- 563 testes/45 arquivos, TypeScript/lint/build aprovados (4 avisos anteriores), auditoria sem vulnerabilidades. QA manual posterior.

## [2026-10-13] Legenda e feedback de concessÃ£o gratuita
**HorÃ¡rio:** 21:29 BRT
**Tipo:** fix | style
**Arquivos principais:** app/characters/character-form-client.tsx, components/character-summary/character-specialties.tsx, tests/character-specialties-selector.test.ts

- Legenda de pontos manuais em vermelho, mantendo concessÃµes automÃ¡ticas em azul.
- ConcessÃ£o gratuita mostra processamento, resultado junto ao botÃ£o (habilidade/nome, nenhum XP gasto e aprovaÃ§Ã£o real) e destaca a especialidade adicionada. NÃ£o confundir concessÃ£o pendente com bÃ´nus ativo ou aumento de pontos da habilidade; regras/autorizaÃ§Ãµes e retry idempotente preservados.
- SuÃ­te 561 testes/45 arquivos, TypeScript/lint/build aprovados (4 avisos anteriores), auditoria sem vulnerabilidades. QA manual de navegador posterior.

## [2026-10-13] Aba Disciplinas contextual e mais limpa
**HorÃ¡rio:** 21:23 BRT
**Tipo:** fix | style
**Arquivos principais:** app/characters/character-form-client.tsx, lib/vtm-v5/discipline-editor.ts, tests/discipline-editor.test.ts, tests/character-form-identity.test.ts

- Ficha inicia com uma linha vazia; carregamento ordena concessÃµes primeiro, disciplinas manuais depois e mantÃ©m um espaÃ§o vazio, respeitando limite vigente de sete. BotÃ£o existente permite adicionar outras; dados/poderes preenchidos nÃ£o sÃ£o descartados, mesmo com nome ainda vazio.
- InstruÃ§Ãµes por tipo/perfil usam regras existentes: 3 pontos 2+1 para vampiros jogadores, ponto adicional de predaÃ§Ã£o sem duplicaÃ§Ã£o, poderes por ponto; sangue-fraco sem pacote comum, NPCs com definiÃ§Ã£o do Narrador e carniÃ§al com template nÃ­vel 1/revisÃ£o acima dele. XP do perfil separado da distribuiÃ§Ã£o inicial.
- 19 testes especÃ­ficos e suÃ­te 559 testes/45 arquivos, tipos/lint/build aprovados (4 avisos anteriores). QA visual posterior; sem alteraÃ§Ãµes de autorizaÃ§Ã£o ou regras mecÃ¢nicas.
- Auditoria de dependÃªncias sem vulnerabilidades conhecidas.

## [2026-10-13] ConcessÃµes automÃ¡ticas destacadas em azul
**HorÃ¡rio:** 21:17 BRT
**Tipo:** fix | style
**Arquivos principais:** lib/vtm-v5/creation-grants.ts, lib/characters.ts, app/api/characters/route.ts, app/characters/character-form-client.tsx, components/character-summary/, app/globals.css, UI-GUIDE.md, design-system.md

- ConcessÃµes existentes de clÃ£/predaÃ§Ã£o sÃ£o projetadas por origem e ID, sem copiar estado privado ou confiar em metadata do cliente. Pontos de disciplinas/vantagens/defeitos ficam azuis na ediÃ§Ã£o; resumo indica quantidade/origem em azul e especialidades de predaÃ§Ã£o tambÃ©m sÃ£o destacadas, mantendo status de aprovaÃ§Ã£o.
- AtualizaÃ§Ã£o apÃ³s confirmar usa o ID retornado pelo salvamento, inclusive primeira criaÃ§Ã£o; concessÃµes aparecem automaticamente sem recarregar manualmente. NÃ£o cria pontos adicionais, nÃ£o escolhe poderes de Disciplina nem substitui pontos manuais.
- Token azul --grant-origin documentado no design system; rÃ³tulos/aria diferenciam clÃ£/predaÃ§Ã£o sem depender apenas da cor. EdiÃ§Ã£o de disciplina nÃ£o reduz abaixo dos pontos concedidos; validaÃ§Ã£o do servidor continua autoritativa.
- ValidaÃ§Ã£o: 548 testes/44 arquivos, TypeScript/build/lint aprovados (4 avisos anteriores), auditoria sem vulnerabilidades. QA visual posterior; sem commit solicitado.

## [2026-10-13] ConfirmaÃ§Ã£o de predaÃ§Ã£o sem salvamento manual prÃ©vio
**HorÃ¡rio:** 21:04 BRT
**Tipo:** fix
**Arquivos principais:** components/predator-types/player-predator-selector.tsx, tests/clan-predator-selectors.test.ts

- Removida mensagem de prÃ©-requisito de rascunho; confirmaÃ§Ã£o usa o salvamento automÃ¡tico existente e o ID retornado. Falha real informa os campos a corrigir, sem aplicar efeitos a ficha inexistente nem ignorar validaÃ§Ãµes.
- 9 testes e lint aprovados; build/QA manual nÃ£o repetidos para este ajuste de comunicaÃ§Ã£o.

## [2026-10-13] SeleÃ§Ã£o recolhÃ­vel de predaÃ§Ã£o
**HorÃ¡rio:** 20:56 BRT
**Tipo:** fix | style
**Arquivos principais:** components/predator-types/player-predator-selector.tsx, tests/clan-predator-selectors.test.ts

- CatÃ¡logo recolhe ao selecionar e pode ser reaberto; revisÃ£o, especialidade, disciplina e alternativas ficam visÃ­veis antes de Confirmar escolha. Selecionar nÃ£o grava automaticamente.
- ConfirmaÃ§Ã£o salva o rascunho e usa o ID retornado, inclusive na primeira criaÃ§Ã£o; remoÃ§Ã£o reabre o catÃ¡logo. AutorizaÃ§Ãµes/regras do servidor preservadas.
- 14 testes especÃ­ficos, TypeScript e lint aprovados. Foco direcionado Ã  revisÃ£o e erros visÃ­veis mesmo com catÃ¡logo recolhido; build/QA manual nÃ£o repetidos.

## [2026-10-13] Nome e Sire no inÃ­cio da Identidade
**HorÃ¡rio:** 20:46 BRT
**Tipo:** style
**Arquivos principais:** app/characters/character-form-client.tsx, tests/character-form-identity.test.ts

- Nome do personagem e Sire movidos para o primeiro bloco da aba Identidade, antes da classificaÃ§Ã£o/clÃ£/predaÃ§Ã£o, sem duplicar entradas ou alterar salvamento.
- 8 testes especÃ­ficos e lint aprovados; build/QA visual nÃ£o repetidos neste ajuste de ordem.

## [2026-10-13] CÃ¡lculos da PotÃªncia do Sangue CORE_V5
**HorÃ¡rio:** 20:43 BRT
**Tipo:** feat | fix
**Arquivos principais:** lib/vtm-v5/blood-potency.ts, lib/character-blood-potency.ts, lib/characters.ts, app/api/characters/[id]/blood-potency-effects/route.ts, components/character-summary/blood-potency-summary.tsx, app/characters/character-form-client.tsx, app/characters/[id]/character-summary-client.tsx, tests/blood-potency.test.ts

- CatÃ¡logo/cÃ¡lculo Ãºnico dos seis campos para nÃ­veis 0â€“5 conforme tabela fornecida no backlog, alimentaÃ§Ã£o estruturada e exceÃ§Ãµes Caitiff/sangue-fraco. Fonte local identificada; nÃ£o alegar conferÃªncia independente dos livros. NÃ­veis 6â€“10 e outros perfis exibem erro, sem nÃºmeros presumidos.
- CriaÃ§Ã£o/ediÃ§Ã£o exibem prÃ©via somente leitura e resumo consulta projeÃ§Ã£o autorizada; API calcula a partir da PotÃªncia real no servidor, nÃ£o dos derivados do navegador. Campos legados nÃ£o sÃ£o migrados nem usados como autoridade; alteraÃ§Ãµes forjadas recusadas na criaÃ§Ã£o/ediÃ§Ã£o geral.
- CÃ¡lculo nÃ£o grava estado, rola dados, executa cura/alimentaÃ§Ã£o ou altera Fome/danos; atualizaÃ§Ã£o de PotÃªncia mantÃ©m comandos/revisÃ£o/ledger existentes.
- PreparaÃ§Ã£o PS em memÃ³ria isolada concluÃ­da uma vez pelo script vigente, modelo/seeds e integridade OK (8 fichas/3 mesas), sem modificar banco externo/servidor corrente.
- 23 testes especÃ­ficos e suÃ­te 544 testes/43 arquivos aprovados; build aprovado. Modificadores por vantagens, Companion, perfis de campanha e execuÃ§Ã£o das aÃ§Ãµes mecÃ¢nicas permanecem pendentes; QA manual/SQL nÃ£o executados.
- TypeScript e lint aprovados (0 erros/4 avisos anteriores), auditoria sem vulnerabilidades conhecidas; revisÃ£o de seguranÃ§a/diff/scan sem achados crÃ­ticos ou altos relacionados.
- TypeScript e lint aprovados (0 erros/4 avisos anteriores), auditoria sem vulnerabilidades conhecidas; revisÃ£o de seguranÃ§a/diff/scan sem achados crÃ­ticos ou altos relacionados.

## [2026-10-13] Planejamento de PotÃªncia do Sangue e convocaÃ§Ã£o da mesa
**HorÃ¡rio:** 20:28 BRT
**Tipo:** feat | docs | fix
**Arquivos principais:** lib/campaign-calls.ts, app/api/campaigns/[id]/call/route.ts, app/api/livekit/room/route.ts, components/livekit/livekit-room-link.tsx, app/characters/page.tsx, tests/campaign-calls.test.ts, tests/campaign-call-ui.test.ts

- Workflow de autopreenchimento organizado em requirements/design/tasks/meta locais; fontes, preparaÃ§Ã£o, cÃ¡lculo, API/UI, aÃ§Ãµes mecÃ¢nicas e validaÃ§Ãµes dependentes. Nenhum valor de PotÃªncia calculado nesta entrega; fontes nÃ£o conferidas nÃ£o sÃ£o inventadas.
- PreparaÃ§Ã£o da convocaÃ§Ã£o: reset Ãºnico em memÃ³ria isolada, modelo vigente/seeds, 8 fichas/3 mesas e integridade OK; nenhum PostgreSQL ou servidor em execuÃ§Ã£o modificado.
- Narrador atual convoca/encerra; participantes recebem entrada em Suas criaturas, por mesa deduplicada/nomeada, atualizada por foco/polling de 5s. Entrada como host nÃ£o convoca implicitamente; Narrador deve preparar a sala.
- API valida sessÃ£o/participaÃ§Ã£o atual/CSRF/JSON/UUID; status sem token. Entrada do jogador exige convocaÃ§Ã£o no servidor e revalida acesso apÃ³s geraÃ§Ã£o; host Ã© o Narrador atual. Erros internos protegidos e respostas no-store.
- MVP somente em memÃ³ria de dev, indisponÃ­vel em SQL/produÃ§Ã£o; nÃ£o representa GameSession P1. Encerrar bloqueia novas entradas, mas nÃ£o revoga JWTs jÃ¡ emitidos ou desconecta usuÃ¡rios remotamente por SDK.
- ValidaÃ§Ã£o: 9 testes especÃ­ficos e suÃ­te 521 testes/42 arquivos aprovados; TypeScript/build aprovados, lint sem erros (4 avisos anteriores), audit sem vulnerabilidades e scan/diff-check sem achados. ConexÃ£o LiveKit real e QA manual posteriores; sem commit solicitado.

## [2026-10-13] Identidade e validaÃ§Ã£o em todas as etapas
**HorÃ¡rio:** 20:07 BRT
**Tipo:** fix | style
**Arquivos principais:** app/characters/character-form-client.tsx, tests/character-form-identity.test.ts

- Removidas entradas redundantes de clÃ£/predaÃ§Ã£o para vampiro jogador, definidos pelos seletores; XP total/gasto/disponÃ­vel apresentado como resumo, sem inputs.
- GeraÃ§Ã£o, Sire, PotÃªncia de Sangue e detalhes de sangue permanecem manuais: nÃ£o hÃ¡ cÃ¡lculo automÃ¡tico desses detalhes no cÃ³digo atual. Campos de clÃ£/predaÃ§Ã£o para NPCs/retentores preservados.
- ValidaÃ§Ã£o disponÃ­vel no rodapÃ© de todas as abas; salva antes de validar e trata falha de conexÃ£o sem bloquear permanentemente o botÃ£o. Campos de sangue desmontados nÃ£o sÃ£o apagados ao salvar em outra aba.
- ValidaÃ§Ãµes: 8 testes especÃ­ficos de renderizaÃ§Ã£o (7 etapas + identidade), suÃ­te 512 testes/40 arquivos, TypeScript, lint dos arquivos e build aprovados; auditoria sem vulnerabilidades. Rotas/autorizaÃ§Ã£o e autoridade dos campos derivados mantidas; QA manual posterior.

## [2026-10-13] PreparaÃ§Ã£o de commit â€” anotaÃ§Ãµes e gestÃ£o contextual
**HorÃ¡rio:** 19:23 BRT
**Tipo:** feat | fix | style
**Arquivos principais:** app/api/campaigns/[id]/clans/route.ts, app/api/campaigns/[id]/predator-types/route.ts, components/character-summary/campaign-clans.tsx, components/predator-types/master-catalog.tsx, components/duplicate-character-button.tsx, app/characters/page.tsx

- GestÃ£o exibe somente clÃ£s/predaÃ§Ãµes representados entre os participantes, deduplicando aliases e ignorando fichas de outra mesa. Rotas permanecem restritas ao Narrador atual; testes validam autenticaÃ§Ã£o, ID, autorizaÃ§Ã£o e ausÃªncia de dados privados das fichas.
- RÃ³tulos da listagem simplificados para Vinculados/Desvinculados e aÃ§Ã£o Duplicar, sem mudar a duplicaÃ§Ã£o independente.
- Commit inclui P2 em memÃ³ria e ajustes da mesa/ficha jÃ¡ documentados; specs/backlogs locais, exclusÃµes .kiro, arquivos gerados, label local do calendÃ¡rio e configuraÃ§Ã£o de clÃ£s/predaÃ§Ãµes na criaÃ§Ã£o da campanha ficam fora.
- PrÃ©-commit: 502 testes/39 arquivos aprovados e 13 testes especÃ­ficos de rotas apÃ³s ampliar cobertura; TypeScript e lint sem erros (4 avisos anteriores), diff e scan de segredos aprovados. Sem push solicitado.
- Build de produÃ§Ã£o aprovado e pnpm audit sem vulnerabilidades conhecidas na revisÃ£o prÃ©-commit.
- Build de produÃ§Ã£o aprovado e pnpm audit sem vulnerabilidades conhecidas na revisÃ£o prÃ©-commit.

## [2026-10-13] Ordem dos seletores de identidade
**HorÃ¡rio:** 19:18 BRT
**Tipo:** style
**Arquivos principais:** app/characters/character-form-client.tsx

- Seletor de clÃ£ exibido antes de predaÃ§Ã£o, sem alterar regras, permissÃµes ou salvamento.

## [2026-10-13] GestÃ£o contextual da mesa e catÃ¡logo inicial de clÃ£s
**HorÃ¡rio:** 19:07 BRT
**Tipo:** feat | fix
**Arquivos principais:** components/master-panel.tsx, components/notes/campaign-notes-dialog.tsx, components/notes/notes-panel.tsx, app/campaigns/[id]/page.tsx, components/character-summary/character-clan.tsx, app/characters/character-form-client.tsx

- RevisÃ£o de pertences aparece somente com pendÃªncias; revalidaÃ§Ã£o apÃ³s revisÃ£o, foco e a cada 15 segundos detecta novas solicitaÃ§Ãµes. ConcessÃ£o e XP permanecem disponÃ­veis.
- AnotaÃ§Ãµes destacadas no topo da gestÃ£o abrem dialog modal nativo sem sair da mesa; fechar mantÃ©m o rascunho montado. Novas anotaÃ§Ãµes usam o contexto da mesa e continuam privadas por padrÃ£o.
- Participantes possuem link para ficha resumida, reutilizando autorizaÃ§Ã£o do proprietÃ¡rio/Narrador atual, com teste de revogaÃ§Ã£o apÃ³s troca e desvÃ­nculo.
- CatÃ¡logo pÃºblico de clÃ£s disponÃ­vel antes do primeiro rascunho; confirmaÃ§Ã£o salva a ficha e usa o ID/revisÃ£o retornados, mantendo validaÃ§Ã£o da polÃ­tica no servidor.
- PreparaÃ§Ã£o da SPEC em processo isolado de testes: reset Ãºnico de memÃ³ria, modelo atual e seeds (8 personagens/3 mesas), integridade aprovada; nenhum banco externo ou servidor em execuÃ§Ã£o alterado.
- Testes especÃ­ficos: 19 aprovados em 4 arquivos; build aprovado e auditoria sem vulnerabilidades conhecidas. QA manual posterior; notas permanecem exclusivamente em memÃ³ria no desenvolvimento.
- SuÃ­te completa: 502 testes/39 arquivos; TypeScript aprovado, lint sem erros (4 avisos preexistentes). RevisÃ£o de seguranÃ§a desta SPEC sem achados crÃ­ticos/altos; nÃ£o constitui aprovaÃ§Ã£o de alteraÃ§Ãµes anteriores para commit.


## [2026-10-13] PredaÃ§Ãµes de personagens sem mesa
**HorÃ¡rio:** 19:02 BRT
**Tipo:** fix
**Arquivos principais:** lib/predator-types.ts, tests/predator-types-security.test.ts

- CatÃ¡logo e validaÃ§Ã£o de gravaÃ§Ã£o liberam Livro bÃ¡sico e Livro do Jogador para personagens independentes, mantendo as restriÃ§Ãµes das campanhas.
- RegressÃ£o cobre catÃ¡logo, isolamento de referÃªncias, gravaÃ§Ã£o sem mesa e rejeiÃ§Ã£o apÃ³s vÃ­nculo restrito. SuÃ­te: 493 testes aprovados em 37 arquivos.
- TypeScript sem emissÃ£o e lint dos arquivos alterados aprovados. Sem alteraÃ§Ã£o das autorizaÃ§Ãµes ou dos dados existentes; build e QA visual nÃ£o repetidos nesta correÃ§Ã£o.

Cada entrada deve incluir data, horÃ¡rio (BRT), tipo e resumo do que foi feito.

**Formato de entrada:**
```
## [AAAA-MM-DD] vX.X â€” TÃ­tulo da sessÃ£o
**HorÃ¡rio:** HH:MM BRT
**Tipo:** feat | fix | refactor | style | chore | docs
**Arquivos principais:** lista dos arquivos alterados

- Resumo item 1
- Resumo item 2
```

---

## [2026-10-13] â€” P2 em memÃ³ria, planejamento P1 e validaÃ§Ã£o do backlog

**HorÃ¡rio:** 15:00 BRT
**Tipo:** feat | fix | docs
**Arquivos principais:** `lib/notes.ts`, `lib/notes-http.ts`, `lib/availability.ts`, `lib/dev-db.ts`, `app/api/notes/`, `app/notes/page.tsx`, `components/notes/notes-panel.tsx`, `app/characters/page.tsx`, `app/characters/[id]/character-summary-client.tsx`, `components/campaign-calendar/event-card.tsx`, `components/awake-panel.tsx`, `tests/notes*.test.ts`, `codex/specs/sistema-anotacoes/`, `codex/specs/modo-sessao/`, `codex/backlog/backlog-mestre.md`, `codex/backlog/validacao-implementacao.md`, `codex/specs/README.md`.

- P2: notas pessoais/exclusivas do Narrador atual, compartilhamento explÃ­cito somente leitura/revogaÃ§Ã£o, CRUD revisado/idempotente e backlinks para fichas/NPCs/eventos/noites; projeÃ§Ãµes omitem alvos secretos e contagens ocultas. Armazenamento exclusivamente dev/test em memÃ³ria, SQL/produÃ§Ã£o explicitamente indisponÃ­veis.
- Corrigida participaÃ§Ã£o de dev no helper compartilhado, sem acesso universal. APIs validam entrada/limites em streaming, CSRF/sessÃ£o, UUIDs/IDs Auth0, autoria/status e revisÃµes; nenhuma publicaÃ§Ã£o realtime ou log de texto privado.
- Editor/listagem paginada e opÃ§Ãµes autorizadas, confirmaÃ§Ã£o de compartilhar/excluir, cache por perfil/perda de acesso e links contextuais. CÃ³pia de ficha nÃ£o copia notas; exclusÃ£o de entidade no provider remove relaÃ§Ãµes sem apagar texto pessoal.
- P1 planejado em requirements/design/tasks/meta: sessÃ£o real distinta de noite/sala, LiveKit existente, comandos canÃ´nicos, SSE autorizado/reconexÃ£o e ferramentas contextuais. Oito tasks pending; nenhum cÃ³digo P1/reset dessa SPEC.
- Oito itens do backlog confrontados com cÃ³digo/testes; ambas as tabelas repetidas atualizadas sem limpar registros histÃ³ricos. Itens, sessÃ£o central/realtime e exclusÃµes seguem parciais/pendentes; duplicaÃ§Ã£o e nÃºcleo de rolagens jÃ¡ testados.
- ValidaÃ§Ãµes: 490 testes/37 arquivos, tipos aprovados com incremental desabilitado para evitar diagnÃ³stico de cache antigo, build aprovado, lint zero erros/quatro avisos preexistentes e auditoria zerada; diff-check/scan sem achados. Review final registrado na SPEC; SQL/LiveKit reais e QA manual nÃ£o executados. Nenhum commit/staging/push solicitado nesta rodada.

## [2026-10-13] â€” PreparaÃ§Ã£o P2 de anotaÃ§Ãµes

**HorÃ¡rio:** 14:39 BRT
**Tipo:** chore | docs
**Arquivos principais:** `tests/notes-preparation.test.ts`, `scripts/prepare-v5-development.mjs`, `codex/specs/sistema-anotacoes/tasks.md`, `CHANGELOG.md`.

- Confirmada configuraÃ§Ã£o efetiva de desenvolvimento somente em memÃ³ria, sem DATABASE_URL. Script existente usado no processo isolado de testes, sem alterar servidor em execuÃ§Ã£o, conexÃ£o externa ou autenticaÃ§Ã£o.
- Reset/inicializaÃ§Ã£o descartÃ¡vel e seeds validados: duas mesas de testes, jogadores, personagem independente, NPC reservado, evento e noite registrada. RelaÃ§Ãµes/integridade aprovadas; execuÃ§Ãµes de teste usam fixtures isoladas e nÃ£o resetam banco persistente.
- PreparaÃ§Ã£o registrada antes de desenvolver o mÃ³dulo; SESSION referencia noite registrada, nÃ£o sala LiveKit. Membership permissivo de dev serÃ¡ corrigido no helper compartilhado.

## [2026-10-13] â€” PreparaÃ§Ã£o P2 de anotaÃ§Ãµes

**HorÃ¡rio:** 14:39 BRT
**Tipo:** chore | docs
**Arquivos principais:** `tests/notes-preparation.test.ts`, `scripts/prepare-v5-development.mjs`, `codex/specs/sistema-anotacoes/tasks.md`, `CHANGELOG.md`.

- Confirmada configuraÃ§Ã£o efetiva de desenvolvimento somente em memÃ³ria, sem DATABASE_URL. Script existente usado no processo isolado de testes, sem alterar servidor em execuÃ§Ã£o, conexÃ£o externa ou autenticaÃ§Ã£o.
- Reset/inicializaÃ§Ã£o descartÃ¡vel e seeds validados: duas mesas de testes, jogadores, personagem independente, NPC reservado, evento e noite registrada. RelaÃ§Ãµes/integridade aprovadas; execuÃ§Ãµes de teste usam fixtures isoladas e nÃ£o resetam banco persistente.
- PreparaÃ§Ã£o registrada antes de desenvolver o mÃ³dulo; SESSION referencia noite registrada, nÃ£o sala LiveKit. Membership permissivo de dev serÃ¡ corrigido no helper compartilhado.

## [2026-10-13] â€” PreparaÃ§Ã£o e revisÃ£o do commit

**HorÃ¡rio:** 14:29 BRT
**Tipo:** chore | docs
**Arquivos principais:** `CHANGELOG.md`, `codex/specs/vtm-v5-fichas-e-inicio-de-noite/review.md`, `codex/specs/vtm-v5-fichas-e-inicio-de-noite/tasks.md`.

- RevisÃ£o prÃ©-commit do candidato de clÃ£s, efeitos/seguranÃ§a de predaÃ§Ã£o, elegibilidade de especialidades, APIs/UI, testes e instruÃ§Ãµes. Removidas entradas duplicadas de clÃ£s/especialidades deste changelog, sem remover registros Ãºnicos.
- RevalidaÃ§Ã£o: 468 testes/34 arquivos aprovados, TypeScript/build aprovados, lint zero erros/4 avisos preexistentes, pnpm audit zero vulnerabilidades; diff-check e scan direcionado sem achados. Build pula tipos, portanto tsc foi executado separadamente.
- Specs/backlog locais (`codex/` e `.codex/`), exclusÃµes da antiga `.kiro/`, artefatos gerados, script isolado de preparaÃ§Ã£o nÃ£o reexecutado e mudanÃ§a avulsa de label do calendÃ¡rio ficam fora do candidato. Nenhum reset, acesso SQL externo ou commit executado. SQL/QA manual continuam posteriores.

## [2026-10-13] â€” PreparaÃ§Ã£o e revisÃ£o do commit

**HorÃ¡rio:** 14:29 BRT
**Tipo:** chore | docs
**Arquivos principais:** `CHANGELOG.md`, `codex/specs/vtm-v5-fichas-e-inicio-de-noite/review.md`, `codex/specs/vtm-v5-fichas-e-inicio-de-noite/tasks.md`.

- RevisÃ£o prÃ©-commit do candidato de clÃ£s, efeitos/seguranÃ§a de predaÃ§Ã£o, elegibilidade de especialidades, APIs/UI, testes e instruÃ§Ãµes. Removidas entradas duplicadas de clÃ£s/especialidades deste changelog, sem remover registros Ãºnicos.
- RevalidaÃ§Ã£o: 468 testes/34 arquivos aprovados, TypeScript/build aprovados, lint zero erros/4 avisos preexistentes, pnpm audit zero vulnerabilidades; diff-check e scan direcionado sem achados. Build pula tipos, portanto tsc foi executado separadamente.
- Specs/backlog locais (`codex/` e `.codex/`), exclusÃµes da antiga `.kiro/`, artefatos gerados, script isolado de preparaÃ§Ã£o nÃ£o reexecutado e mudanÃ§a avulsa de label do calendÃ¡rio ficam fora do candidato. Nenhum reset, acesso SQL externo ou commit executado. SQL/QA manual continuam posteriores.

## [2026-10-13] â€” Planejamento do sistema de anotaÃ§Ãµes P2

**HorÃ¡rio:** 14:14 BRT
**Tipo:** docs
**Arquivos principais:** `codex/specs/sistema-anotacoes/requirements.md`, `codex/specs/sistema-anotacoes/design.md`, `codex/specs/sistema-anotacoes/tasks.md`, `codex/specs/sistema-anotacoes/tasks.meta.json`, `codex/specs/README.md`, `codex/backlog/backlog-mestre.md`, `CHANGELOG.md`.

- Elaborada SPEC do P2 com notas privadas/exclusivas do Narrador, grants explÃ­citos revogÃ¡veis e backlinks autorizados de fichas/NPCs/eventos/sessÃµes.
- Dez tarefas dependentes, todas pending: preparaÃ§Ã£o Ãºnica de memÃ³ria futura, domÃ­nio/APIs/UI, seguranÃ§a e revisÃ£o. Nenhuma implementaÃ§Ã£o/reset ou conexÃ£o externa nesta etapa.
- Documentado helper permissivo de participaÃ§Ã£o em dev como prÃ©-requisito de correÃ§Ã£o; contratos tratam metadados privados, concorrÃªncia, lifecycle e decisÃ£o de sessÃ£o/noite. Sem migraÃ§Ã£o de textos existentes/editor rico/realtime.

## [2026-10-13] â€” InstruÃ§Ãµes Ponytail para agentes

**HorÃ¡rio:** 14:08 BRT
**Tipo:** docs
**Arquivos principais:** `AGENTS.md`, `CHANGELOG.md`.

- Adicionado integralmente o bloco solicitado de desenvolvimento mÃ­nimo, escopo, reutilizaÃ§Ã£o, validaÃ§Ã£o e comunicaÃ§Ã£o de limitaÃ§Ãµes/riscos, preservando as regras existentes.

## [2026-10-13] â€” ClÃ£s e concessÃµes completas de predaÃ§Ã£o

**HorÃ¡rio:** 13:33 BRT
**Tipo:** feat | fix | docs
**Arquivos principais:** `lib/vtm-v5/clans.ts`, `lib/character-clans.ts`, `lib/creation-effects.ts`, `lib/predator-effects.ts`, `lib/vtm-v5/predator-types/`, `lib/characters.ts`, `lib/vtm-v5/normalize.ts`, `lib/vtm-v5/validation.ts`, `app/api/characters/[id]/clan/route.ts`, `app/api/characters/[id]/predator-type/route.ts`, `app/api/characters/route.ts`, `components/character-summary/character-clan.tsx`, `components/predator-types/player-predator-selector.tsx`, `app/characters/character-form-client.tsx`, `app/characters/[id]/character-summary-client.tsx`, `tests/character-clans.test.ts`, `tests/clans-and-predator-mechanics.test.ts`, `tests/clan-predator-selectors.test.ts`, `tests/predator-types-core.test.ts`, `codex/specs/`.

- PreparaÃ§Ã£o compartilhada da SPEC reutilizada: reset/seeds/integridade em memÃ³ria concluÃ­dos em 12/10/2026 22:01 BRT. Nenhum novo reset, migraÃ§Ã£o, backfill automÃ¡tico ou acesso a banco externo.
- CatÃ¡logo versionado dos sete clÃ£s bÃ¡sicos, Caitiff e sangue-fraco; disciplinas 2+1, preferÃªncias/categoria especÃ­ficas, PerdiÃ§Ã£o/CompulsÃ£o pÃºblicas e orientaÃ§Ã£o separada por perfil. ClÃ£s com referÃªncia incompleta nÃ£o sÃ£o habilitados.
- SeleÃ§Ã£o de clÃ£ autorizada no servidor, revisÃ£o otimista, replay idempotente e ledger; Narrador da mesa retorna ficha a rascunho. Nosferatu/Caitiff recebem defeitos rastreados, com restriÃ§Ãµes cruzadas e perfil sangue-fraco separado.
- Os 28 predadores materializam disciplina extra, especialidade pendente, traÃ§os fixos e escolhas alternativas/distribuiÃ§Ãµes; restriÃ§Ãµes Tremere/Nosferatu e exceÃ§Ã£o explÃ­cita do Narrador para sangue-fraco. Troca/remoÃ§Ã£o preserva outras origens, XP e danos; inconsistÃªncias sÃ£o rejeitadas atomicamente.
- Humanidade Ã© recalculada sobre o estado canÃ´nico da sessÃ£o dentro do comando, preservando mudanÃ§as posteriores do Narrador; respostas retornam valores persistidos, nÃ£o projeÃ§Ãµes antigas de JSON.
- FormulÃ¡rio e resumo exibem clÃ£, escolhas e regras; confirmaÃ§Ã£o salva o rascunho antes da seleÃ§Ã£o. OrÃ§amentos excluem concessÃµes automÃ¡ticas e consideram a disciplina de predaÃ§Ã£o; IDs de traÃ§os sÃ£o preservados. DuplicaÃ§Ã£o copia somente origens pÃºblicas, sem aprovaÃ§Ã£o, mesa ou dados privados.
- ValidaÃ§Ãµes: 468 testes/34 arquivos, TypeScript/build aprovados; lint zero erros/quatro avisos preexistentes; pnpm audit zero vulnerabilidades; diff-check e scan direcionado sem achados. Build configura skip de tipos, por isso TypeScript foi validado separadamente. RevisÃ£o prÃ©-commit direcionada realizada; nenhum commit/staging.
- ReferÃªncias exclusivamente locais; poderes continuam manuais. AutomaÃ§Ã£o contextual de PerdiÃ§Ã£o/CompulsÃ£o, catÃ¡logo adicional/Alquimia, configuraÃ§Ã£o avanÃ§ada por mesa e histÃ³rico refinado permanecem pendentes. QA de navegador e SQL operacional continuam posteriores, nÃ£o gates desta entrega em memÃ³ria.

## [2026-10-13] â€” Resumo das implementaÃ§Ãµes e pendÃªncias das SPECs

**HorÃ¡rio:** 12:35 BRT
**Tipo:** docs
**Arquivos principais:** `codex/specs/resumo-implementacao.md`, `codex/specs/README.md`, `codex/specs/vtm-v5-fichas-e-inicio-de-noite/spec.md`, `CHANGELOG.md`.

- Percorridos os sete diretÃ³rios de funcionalidades, documentos de apoio e metadados; consolidado panorama de implementaÃ§Ã£o, limitaÃ§Ãµes, pendÃªncias e prÃ³ximos passos, confrontado com cÃ³digo/rotas/componentes existentes.
- Diferenciados checklists histÃ³ricos e evidÃªncias atuais: auditoria zerada, SQL adiado e QA desejÃ¡vel nÃ£o constituem bloqueios antigos ainda ativos. NÃ£o promovidas tarefas automaticamente; clÃ£s, efeitos de predadores, itens/vÃ­nculo e evoluÃ§Ã£o de jogo permanecem parciais.
- README aponta o resumo e caminho atual codex/specs; corrigidos status geral desatualizado da SPEC de fichas e localizaÃ§Ã£o da referÃªncia de clÃ£s. AtualizaÃ§Ã£o exclusivamente documental, sem reset, novos testes de aplicaÃ§Ã£o ou commit; resultados de 385 testes sÃ£o evidÃªncias anteriores.

## [2026-10-13] â€” ValidaÃ§Ã£o de habilidades e seletor de especialidades

**HorÃ¡rio:** 12:18 BRT
**Tipo:** fix | feat | docs
**Arquivos principais:** `lib/vtm-v5/skills.ts`, `lib/vtm-v5/specialties.ts`, `lib/character-specialties.ts`, `lib/characters.ts`, `components/character-summary/character-specialties.tsx`, `app/characters/character-form-client.tsx`, `tests/vtm-v5-skills.test.ts`, `tests/character-specialties-selector.test.ts`, `tests/character-specialties-command.test.ts`, `CHANGELOG.md`.

- Centralizados IDs/rÃ³tulos, aliases e validaÃ§Ã£o de pontos inteiros 0â€“5. Aliases equivalentes deduplicados, conflitos/desconhecidos/valores invÃ¡lidos diagnosticados. Elegibilidade considera pontos, limites, concessÃµes, opÃ§Ãµes do predador e especialidades pendentes/aprovadas. API gera opÃ§Ãµes por compra/grantId, sem confiar no cliente para custo/aprovaÃ§Ã£o.
- FormulÃ¡rio carrega rÃ³tulos corretos e salva chaves canÃ´nicas; merge parcial substitui aliases editados sem perder outras habilidades. Prefixos em caixa diferente tambÃ©m invalidam aprovaÃ§Ã£o, impedindo bypass de revisÃ£o. Seletor acompanha pontos em ediÃ§Ã£o e revisÃµes salvas; antes de confirmar, salva alteraÃ§Ãµes e relÃª elegibilidade/revisÃ£o autoritativas. Falha impede envio; retry jÃ¡ enviado preserva comando/chave.
- ValidaÃ§Ã£o: 31 arquivos/385 testes aprovados, TypeScript/build aprovados, lint direcionado sem erros; lint completo zero erros/cinco avisos existentes, pnpm audit zero. Testes de renderizaÃ§Ã£o verificam opÃ§Ãµes salvas/rascunho/sem pontos (nÃ£o equivalem a QA de navegador). Sem banco externo, reset de SPEC ou commit. DocumentaÃ§Ã£o encontrada em codex/ apÃ³s movimentaÃ§Ã£o externa durante a execuÃ§Ã£o; arquivos locais nÃ£o adicionados ao staging.

## [2026-10-13] â€” Endurecimento de seguranÃ§a de predaÃ§Ã£o

**HorÃ¡rio:** 11:54 BRT
**Tipo:** fix | docs
**Arquivos principais:** `lib/predator-types.ts`, `lib/characters.ts`, rotas de seleÃ§Ã£o/remoÃ§Ã£o/override/configuraÃ§Ã£o de predadores, `app/api/migrate/route.ts`, `components/predator-types/master-catalog.tsx`, `tests/predator-types-security.test.ts`, testes adjacentes de rotas, `CHANGELOG.md`; documentaÃ§Ã£o local .codex fora do commit.

- ConfiguraÃ§Ãµes agora rejeitam objetos/arrays/cÃ³digos/campos invÃ¡lidos e listas excessivas; leituras/gravaÃ§Ãµes em memÃ³ria isoladas por clone e associadas ao store atual, sem referÃªncias compartilhadas apÃ³s reset. ServiÃ§o de configuraÃ§Ã£o reverifica Narrador; UUIDs invÃ¡lidos e falhas de infraestrutura recebem respostas controladas.
- SeleÃ§Ã£o/remoÃ§Ã£o/override usam comandos com autorizaÃ§Ã£o e status atuais, revisÃ£o e ledger atÃ´micos. ProjeÃ§Ã£o de campos impede escrita econÃ´mica/narrativa alheia; mudanÃ§as concorrentes sÃ£o rejeitadas. PolÃ­tica de mesa/restriÃ§Ãµes sÃ£o reverificadas na gravaÃ§Ã£o em memÃ³ria, inclusive escolha preparada antes de desabilitaÃ§Ã£o. Overrides usam allowlist de regras, rejeitam duplicatas ativas e retornam ficha a rascunho.
- MudanÃ§a de configuraÃ§Ã£o invalida aprovaÃ§Ã£o das fichas elegÃ­veis jÃ¡ com predador e incrementa revisÃ£o, preservando escolhas/recursos, com eventos do Narrador; atualizaÃ§Ã£o e auditoria no mesmo commit sÃ­ncrono em memÃ³ria/transaÃ§Ã£o SQL planejada. UI comunica necessidade de nova aprovaÃ§Ã£o. Removido backfill automÃ¡tico de predadores da rota administrativa e helper legado, sem executar migraÃ§Ã£o/reset.
- ValidaÃ§Ã£o: 29 arquivos/364 testes aprovados, incluindo 12 testes de serviÃ§o em memÃ³ria real e negativos 401/403/UUID/regra/duplicata; TypeScript/build aprovados, lint zero erros/cinco avisos existentes, audit pnpm zero vulnerabilidades e diff-check/scan direcionados sem achados. SQL real continua backlog; nÃ£o declarar implementaÃ§Ã£o persistente pronta ou efeitos mecÃ¢nicos completos. Nenhum commit executado.

## [2026-10-13] â€” SimplificaÃ§Ã£o da projeÃ§Ã£o de duplicaÃ§Ã£o

**HorÃ¡rio:** 02:12 BRT
**Tipo:** refactor
**Arquivos principais:** `lib/character-duplicate.ts`, `tests/character-duplicate-projection.test.ts`, `CHANGELOG.md`.

- Separadas projeÃ§Ãµes de traÃ§os, disciplinas, poderes, danos e seleÃ§Ã£o de predador em funÃ§Ãµes pequenas; reduzidos callbacks aninhados e centralizada allowlist de poderes/defaults. Mantidos campos permitidos, versÃ£o aplicada, remoÃ§Ã£o de dados privados e isolamento por clone; grupo regex sem captura desnecessÃ¡ria.
- ValidaÃ§Ã£o direcionada: 3 arquivos/24 testes aprovados, TypeScript e lint dos arquivos tocados sem erros. IncluÃ­dos casos de conteÃºdo privado, tipos invÃ¡lidos, defaults, campos dinÃ¢micos e ausÃªncia de referÃªncias compartilhadas. RelatÃ³rio/IDs SonarQube nÃ£o disponÃ­veis localmente, solicitados ao usuÃ¡rio; nÃ£o alegada anÃ¡lise Sonar ou resoluÃ§Ã£o de todos os seus achados.

## [2026-10-13] â€” CorreÃ§Ã£o das cadeias vulnerÃ¡veis da CLI Vercel

**HorÃ¡rio:** 02:07 BRT
**Tipo:** fix | chore | docs
**Arquivos principais:** `package.json`, `pnpm-lock.yaml`, `package-lock.json`, `README.md`, `CHANGELOG.md`; evidÃªncias locais em .codex, fora do commit.

- Auditoria identificou as cadeias vulnerÃ¡veis na CLI vercel, nÃ£o referenciada por scripts/imports do projeto. Removida essa dependÃªncia desnecessÃ¡ria e sincronizadas as Ã¡rvores/lockfiles pnpm e npm sem overrides forÃ§ados nem alteraÃ§Ã£o das outras dependÃªncias diretas nesta rodada. @vercel/analytics preservado; documentaÃ§Ã£o explica que eventual CLI de deploy local deve ser configurada separadamente e auditada.
- pnpm audit e npm audit atuais sem vulnerabilidades em qualquer severidade. Gate alto/crÃ­tico da auditoria resolvido; nÃ£o Ã© garantia absoluta de seguranÃ§a nem conclusÃ£o das funcionalidades pendentes.
- ReinstalaÃ§Ã£o pnpm com scripts desabilitados; apÃ³s bloqueio de acesso a node_modules, repetida com permissÃ£o ampliada. ValidaÃ§Ã£o: 27 arquivos/344 testes aprovados, TypeScript/build aprovados, lint zero erros/seis avisos, diff-check e scan de segredos direcionados sem achados. Nenhum reset, banco externo ou commit executado; .codex segue ignorada.

## [2026-10-13] â€” RevalidaÃ§Ã£o do candidato a commit

**HorÃ¡rio:** 02:01 BRT
**Tipo:** docs
**Arquivos principais:** `CHANGELOG.md`; review/tasks/metadados locais da SPEC, fora do commit conforme regra .codex.

- Reaplicada revisÃ£o prÃ©-commit ao workspace: 27 arquivos/344 testes aprovados, TypeScript/lint/build aprovados (6 avisos). Auditoria pnpm atual: 43 achados (1 crÃ­tico, 20 altos, 17 moderados, 5 baixos); crÃ­tico tar ainda bloqueia junto aos altos.
- Role mestre resolvido; SQL futuro e QA desejÃ¡vel nÃ£o bloqueiam escopo dev. .codex ignorada e fora do staging; staging vazio. SeleÃ§Ã£o final deve evitar deleÃ§Ãµes .kiro e artefatos; whitespace residual em pages/api/auth/me.ts registrado. Sem alteraÃ§Ãµes de aplicaÃ§Ã£o/dependÃªncias, reset ou commit nesta rodada.

## [2026-10-13] â€” Contexto das alteraÃ§Ãµes de dependÃªncias

**HorÃ¡rio:** 01:58 BRT
**Tipo:** docs
**Arquivos principais:** `CHANGELOG.md`; contexto de alteraÃ§Ãµes existentes em `package.json` e lockfiles.

- Motivo confirmado pelo usuÃ¡rio para alteraÃ§Ãµes de shadcn/Vercel: erros de build motivaram a mudanÃ§a de versÃµes. NÃ£o realizadas novas alteraÃ§Ãµes de dependÃªncias nesta confirmaÃ§Ã£o; build jÃ¡ aprovado apÃ³s remoÃ§Ã£o do import CSS incompatÃ­vel.
- AWS SDK foi adicionado para uma tentativa de integraÃ§Ã£o de banco posteriormente nÃ£o continuada. DependÃªncias S3 presentes nÃ£o representam integraÃ§Ã£o PostgreSQL entregue; planejamento de persistÃªncia externa permanece no backlog. NÃ£o alegada implementaÃ§Ã£o operacional nem removidos pacotes nesta rodada.
- .codex Ã© ignorada apenas no versionamento Git; arquivos continuam disponÃ­veis localmente para leitura, planejamento e revisÃ£o. A regra nÃ£o exclui a pasta do trabalho do agente nem apaga seu conteÃºdo.

## [2026-10-13] â€” ExclusÃ£o da pasta local .codex do commit

**HorÃ¡rio:** 01:52 BRT
**Tipo:** chore | docs
**Arquivos principais:** `.gitignore`, `AGENTS.md`, `CHANGELOG.md`.

- Pasta .codex ignorada e retirada do staging, por decisÃ£o do usuÃ¡rio. Renomes associados a .kiro tambÃ©m retirados do staging para nÃ£o incluir exclusÃµes acidentais. Arquivos locais preservados; nenhuma alteraÃ§Ã£o de histÃ³rico ou commit executada.
- Regra registrada no AGENTS para futuras seleÃ§Ãµes de arquivos; documentaÃ§Ã£o local da revisÃ£o nÃ£o serÃ¡ adicionada ao commit.

## [2026-10-13] â€” QA visual definido como desejÃ¡vel

**HorÃ¡rio:** 01:51 BRT
**Tipo:** docs
**Arquivos principais:** `AGENTS.md`, `.codex/backlog/qa-visual-responsividade.md`, `.codex/backlog/backlog-mestre.md`, requirements/design/tasks/metadados/review da SPEC de fichas V5, `.codex/specs/character/tasks.md`, `CHANGELOG.md`.

- Registrada decisÃ£o do usuÃ¡rio: QA manual visual/acessibilidade/responsividade posterior e desejÃ¡vel, sem obrigatoriedade para commit atual. Planejamento transferido ao backlog e gate documental atualizado, sem alegar QA executado.
- SeguranÃ§a/autorizaÃ§Ã£o, validaÃ§Ãµes automatizadas e correÃ§Ã£o de vulnerabilidades crÃ­ticas/altas continuam obrigatÃ³rias. MudanÃ§a exclusivamente documental; nenhum teste visual ou alteraÃ§Ã£o de aplicaÃ§Ã£o realizada.

## [2026-10-13] â€” IntegraÃ§Ã£o PostgreSQL adiada para backlog

**HorÃ¡rio:** 01:45 BRT
**Tipo:** docs
**Arquivos principais:** `AGENTS.md`, `.codex/backlog/integracao-postgresql.md`, `.codex/backlog/backlog-mestre.md`, requirements/design/tasks/metadados/review da SPEC de fichas V5, `.codex/specs/character/tasks.md`, `CHANGELOG.md`.

- Registrada decisÃ£o do usuÃ¡rio: dev somente em memÃ³ria; conexÃ£o/integraÃ§Ã£o operacional PostgreSQL e testes reais passam ao backlog, fora do gate dev atual. Schema/caminhos SQL existentes nÃ£o sÃ£o declarados prontos para produÃ§Ã£o; SQL nÃ£o foi testado nesta rodada.
- Reclassificado achado alto de indisponibilidade SQL como escopo futuro, sem dispensar vulnerabilidades de dependÃªncias, QA ou demais critÃ©rios atuais. Nenhum reset, conexÃ£o externa ou alteraÃ§Ã£o de aplicaÃ§Ã£o realizada.

## [2026-10-13] â€” RestauraÃ§Ã£o do papel de Narrador

**HorÃ¡rio:** 01:43 BRT
**Tipo:** fix | docs
**Arquivos principais:** `lib/campaigns.ts`, `tests/campaign-master-role.test.ts`, review/tasks/metadados da SPEC de fichas V5, `CHANGELOG.md`.

- Revertida troca indevida de mestre por modelo.md no claim Auth0 de isMaster; preservadas permissÃµes por campanha e identificadores. Nenhuma substituiÃ§Ã£o global de mensagens ou labels realizada.
- Sete testes especÃ­ficos de claims aprovados; TypeScript e lint direcionado sem erros. Achado alto do role marcado resolvido na revisÃ£o; demais bloqueios de auditoria/SQL/QA permanecem.

## [2026-10-13] â€” Nova revisÃ£o prÃ©-commit

**HorÃ¡rio:** 01:35 BRT
**Tipo:** docs
**Arquivos principais:** review/tasks/metadados da SPEC de fichas V5, `.codex/specs/character/tasks.md`, `CHANGELOG.md`.

- Reaplicada skill pre-commit-review com diff staged/unstaged, histÃ³rico e arquivos novos. 26 arquivos/337 testes aprovados, TypeScript e build aprovados, lint zero erros/seis avisos. Auditoria pnpm: 61 achados (1 crÃ­tico, 25 altos, 27 moderados, 8 baixos), distinta da auditoria npm histÃ³rica.
- Detectada troca indevida de role mestre por modelo.md em lib/campaigns.ts, alÃ©m de mensagens/UI afetadas; registrada correÃ§Ã£o necessÃ¡ria, sem alterar aplicaÃ§Ã£o nesta revisÃ£o. Mantidos bloqueios SQL/QA/itens e apontada cobertura incompleta no changelog de configuraÃ§Ãµes/dependÃªncias preexistentes. Index/conjunto final ainda precisa seleÃ§Ã£o/revisÃ£o.
- Scan direcionado de segredos sem achados; somente env de exemplo rastreado. Diff-check geral identifica whitespace anterior; nenhum reset, banco externo ou commit executado. Veredito: nÃ£o aprovar commit.

## [2026-10-13] â€” Reset obrigatÃ³rio restrito ao provider em memÃ³ria

**HorÃ¡rio:** 01:30 BRT
**Tipo:** docs
**Arquivos principais:** `AGENTS.md`, `.codex/specs/README.md`, `.codex/specs/_template/tasks.md`, requirements/design/tasks/review de fichas V5, `.codex/specs/character/design.md`, `CHANGELOG.md`.

- Esclarecida decisÃ£o do usuÃ¡rio: reset Ãºnico ao iniciar implementaÃ§Ã£o de SPEC aplica-se somente Ã  memÃ³ria, nÃ£o a PostgreSQL persistente. Modelo/seeds/integridade documentados nesse escopo; nenhuma limpeza nesta atualizaÃ§Ã£o.
- Schema SQL Ã© referÃªncia de paridade. AlteraÃ§Ãµes externas exigem tarefa/autorizaÃ§Ã£o especÃ­fica e proteÃ§Ã£o de dados; vedaÃ§Ã£o de backfill para memÃ³ria nÃ£o dispensa preservaÃ§Ã£o de dados persistentes. IntegraÃ§Ã£o SQL permanece separada e pendente, sem autorizar reset automÃ¡tico. DocumentaÃ§Ã£o sincronizada e diff-check direcionado validado; sem mudanÃ§as de aplicaÃ§Ã£o.

## [2026-10-13] â€” RemoÃ§Ã£o do import CSS incompatÃ­vel

**HorÃ¡rio:** 01:28 BRT
**Tipo:** fix | docs
**Arquivos principais:** `app/globals.css`, tasks/metadados/review da SPEC de fichas V5, `CHANGELOG.md`.

- Removido import inexistente shadcn/tailwind.css; mantidos Tailwind, tw-animate-css e tokens/tema/variante dark locais sem reinstalar dependÃªncias. Nenhuma alteraÃ§Ã£o no provider de banco.
- Build e TypeScript aprovados, lint zero erros/seis avisos, diff-check aprovado. QA visual nÃ£o executado; auditoria/SQL/QA continuam bloqueando commit. Falha anterior de build resolvida nesta rodada.

## [2026-10-13] â€” AtualizaÃ§Ã£o do provider de personagens em memÃ³ria

**HorÃ¡rio:** 01:23 BRT
**Tipo:** fix | docs
**Arquivos principais:** `lib/dev-db.ts`, `tests/dev-db-schema.test.ts`, `tests/awake-route.test.ts`, `tests/chronicle-nights.test.ts`, design/tasks/metadados/review da SPEC de fichas V5, `CHANGELOG.md`.

- Alinhados defaults de revisÃ£o/estado/XP ao schema SQL; seeds passam a conter estado de sessÃ£o canÃ´nico. Leitura projeta danos e recursos/XP persistidos sem expor referÃªncias JSON mutÃ¡veis; entrada tambÃ©m clonada. Removido helper obsoleto de atualizaÃ§Ã£o escalar sem callers.
- Verificadas referÃªncias de campanha/ficha na criaÃ§Ã£o de personagens, itens e ledger. ExclusÃ£o respeita proprietÃ¡rio, cascade de itens/ledger/comandos e bloqueio por histÃ³rico Awake. Providers globais separados permanecem; nÃ£o alegada equivalÃªncia completa de todos os mÃ³dulos ou integraÃ§Ã£o PostgreSQL.
- ValidaÃ§Ã£o: 26 arquivos/337 testes aprovados; TypeScript e lint sem erros (6 avisos); diff-check/scan direcionado sem achados. Build bloqueado por import shadcn/tailwind.css; audit npm 40 achados (1 crÃ­tico/36 altos). DATABASE_URL ausente; nenhum novo reset, DDL ou alteraÃ§Ã£o em produÃ§Ã£o. RevisÃ£o mantÃ©m commit bloqueado.

## [2026-10-13] â€” VerificaÃ§Ã£o dos erros registrados no backlog

**HorÃ¡rio:** 01:14 BRT
**Tipo:** docs
**Arquivos principais:** `.codex/backlog/erros-a-validar`, `CHANGELOG.md`.

- Classificados erro PostgreSQL 42P18 histÃ³rico e seis avisos ESLint; blocos duplicados nÃ£o contados como achados distintos. Consulta antiga de recursos nÃ£o existe no cÃ³digo atual; endpoint legado bloqueado e novo fluxo utiliza casts JSON explÃ­citos. ValidaÃ§Ã£o PostgreSQL ainda pendente, sem alegar correÃ§Ã£o reproduzida nesse provider.
- Reexecutado lint direcionado: zero erros/seis avisos. Testes direcionados de recursos: 2 arquivos/35 casos aprovados, com aviso de encerramento Vite. Registradas recomendaÃ§Ãµes de fallback estÃ¡vel para useMemo e separaÃ§Ã£o de exports de desenvolvimento, sem alteraÃ§Ã£o de aplicaÃ§Ã£o nesta rodada.

## [2026-10-13] â€” RevalidaÃ§Ã£o das pendÃªncias de fichas V5

**HorÃ¡rio:** 00:56 BRT
**Tipo:** docs
**Arquivos principais:** `.codex/specs/vtm-v5-fichas-e-inicio-de-noite/review.md`, `tasks.md`, `tasks.meta.json`, `CHANGELOG.md`.

- Reexecutados tipos, lint e testes: TypeScript aprovado, zero erros/seis avisos de lint, 25 arquivos/332 testes aprovados. Auditoria na Ã¡rvore modificada do workspace: 40 achados (1 baixo, 2 moderados, 36 altos, 1 crÃ­tico em tar). NÃ£o alteradas dependÃªncias nesta revalidaÃ§Ã£o.
- Build reexecutado e reprovado: import `shadcn/tailwind.css` nÃ£o existe na versÃ£o instalada no workspace; regressÃ£o registrada como bloqueio, sem alteraÃ§Ã£o automÃ¡tica de estilos/dependÃªncias.
- Verificada configuraÃ§Ã£o efetiva sem revelar valores: DATABASE_URL ainda ausente nos arquivos Next carregÃ¡veis/processo; solicitada localizaÃ§Ã£o e confirmaÃ§Ã£o de banco exclusivo dev/test. Nenhum banco externo acessado, resetado ou alterado. IntegraÃ§Ã£o PostgreSQL permanece bloqueada.
- ReferÃªncia de clÃ£s agora disponÃ­vel em `.codex/specs/vtm-v5-cla/`; corrigidos bloqueios documentais de arquivo ausente sem afirmar catÃ¡logo implementado/conferido. PendÃªncias de ingresso/idempotÃªncia de itens e QA mantidas. RevisÃ£o nÃ£o aprova commit.

## [2026-10-12] â€” ImplementaÃ§Ã£o parcial de fichas V5 e inÃ­cio de noite

**HorÃ¡rio:** 23:42 BRT
**Tipo:** feat | fix | chore | docs
**Arquivos principais:** `lib/character-commands.ts`, `lib/character-xp.ts`, `lib/character-specialties.ts`, `lib/character-resources.ts`, `lib/character-rolls.ts`, `lib/chronicle-nights.ts`, `lib/vtm-v5/session-state.ts`, `lib/vtm-v5/specialties.ts`, `lib/vtm-v5/dice-provider.ts`, `lib/vtm-v5/dice-evaluator.ts`, `lib/db.ts`, `lib/dev-db.ts`, `lib/characters.ts`, `lib/auth/authorization.ts`, rotas de personagens/campanhas/posses, formulÃ¡rio/resumo de personagens, `components/master-panel.tsx`, componentes de especialidades/recursos/rolagens/Awake, `package.json`, `package-lock.json`, testes e specs de fichas/predaÃ§Ã£o.

- Implementados concessÃµes e compra de especialidades por 3 XP com aprovaÃ§Ã£o, XP incremental por Narrador (individual/lote), recursos canÃ´nicos com danos separados e comandos auditÃ¡veis com revisÃ£o, idempotÃªncia e transaÃ§Ã£o. Novas interfaces integradas Ã  ficha e campanha; revalidaÃ§Ã£o SWR apÃ³s salvar/criar/enviar evita revisÃ£o obsoleta.
- Implementados pools e resultados de dados exclusivamente no servidor, especialidade Ãºnica, dados de Fome e privacidade de rolagens. Awake valida o lote antes de sortear, aplica Rouse/Fome/torpor atomicamente e reutiliza operaÃ§Ãµes confirmadas; rollback nÃ£o conserva amostras nÃ£o confirmadas.
- Corrigidos autorizaÃ§Ã£o/origem de itens, revogaÃ§Ã£o do acesso de Narrador apÃ³s desvÃ­nculo, XP forjado no formulÃ¡rio, escrita genÃ©rica de predador/override, vazamento de pendÃªncias narrativas, ediÃ§Ã£o de ficha aprovada sem revisÃ£o e corrida na aprovaÃ§Ã£o. Preservados danos em alteraÃ§Ãµes de mÃ¡ximos; endpoint legado de recursos nÃ£o permite bypass.
- Integrada biblioteca MIT `@dice-roller/rpg-dice-roller` 5.5.0 com gerador criptogrÃ¡fico no servidor, evitando vulnerabilidade alta da 5.5.1. Atualizado Next para 16.3.8 e consultada documentaÃ§Ã£o instalada. Auditoria atual: 42 achados (7 moderados, 33 altos, 2 crÃ­ticos), sem entrada vulnerÃ¡vel de Next ou biblioteca de dados; gate permanece bloqueado por dependÃªncias transitivas existentes.
- ValidaÃ§Ã£o: 25 arquivos/332 testes aprovados, TypeScript sem erros, lint sem erros (6 avisos), build aprovado. Scan direcionado de padrÃµes de segredos sem achados; nÃ£o equivale a garantia absoluta. IntegraÃ§Ã£o PostgreSQL descartÃ¡vel e QA visual/acessibilidade nÃ£o executadas. ReferÃªncia de clÃ£s, efeitos completos de predadores, encaminhamento de itens no ingresso e deduplicaÃ§Ã£o de criaÃ§Ã£o de itens permanecem pendentes. SPEC nÃ£o concluÃ­da e nenhum commit recomendado.

## [2026-10-12] â€” PreparaÃ§Ã£o para execuÃ§Ã£o de fichas V5/inÃ­cio de noite

**HorÃ¡rio:** 22:01 BRT
**Tipo:** chore
**Arquivos principais:** `scripts/prepare-v5-development.mjs`, `.codex/specs/vtm-v5-fichas-e-inicio-de-noite/tasks.md`, `.codex/specs/vtm-v5-fichas-e-inicio-de-noite/design.md`, `CHANGELOG.md`.

- Confirmada configuraÃ§Ã£o efetiva sem conexÃ£o externa/produÃ§Ã£o. Reset Ãºnico em processo descartÃ¡vel do provider de memÃ³ria; schema atual carregado, seeds ampliados para 8 fichas/3 campanhas, dois perfis de Narrador/jogador e casos de independÃªncia/Fome mÃ¡xima/estaca/torpor. Integridade validada.
- Nenhum banco externo, autenticaÃ§Ã£o externa ou memÃ³ria de servidor aberto apagado. Novos schemas serÃ£o aplicados por mÃ³dulo sem repetir limpeza. Task-004 iniciada apÃ³s o registro da preparaÃ§Ã£o.

## [2026-10-12] â€” Regra de itens antes do vÃ­nculo com mesa

**HorÃ¡rio:** 21:52 BRT
**Tipo:** docs
**Arquivos principais:** `.codex/specs/vtm-v5-fichas-e-inicio-de-noite/verification-items-xp.md`, `requirements.md`, `design.md` e `tasks.md` nessa pasta; `CHANGELOG.md`.

- Registrada decisÃ£o do usuÃ¡rio: itens de ficha sem mesa podem permanecer em memÃ³ria e ser encaminhados Ã  aprovaÃ§Ã£o do Narrador quando a ficha ingressar efetivamente em uma mesa.
- Reclassificados os achados ITEM-005/006: campanha nula e rascunho em memÃ³ria sÃ£o permitidos; as lacunas sÃ£o encaminhamento posterior ausente e descarte prematuro de rascunhos. Mantidas validaÃ§Ãµes de autoria/vÃ­nculo, origem jogador, estado pendente, idempotÃªncia e feedback de envio.
- AtualizaÃ§Ã£o exclusivamente documental; nenhum fluxo de aplicaÃ§Ã£o, banco ou polÃ­tica de XP alterado.

## [2026-10-12] â€” Planejamento de fichas V5 e verificaÃ§Ã£o de itens/XP

**HorÃ¡rio:** 19:24 BRT
**Tipo:** docs
**Arquivos principais:** `.codex/specs/vtm-v5-fichas-e-inicio-de-noite/spec.md`, `requirements.md`, `design.md`, `tasks.md`, `tasks.meta.json` e `verification-items-xp.md` nessa pasta; `CHANGELOG.md`.

- Criada spec baseada em `.codex/backlog/12102026`, com os cinco P0: especialidades, clÃ£s completos, aplicaÃ§Ã£o de predadores, recursos de sessÃ£o e Awake. Inclui contratos propostos, efeitos por origem, revisÃ£o concorrente, autorizaÃ§Ã£o, idempotÃªncia e testes.
- Planejadas 20 tarefas com dependÃªncias; referÃªncia de clÃ£s nÃ£o localizada e gate de seguranÃ§a explicitamente bloqueados. Nenhuma implementaÃ§Ã£o nova, reset, schema ou seed de banco externo executados para a autoria documental; preparaÃ§Ã£o Ãºnica obrigatÃ³ria permanece como tarefa futura.
- Verificados em paralelo criaÃ§Ã£o/concessÃ£o/aprovaÃ§Ã£o de itens e concessÃ£o de XP. Registradas falhas de autorizaÃ§Ã£o, origem de itens forjÃ¡vel, aprovaÃ§Ã£o/schema/provider divergentes, XP editÃ¡vel pelo proprietÃ¡rio, fontes econÃ´micas inconsistentes, risco de perda de concessÃµes concorrentes e falhas de feedback.
- ReproduÃ§Ãµes locais em memÃ³ria/handler com doubles e testes adjacentes executados: itens 21 testes, XP 16 testes, com sobreposiÃ§Ã£o. Esses testes nÃ£o cobrem integralmente os fluxos e nÃ£o constituem aprovaÃ§Ã£o. NÃ£o realizadas correÃ§Ãµes de cÃ³digo, chamadas a banco externo ou validaÃ§Ã£o visual/Auth0 real.

## [2026-10-12] â€” ContinuaÃ§Ã£o de personagens independentes e atributos secundÃ¡rios

**HorÃ¡rio:** 18:54 BRT
**Tipo:** feat
**Arquivos principais:** `lib/characters.ts`, `lib/character-duplicate.ts`, `lib/dev-db.ts`, `lib/vtm-v5/secondary-attributes.ts`, `lib/vtm-v5/predator-types/apply.ts`, `lib/predator-types.ts`, `app/api/characters/`, `app/characters/`, `components/duplicate-character-button.tsx`, `components/character-summary/`, `components/predator-types/player-predator-selector.tsx`, `tests/character-independent*.test.ts`, `tests/character-predator-removal.test.ts`, `tests/character-resource-limits.test.ts`, `tests/vtm-v5-status-route.test.ts`, `tests/vtm-v5-validation-route.test.ts`, `.codex/specs/character/`, `.codex/specs/vtm-v5-character-rules/`.

- DuplicaÃ§Ã£o de vampiros jogÃ¡veis prÃ³prios como rascunhos independentes: novo UUID, proprietÃ¡rio autenticado, recursos e escolhas mecÃ¢nicas preservados; sem dados privados, permissÃµes, sessÃµes ou histÃ³ricos. Lista agrupada por vÃ­nculo/arquivamento.
- Vitalidade mÃ¡xima, Vontade mÃ¡xima e Humanidade inicial calculadas e persistidas no backend, com fÃ³rmulas/modificadores; prÃ©via no formulÃ¡rio e mÃ¡ximos nas trilhas do resumo. EdiÃ§Ã£o nÃ£o recupera recursos nem apaga danos.
- Troca/remoÃ§Ã£o de predador desfaz o modificador anterior sem acumular efeitos nem restaurar perdas posteriores de Humanidade. RemoÃ§Ã£o exige propriedade e rascunho.
- CorreÃ§Ãµes de seguranÃ§a: validaÃ§Ã£o de entradas/UUID, propriedade na ediÃ§Ã£o, proteÃ§Ã£o de overrides do narrador, resposta ao jogador sem campos privados e limites inteiros de recursos calculados no servidor. Fichas independentes vÃ¡lidas podem ser concluÃ­das pelo proprietÃ¡rio.
- VÃ­nculo/desvÃ­nculo direto e exclusÃ£o fÃ­sica pela API bloqueados com 409 enquanto faltam polÃ­ticas de retenÃ§Ã£o/aprovaÃ§Ã£o e estado autoritativo de sessÃ£o ativa. Criar ficha jÃ¡ vinculada exige participaÃ§Ã£o prÃ©via na campanha.
- PreparaÃ§Ã£o Ãºnica em processo isolado do banco descartÃ¡vel em memÃ³ria, sem `DATABASE_URL`: reset, schema em memÃ³ria existente, seeds de 2 fichas/1 campanha e integridade validados. Nenhum banco externo ou memÃ³ria de servidor aberto foi apagado; nenhum schema PostgreSQL externo foi aplicado.
- Testes funcionais/de seguranÃ§a, TypeScript, lint e build executados. Auditoria encontrou 73 achados preexistentes nas dependÃªncias (6 crÃ­ticos, 50 altos, 17 moderados), incluindo Next.js; conclusÃ£o das tarefas bloqueada, sem recomendar commit. RevisÃ£o e limitaÃ§Ãµes em `.codex/specs/character/review.md`.

## [2026-10-12] â€” AssistÃªncia na distribuiÃ§Ã£o da ficha

**HorÃ¡rio:** 14:04 BRT
**Tipo:** feat, fix
**Arquivos principais:** `app/characters/character-form-client.tsx`, `lib/vtm-v5/creation-guidance.ts`, `lib/vtm-v5/normalize.ts`, `lib/vtm-v5/validation.ts`, `tests/vtm-v5-creation-guidance.test.ts`

- IncluÃ­das instruÃ§Ãµes contextuais e contadores de pontos em atributos, habilidades, disciplinas, recursos, convicÃ§Ãµes, vantagens e defeitos.
- Adicionados perfis rÃ¡pidos de habilidades com bloqueio de nÃ­veis incompatÃ­veis e proteÃ§Ã£o contra excesso em atributos e disciplinas.
- Corrigida a validaÃ§Ã£o para contabilizar os nÃ­veis reais de vantagens e defeitos, em vez da quantidade de registros.

---

## [2026-10-12] â€” Tipos de ficha por perfil

**HorÃ¡rio:** 13:52 BRT
**Tipo:** fix
**Arquivos principais:** `app/create-characters/page.tsx`, `app/characters/character-form-client.tsx`, `app/api/characters/route.ts`, `lib/vtm-v5/types.ts`, `tests/character-type-access-route.test.ts`

- Limitada a criaÃ§Ã£o do jogador aos tipos Vampiro e Retentor ou carniÃ§al.
- Mantidos NPC humano e NPC vampiro somente para Mestres, com proteÃ§Ã£o adicional na API contra requisiÃ§Ãµes manipuladas.
- Adicionados seis cenÃ¡rios automatizados para validar as permissÃµes de criaÃ§Ã£o por perfil.

---

## [2026-10-12] â€” HidrataÃ§Ã£o do estado de autenticaÃ§Ã£o

**HorÃ¡rio:** 13:45 BRT
**Tipo:** fix
**Arquivos principais:** `components/ui/useAppUser.tsx`

- Mantido o mesmo estado inicial de carregamento no servidor e na primeira renderizaÃ§Ã£o do navegador durante o bypass de autenticaÃ§Ã£o local.
- Tornada incondicional a chamada ao hook do Auth0, eliminando a violaÃ§Ã£o das regras de hooks.

---

## [2026-10-12] â€” Spec de tipos de predaÃ§Ã£o V5

**HorÃ¡rio:** 13:35 BRT
**Tipo:** docs
**Arquivos principais:** `.kiro/specs/vtm-v5-predator-type/`

- Definidos requisitos, arquitetura, persistÃªncia, APIs, seguranÃ§a e testes para os 28 tipos de predaÃ§Ã£o referenciados.
- Separada a entrega entre pacote de visÃ£o do jogador e pacote de visÃ£o do Mestre sobre um nÃºcleo compartilhado.
- Planejada a implementaÃ§Ã£o em 16 tarefas com dependÃªncias, critÃ©rios de aceitaÃ§Ã£o e validaÃ§Ãµes prÃ³prias.

---

## [2026-10-12] â€” FormulÃ¡rios V5, NPCs e ledger auditÃ¡vel

**HorÃ¡rio:** 13:25 BRT
**Tipo:** feat, fix, docs
**Arquivos principais:** `app/characters/character-form-client.tsx`, `app/api/characters/`, `lib/characters.ts`, `lib/db.ts`, `lib/dev-db.ts`, `lib/vtm-v5/`, `tests/`, `.kiro/specs/vtm-v5-character-rules/tasks.md`

- Integrados tipo de ficha, perfil de criaÃ§Ã£o, valores derivados, relatÃ³rio mecÃ¢nico e envio para revisÃ£o ao formulÃ¡rio.
- Adicionados fluxos rÃ¡pidos para NPC humano, NPC vampiro, retentor e carniÃ§al usando presets do domÃ­nio.
- Criado ledger persistente de ajustes iniciais, validaÃ§Ãµes e mudanÃ§as de status com origem, autor e timestamp.
- Finalizadas as onze tarefas da spec; 20 testes, TypeScript e build aprovados, com lint sem erros.

---

## [2026-10-12] â€” PersistÃªncia, validaÃ§Ã£o e workflow de fichas V5

**HorÃ¡rio:** 13:14 BRT
**Tipo:** feat, fix, chore, docs
**Arquivos principais:** `lib/db.ts`, `lib/dev-db.ts`, `lib/characters.ts`, `lib/vtm-v5/validation.ts`, `app/api/characters/[id]/validate/route.ts`, `app/api/characters/[id]/status/route.ts`, `tests/`, `vitest.config.ts`, `.kiro/specs/vtm-v5-character-rules/tasks.md`

- ConcluÃ­da a migraÃ§Ã£o retrocompatÃ­vel dos metadados comuns de fichas no PostgreSQL e no banco em memÃ³ria.
- Cobertas autenticaÃ§Ã£o, autorizaÃ§Ã£o e persistÃªncia do relatÃ³rio na API de validaÃ§Ã£o de fichas.
- Validado o workflow de submissÃ£o, aprovaÃ§Ã£o, devoluÃ§Ã£o, arquivamento e desativaÃ§Ã£o, impedindo aprovaÃ§Ã£o de fichas invÃ¡lidas.
- Configurado o alias `@/` no Vitest para permitir testes diretos dos Route Handlers do Next.js.
- Consolidado no plano o status individual das onze tarefas da entrega.

---

## [2026-10-12] â€” Modelo de planejamento para novas tarefas

**HorÃ¡rio:** 01:55 BRT
**Tipo:** docs, chore
**Arquivos principais:** `AGENTS.md`, `.kiro/specs/README.md`, `.kiro/specs/_template/`

- Formalizado o roteiro do agente desde descoberta e requisitos atÃ© validaÃ§Ã£o, revisÃ£o e entrega.
- Criados modelos reutilizÃ¡veis para requisitos, design tÃ©cnico, tarefas rastreÃ¡veis e metadados.
- Vinculado o processo Ã s regras do repositÃ³rio para orientar futuras funcionalidades.

---

## [2026-10-12] â€” CalendÃ¡rios narrativos

**HorÃ¡rio:** 00:49 BRT
**Tipo:** feat
**Arquivos principais:** `app/api/campaign-event-calendar/status/route.ts`, `app/api/campaign-events/route.ts`, `components/campaign-calendar/`, `lib/db.ts`, `lib/types/campaign-event.ts`

- Adicionada escolha entre calendÃ¡rio real, data fictÃ­cia livre e calendÃ¡rio personalizado por mesa.
- A data fictÃ­cia livre usa dias da semana e meses reais, permitindo combinaÃ§Ãµes narrativas e qualquer ano.
- O mestre pode definir nomes e ordem dos dias da semana e meses do cenÃ¡rio.
- Eventos fictÃ­cios usam ano narrativo, aparecem formatados sem vÃ­nculo com datas reais e mantÃªm ordenaÃ§Ã£o prÃ³pria.
- Preservada compatibilidade com eventos existentes no calendÃ¡rio real e adicionada migraÃ§Ã£o automÃ¡tica das tabelas.
- Filtros de ano e mÃªs sÃ£o exibidos apenas quando a mesa possui mais de 20 eventos cadastrados.

---

## [2026-10-12] â€” OrdenaÃ§Ã£o cronolÃ³gica dos eventos

**HorÃ¡rio:** 00:39 BRT
**Tipo:** fix
**Arquivos principais:** `components/campaign-calendar/campaign-event-calendar.tsx`, `lib/db.ts`, `lib/types/campaign-event.ts`, `tests/campaign-calendar.integration.test.ts`

- Eventos do calendÃ¡rio agora sÃ£o exibidos em ordem crescente de data e horÃ¡rio.
- Eventos sem horÃ¡rio aparecem apÃ³s os eventos com horÃ¡rio no mesmo dia.
- Adicionado teste de integraÃ§Ã£o para garantir a ordem cronolÃ³gica.

---

## [2026-10-12] â€” CalendÃ¡rios de campanha e mesa virtual

**HorÃ¡rio:** 00:30 BRT
**Tipo:** feat, fix, docs
**Arquivos principais:** `app/api/campaign-events/route.ts`, `app/api/livekit/room/route.ts`, `app/campaigns/new/page.tsx`, `app/campaigns/[id]/page.tsx`, `components/campaign-calendar/`, `components/livekit/`, `lib/db.ts`, `lib/livekit.ts`

- Implementados calendÃ¡rio anual de eventos, CRUD, visibilidade por participante e toggles persistentes dos calendÃ¡rios.
- Adicionados checkbox e instruÃ§Ãµes do calendÃ¡rio de marcaÃ§Ã£o na criaÃ§Ã£o de mesas.
- Integrada sala virtual LiveKit com token gerado no servidor e permissÃ£o de host para o mestre.
- Adicionados testes de integraÃ§Ã£o para toggles, CRUD de eventos e persistÃªncia da sala virtual.
- Build, TypeScript e lint validados; criado Ã­ndice de banco para consultas de eventos por mesa e data.
- Documentadas as variÃ¡veis de ambiente e atualizados os status do plano de implementaÃ§Ã£o.

---

## [2026-10-11] â€” CorreÃ§Ã£o da ediÃ§Ã£o de personagens

**HorÃ¡rio:** 23:39 BRT
**Tipo:** fix
**Arquivos principais:** `app/characters/page.tsx`, `app/characters/[id]/page.tsx`, `app/characters/[id]/summary/page.tsx`, `app/characters/[id]/edit/page.tsx`, `app/characters/character-form-client.tsx`

- Corrigida a leitura assÃ­ncrona do parÃ¢metro `id` na rota dinÃ¢mica de ediÃ§Ã£o para recuperar os dados da ficha.
- Corrigidos os links da listagem, da ficha e do resumo para usarem o `id` jÃ¡ resolvido e abrirem a rota especÃ­fica de ediÃ§Ã£o.
- Corrigida a recuperaÃ§Ã£o do nome no resumo e o salvamento automÃ¡tico para nÃ£o substituir o nome ao trocar de aba.
- O resumo da ficha agora lista todos os poderes escolhidos em cada disciplina e seus detalhes preenchidos.
- Impedido que o modo de ediÃ§Ã£o crie outro personagem ou salve campos vazios antes do carregamento da ficha.

---

## [2026-10-10] â€” RefatoraÃ§Ã£o e correÃ§Ãµes de autenticaÃ§Ã£o

**HorÃ¡rio:** 19:45 BRT
**Tipo:** refactor, fix, chore
**Arquivos principais:** `app/characters/character-form-client.tsx`, `app/page.tsx`, `pages/api/auth/[...auth0].ts`, `.gitignore`

- **Task 3 (Refactor form state):** Convertidas entradas de identidade (nome, conceito, clÃ£, predador, geraÃ§Ã£o, sire) e histÃ³rico para controlled React inputs (useState). Removido DOM-assignment prefill em favor de controlled defaultValue.
- **Task 3 cont:** Adicionadas states para idade verdadeira, idade aparente, dados de vida, dados de morte, histÃ³rico e notas. Todos sincronizados com saveDraft.
- **Auth fix:** Restaurado handler Auth0 (`pages/api/auth/[...auth0].ts`) que estava faltando. Corrigido link de login em `app/page.tsx` para apontar a `/api/auth/login`.
- **Cleanup:** Removidos arquivos `.idea/` do repositÃ³rio. Adicionado `.idea/` ao `.gitignore` para evitar commits de IDEs.
- **Revert:** Revertido `next-env.d.ts` para estado canÃ´nico (artefato auto-gerado Next.js).
- **Pre-commit review:** Executada revisÃ£o de seguranÃ§a antes de commit; nenhum problema crÃ­tico encontrado apÃ³s correÃ§Ãµes.

---

## [2026-10-04] â€” Janela de horÃ¡rio e mÃºltiplas sugestÃµes

**HorÃ¡rio:** 09:00 BRT
**Tipo:** feat
**Arquivos principais:** `components/date-availability-calendar.tsx`, `app/api/campaign-availability/route.ts`, `lib/availability.ts`, `lib/db.ts`

- Mestre pode definir o horÃ¡rio previsto de inÃ­cio e fim da sessÃ£o.
- Jogadores visualizam a janela definida ao indicar disponibilidade no calendÃ¡rio mensal.
- Mestre pode sugerir vÃ¡rias datas no mesmo mÃªs, alternando cada sugestÃ£o individualmente.

## Tipos de entrada

| Tipo | Quando usar |
|------|-------------|
| `feat` | Nova funcionalidade ou pÃ¡gina |
| `fix` | CorreÃ§Ã£o de bug ou comportamento incorreto |
| `refactor` | ReestruturaÃ§Ã£o de cÃ³digo sem mudanÃ§a de comportamento |
| `style` | Ajustes visuais, CSS, tokens de tema |
| `chore` | ConfiguraÃ§Ã£o, dependÃªncias, scripts, infraestrutura |
| `docs` | DocumentaÃ§Ã£o, AGENTS.md, design-system, changelog |

---

## [2026-10-04] â€” Detalhes e lembretes de mesas

**HorÃ¡rio:** 09:30 BRT
**Tipo:** feat
**Arquivos principais:** `app/campaigns/[id]/page.tsx`, `components/master-panel.tsx`

- O gerenciamento de cada mesa agora abre em uma pÃ¡gina dedicada com calendÃ¡rio, horÃ¡rio e gestÃ£o de personagens.
- O dropdown expansÃ­vel foi removido da listagem principal de campanhas.
- O painel do mestre ganhou um resumo das datas sugeridas e confirmaÃ§Ãµes dos jogadores.

## [2026-09-18] â€” SessÃ£o inicial de estruturaÃ§Ã£o

**HorÃ¡rio:** 15:46 BRT
**Tipo:** docs | chore

- CriaÃ§Ã£o da skill `pre-commit-review` em `.agents/skills/pre-commit-review/SKILL.md`
  - Skill que atua como engenheiro sÃªnior revisando mudanÃ§as antes de cada commit
  - Detecta problemas crÃ­ticos, altos, mÃ©dios e baixos com soluÃ§Ãµes concretas
- CriaÃ§Ã£o de `CHANGELOG.md` para rastrear evoluÃ§Ãµes do projeto
- CriaÃ§Ã£o de `UI-GUIDE.md` com direcionamento de layout, tema e padrÃµes visuais para o agente

---

## [2026-09-18] â€” AutorizaÃ§Ã£o e rotas de personagens

**HorÃ¡rio:** ~15:00 BRT
**Tipo:** feat | refactor
**Arquivos principais:** `app/api/characters/route.ts`, `app/api/possessions/route.ts`, `app/create-characters/page.tsx`, `lib/auth/authorization.ts`

- AdiÃ§Ã£o de camada de autorizaÃ§Ã£o em `lib/auth/authorization.ts`
- RefatoraÃ§Ã£o das rotas de API de personagens e posses para validar acesso por usuÃ¡rio
- AtualizaÃ§Ã£o da pÃ¡gina de criaÃ§Ã£o de personagens
- RemoÃ§Ã£o de `CLAUDE.md` (substituÃ­do por `AGENTS.md`)

---

## [2026-09-18] â€” Infraestrutura de banco de dados

**Commit:** `9a0f86d`
**Tipo:** feat | chore
**Arquivos principais:** `lib/db.ts`, `app/api/migrate/route.ts`

- ImplementaÃ§Ã£o de suporte a PostgreSQL via Drizzle ORM + `pg`
- Provider em memÃ³ria para desenvolvimento local sem banco configurado
- Rota `/api/migrate` para executar migrations

---

## SessÃµes anteriores (resumo)

| Data | Commit | Resumo |
|------|--------|--------|
| Anterior | `cc294bc` | Merge com branch main remota |
| Anterior | `e9dd728` | ConfiguraÃ§Ã£o de workflow Neon |
| Anterior | `d89ab6a` | AtualizaÃ§Ã£o de `page.tsx` |
| Anterior | `2c4db7a` | AtualizaÃ§Ã£o de `globals.css` |
| Anterior | `8b879f7` | Deploy inicial |

## [2026-09-18] â€” PÃ¡gina de resumo da ficha de personagem

**HorÃ¡rio:** 17:30 BRT
**Tipo:** feat
**Arquivos principais:** 
- `app/api/characters/resources/route.ts`
- `app/characters/[id]/page.tsx`
- `app/characters/[id]/summary/page.tsx`
- `app/characters/[id]/character-summary-client.tsx`
- `components/character-summary/summary-header.tsx`
- `components/character-summary/summary-attributes.tsx`
- `components/character-summary/summary-skills.tsx`
- `components/character-summary/summary-disciplines.tsx`
- `components/character-summary/summary-resources.tsx`
- `components/character-summary/character-summary.tsx`
- `app/characters/page.tsx`

- ImplementaÃ§Ã£o da pÃ¡gina de resumo da ficha com visualizaÃ§Ã£o inicial de dados
- Componentes para exibiÃ§Ã£o de: identificaÃ§Ã£o, atributos, habilidades, disciplinas e recursos
- EdiÃ§Ã£o de recursos (humanidade, vontade, vitalidade, fome) com sincronizaÃ§Ã£o em tempo real
- API endpoint `/api/characters/resources` para atualizaÃ§Ã£o de recursos
- NavegaÃ§Ã£o entre resumo e ficha completa
- ValidaÃ§Ã£o de UUID, limites de recursos e autorizaÃ§Ã£o melhoradas
- Build testado e funcionando

---
## [2026-09-18] â€” Ficha de teste totalmente preenchida

**HorÃ¡rio:** 17:45 BRT
**Tipo:** chore
**Arquivos principais:** `lib/dev-db.ts`

- CriaÃ§Ã£o de ficha de teste com todos os campos preenchidos:
  - Atributos: 2 pontos em forÃ§a, 3 em destreza, 2 em vigor, 4 em carisma, 3 em manipulaÃ§Ã£o, 2 em compostura, 3 em inteligÃªncia, 2 em raciocÃ­nio, 3 em determinaÃ§Ã£o
  - Disciplinas: PresenÃ§a (nÃ­vel 3), OfuscaÃ§Ã£o (nÃ­vel 2) com efeitos e dice pools
  - Habilidades: Todas as categorias (fÃ­sicas, sociais, intelectuais) com valores atribuÃ­dos
  - Recursos: Humanidade (7), Vontade (8), Vitalidade (6), Fome (2)
- AtualizaÃ§Ã£o de seed para incluir personagem completo para testes de UI

---

## [2026-09-18] â€” CorreÃ§Ã£o de recuperaÃ§Ã£o de dados de personagens

**HorÃ¡rio:** 20:00 BRT
**Tipo:** fix
**Arquivos principais:** 
- `app/characters/[id]/page.tsx`
- `app/characters/[id]/summary/page.tsx`
- `lib/characters.ts`

- CorreÃ§Ã£o de recuperaÃ§Ã£o de dados quando `character.name` Ã© `NULL` no banco
- AdiÃ§Ã£o de fallback para usar `data['nome']` caso `character.name` esteja vazio
- ConversÃ£o de strings para nÃºmeros usando `parseIntSafe` em todos os dados numÃ©ricos
- Garantia que `name` nÃ£o seja `NULL` ao recuperar personagem
- Ajuste para exibir personagens mesmo quando campos separados (`concept`, `clan`, `generation`) estÃ£o `NULL`
- Build testado e funcionando

---

## [2026-09-18] â€” PÃ¡gina de ediÃ§Ã£o de personagem e funcionalidades

**HorÃ¡rio:** 22:30 BRT
**Tipo:** feat
**Arquivos principais:** 
- `app/characters/[id]/edit/page.tsx` (novo)
- `app/api/characters/route.ts`
- `lib/characters.ts`
- `lib/dev-db.ts`

- CriaÃ§Ã£o de pÃ¡gina `/characters/[id]/edit` para ediÃ§Ã£o de personagem
- CorreÃ§Ã£o de carregamento de dados ao editar personagem (carregamento de identidade, atributos, habilidades, disciplinas, recursos)
- AdiÃ§Ã£o de funÃ§Ã£o `updateCharacterStatus` para mudar status de 'Rascunho' para 'Finalizada'
- AdiÃ§Ã£o de funÃ§Ã£o `deleteCharacter` para excluir fichas
- BotÃ£o de deletar na pÃ¡gina de ediÃ§Ã£o com confirmaÃ§Ã£o
- BotÃ£o de salvar ficha que muda status para 'Finalizada'
- Build testado e funcionando localmente

---

## 2026-10-17 22:55 BRT â€” chore
- PotÃªncia do Sangue: preparaÃ§Ã£o Ãºnica em processo de testes isolado (`scripts/prepare-v5-development.mjs`), provider/schema em memÃ³ria atual, seeds e integridade aprovados (8 fichas/3 mesas); nenhum PostgreSQL acessado.
- Validação: 3 testes de organização do catálogo passaram, TypeScript e build aprovados. Vitest encerrou com aviso de timeout de dois servidores, após informar saída 0.


---

## 2026-10-31 21:06 BRT — feat

**Arquivos principais:** `lib/character-rolls.ts`, `lib/character-roll-history.ts`, `app/api/characters/[id]/rolls/route.ts`, `components/character-summary/character-rolls.tsx`, `components/character-summary/roll-history.tsx`, `components/sheet-media-panel.tsx`, rotas de ficha/campanha/NPC/catálogos.

- Adicionado tipo de teste **Predação**, com validação de tipo cadastrado, pool da ficha, dados de Fome e identificação no histórico.
- Adicionados links de retorno contextual nas fichas, campanhas, sessão, criação/detalhe de NPC e pesquisas do Narrador.
- Falhas de upload no Vercel Blob agora mostram orientação para conferir o token do storage do ambiente.
- Validação: 69 testes focados passaram; typecheck passou. Um teste legado de referência visual falhou e parte da suíte V5 exige `DATABASE_URL` não configurada.
## [2026-11-02 02:15 BRT] - fix - Corrigir build e restringir publicação no LiveKit

**Tipo:** fix

**Arquivos principais:** `lib/db.ts`, `lib/auth/authorization.ts`, `app/api/migrate/route.ts`, `app/master/catalogo/page.tsx`, `app/master/vantagens-defeitos/page.tsx`, `components/game-session/session-workspace.tsx`, `components/livekit/livekit-room-link.tsx`, `components/livekit/livekit-room.tsx`, `lib/livekit.ts`, `app/globals.css`, `tests/db-schema-initialization.test.ts`, `tests/migrate-route.test.ts`, `tests/livekit-token.test.ts`.

- Compartilha a inicialização do schema por processo e permite nova tentativa se ela falhar, evitando repetir DDL em cada requisição.
- Valida a permissão de gerenciamento de pertence com uma consulta SQL, sem percorrer campanhas e listas inteiras.
- Retorna erro genérico na rota de migração e registra somente a classe do erro no servidor.
- Corrige os erros de tipos do workspace e do componente LiveKit; restringe a publicação a câmera e microfone no token, além de ocultar o botão de compartilhamento de tela.
- Testa a proteção da rota de migração e o escopo de publicação do token LiveKit.
- Validação: 24 testes focados, TypeScript, lint (0 erros), build e auditoria de dependências de produção aprovados.
## [2026-11-05 00:00 BRT] - fix - Limitar consultas da listagem de anotações e testes Vitest

- Arquivos: `lib/notes.ts`, `vitest.config.ts`.
- A listagem filtra acesso, campanha, busca, marcador e vínculo no PostgreSQL antes da paginação; limita candidatos carregados e exclui worktrees aninhados da descoberta padrão.
- Validação: pendente nesta alteração.

## [2026-12-01 11:41 BRT] - fix - Rótulos da área de mesas do jogador

- Arquivos principais: `components/player-campaigns/player-campaign-list.tsx`, `tests/player-campaign-ia.test.tsx`.
- Alinha o título da listagem e a descrição ao contexto do jogador, conforme a arquitetura de informação documentada; mantém rotas, filtros e autorização existentes.
- Validação: 3 testes focados aprovados e `git diff --check` aprovado.
## [2026-12-01 12:22 BRT] - docs - Mapear camadas e visões de acesso

- Arquivos: `AGENTS.md`, `codex/ARQUITETURA-INFORMACAO-DEVELOP.md` e `codex/specs/organizacao-arquitetura-informacao/`.
- A SPEC mapeia UI, adaptadores HTTP, serviços de domínio, persistência e visões público, pessoal, jogador, Narrador, sessão, catálogo e conhecimento/mídia. As tasks registram inventário e refatoração como trabalho futuro; não houve movimentação de código.
- Alinha as regras locais aos caminhos reais `codex/` e preserva a navegação já existente como entrega parcial verificada.
- Validação documental: `git diff --check` aprovado. Teste focado da alteração de rótulos aprovado nesta sessão (3 testes); QA visual não executado.
