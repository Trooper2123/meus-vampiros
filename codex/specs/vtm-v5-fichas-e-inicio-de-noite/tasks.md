# Tasks: Fichas V5 e início de noite

## Revisão de fontes — 17/10/2026
- [x] Corrigir exceção de Ofícios: Corebook p.159–160 (PDF p.161–162) permite mais especialidades do que pontos em Craft. Validador compartilhado mantém limite geral, concessões e autorização. 85 testes pertinentes aprovados (incluindo as 27 habilidades e seletor/compra/idempotência), audit sem vulnerabilidades. Correção da SPEC existente, sem novo reset ou banco externo.
- [~] Concluir conversão de especialidade de predação em ponto de habilidade zerada (Corebook p.149), com origem rastreada, reversão e validação da distribuição. Suplemento comunitário de Bully contém Lore Master/Fast Learner; não habilitados como regras oficiais. Continuação sem repetir reset. Análise e fontes: docs/regras/especialidades-v5.md.

Revisão de preparação de commit em 13/10/2026 14:29 BRT: 468 testes/34 arquivos, tipos/build aprovados, lint 0 erros/4 avisos preexistentes, audit zero e scan/diff-check sem achados. Candidato delimitado no review; nenhuma task mecânica promovida nem reset repetido. Specs/backlog/antigas exclusões e gerados fora do staging. P2 apenas planejado; PostgreSQL/QA manual posteriores.

## Status

### Reconciliação — 15/10/2026
O detalhamento abaixo preserva tarefas compostas e gates históricos. Especialidades, XP, recursos, rolagens básicas e Awake têm entrega/testes em memória; não estão bloqueados hoje apenas por SQL/QA ou auditoria antiga. SQL operacional e QA manual foram transferidos ao [backlog](../../backlog/README.md); a última regressão registrada tem 691 testes/59 arquivos e audit zero, sem nova execução nesta organização. Pendências reais continuam em itens (ingresso/idempotência), clãs/predação avançados e regras contextuais/fontes. Consultar [concluídas por recorte](../entregas-concluidas.md); não concluir esta SPEC inteira nem executar migração externa por marcação antiga. As tarefas compostas abaixo exigem revisão de aceite antes da próxima implementação, não promoção em lote.

- Estados: `[ ] pending`, `[~] in_progress`, `[!] blocked`, `[x] completed`.
- Execução iniciada em 12/10/2026. As tarefas com referências/políticas pendentes permanecem separadas das correções de segurança independentes.
- Total: 20 tarefas; 4 completed e 16 blocked. Implementação parcial não equivale a validação de integração ou aprovação de segurança.
- Preparação concluída uma única vez no provider descartável em memória; nenhum banco externo reinicializado.

## Phase 1: Preparação e dependências

- [!] **task-001 — Confirmar fontes e políticas essenciais**
  - **Description**: Conferir referências V5, nomes/IDs de habilidades, limites/exceções de especialidades, regras de fontes, aprovação independente, autoridade de recursos, datas fictícias e recuperação de falhas do adaptador de dados.
  - **Acceptance Criteria**: Decisões essenciais registradas em requirements/design; nenhum catálogo inventado.
  - **Validation**: Matriz backlog → requisitos → casos de teste; revisão das dependências.
  - **Dependencies**: none
  - **Status**: blocked — Políticas provisórias registradas; referência de clãs localizada em ../vtm-v5-cla/referencia-clas-vtm-v5.md em 13/10, ainda requer conferência mecânica e validação de exceções/fontes.
- [x] **task-002 — Confirmar ambiente descartável**
  - **Description**: Validar processo dev/test e reset exclusivamente em memória, sem PostgreSQL/autenticação/recursos externos; identificar script de preparação existente.
  - **Acceptance Criteria**: Destino identificado como exclusivamente descartável. Ambiente indefinido exige interrupção e confirmação.
  - **Validation**: Evidência sanitizada do ambiente, sem imprimir URL/credenciais completas.
  - **Dependencies**: none — validação do destino não depende das regras de clã/recursos.
  - **Status**: completed — configuração Next carregada e validada pelo script, sem DATABASE_URL/produção; exemplo não carregado. Destino exclusivamente de testes em memória.
- [x] **task-003 — Preparar banco uma única vez**
  - **Description**: Reset único exclusivamente em memória, modelo final, seeds e integridade; registrar em tasks e CHANGELOG antes de iniciar código. Não repetir por tarefa/retomada nem criar backfill em memória. Não executar limpeza externa.
  - **Acceptance Criteria**: FKs/constraints válidas; Narrador, jogadores A/B, campanhas distintas, independentes e casos especiais disponíveis; reset bem-sucedido registrado.
  - **Validation**: Integridade de entidades, isolamento e fixtures mínimas; verificar execução anterior ao retomar a spec.
  - **Dependencies**: task-002
  - **Status**: completed — `node --experimental-strip-types scripts/prepare-v5-development.mjs`, 12/10/2026 22:01 BRT: reset único bem-sucedido, schema do provider atual, 8 fichas/3 campanhas, integridade de vínculos/itens aprovada. Nenhum banco externo ou memória de servidor aberto alterado. Novos schemas serão aplicados/validados por módulo sem repetir limpeza.
- [!] **task-004 — Corrigir pré-requisitos de itens/XP**
  - **Description**: Resolver os achados de `verification-items-xp.md`: origem/autorização de itens, atribuição pelo Narrador, aprovação/schema/provider, fonte única de XP e vedação de autoatribuição/edição econômica pelo jogador. Planejar incremento, autoria, motivo e idempotência de XP.
  - **Acceptance Criteria**: Narrador autorizado atribui itens/XP à ficha de jogador; jogador não força aprovação ou XP; ausência de regressão entre memória/PostgreSQL e feedback explícito.
  - **Validation**: Novos testes específicos de 401/403, outra campanha, origin forjado, totais/saldo, concorrência, persistência e falhas de UI. Os testes adjacentes já executados não substituem essa cobertura.
  - **Decisão de itens independentes**: Permitir rascunhos em memória sem mesa; encaminhar à aprovação no ingresso efetivo da ficha, preservando autoria e conteúdo. Testar consulta vazia sem descarte, vínculo autorizado, envio pendente, retry idempotente e falha com rascunho preservado. campaignId null antes do vínculo não é defeito.
  - **Dependencies**: task-003
  - **Status**: blocked — Autorização de itens e XP, fonte de saldo e comandos auditáveis implementados; ingresso de rascunhos independentes e idempotência de itens ainda pendentes. PostgreSQL e QA de UI não validados.

## Phase 2: Especialidades

- [x] **task-005 — Domínio de especialidades e concessões**
  - **Description**: Modelar concessões gratuitas por habilidade/criação/predador; escolhas normalizadas, limites, origem e pendências.
  - **Acceptance Criteria**: Primeiro ponto gera concessão uma vez; repetição/save não duplica; opções personalizadas aguardam aprovação aplicável.
  - **Validation**: Testes de concessão, substituição, duplicatas, pontos/limites e exceções confirmadas.
  - **Dependencies**: task-003
  - **Status**: completed — Domínio puro implementado e coberto na suíte de 332 testes informada pela entrega principal. Concessões, normalização, duplicidade, custo e bônus único cobertos; exceções não confirmadas permanecem configuração explícita.
- [!] **task-006 — Compra de especialidade e aprovação**
  - **Description**: APIs/serviços transacionais de solicitação, aprovação e compra por 3 XP; proteger saldo e duplicidade.
  - **Acceptance Criteria**: Custo calculado pelo servidor, sem saldo negativo; retry não cobra duas vezes; proprietário não simula Narrador.
  - **Validation**: Integração memória/PostgreSQL, transação, 401/403, manipulação de preço/estado e dupla compra concorrente.
  - **Dependencies**: task-004, task-005
  - **Status**: blocked — Compra, concessão e aprovação implementadas em comandos com revisão/idempotência; integração PostgreSQL e gate de segurança pendentes.
- [!] **task-007 — Interface e integração de especialidades com rolagens**
  - **Description**: Escolhas por habilidade, concessões restantes, pendências e apresentação no resumo; aplicar +1 dado para uma única especialidade válida.
  - **Acceptance Criteria**: Usuário acompanha concessões/aprovação; servidor recusa bônus múltiplos ou especialidade de terceiros.
  - **Validation**: UI/acessibilidade, aplicação de bônus no motor e casos de IDOR.
  - **Dependencies**: task-006, task-014
  - **Status**: blocked — Painel de especialidades e rolagens implementado; aplicação de especialidade exige Narrador. QA manual, acessibilidade e integração PostgreSQL pendentes.

## Phase 3: Clãs

- [x] **task-008 — Catálogo versionado de clãs**
  - **Description**: Localizar/conferir `referencia-clas-vtm-v5.md`; definir fontes, disciplinas, Bane, compulsão, características e exceções Caitiff/Thin-blood; DTOs públicos/privados.
  - **Acceptance Criteria**: Conteúdo rastreável à fonte; nenhuma dica privada retornada ao jogador.
  - **Validation**: Completude, fontes, exceções e snapshot de payloads por perfil.
  - **Dependencies**: task-001, task-003
  - **Status**: completed — Catálogo versionado de sete clãs/Caitiff/sangue-fraco conforme referência local, DTO público/privado, pacote 2+1 e exceções testadas. Validação da entrega em 13/10 13:33 BRT: 468 testes/34 arquivos, tipos/build aprovados, lint 0 erros/4 avisos, audit zero, revisão/scan sem achados críticos/altos conhecidos.
- [~] **task-009 — Aplicação e UI de clãs**
  - **Description**: Seleção/substituição com efeitos por origem e validação de incompatibilidades; apresentar restrições no formulário/resumo.
  - **Acceptance Criteria**: Efeitos idempotentes e sem apagar compras por XP; exceções/privacidade respeitadas.
  - **Validation**: Domínio, integração, segurança, substituição/retry e UI.
  - **Dependencies**: task-008, task-005
  - **Status**: in_progress — Comando autorizado/revisado/idempotente, origens, restrições, traços e UI de formulário/resumo implementados/testados. Poderes/Alquimia, regras contextuais e configuração avançada seguem pendentes; QA de navegador posterior, não obrigatório.

## Phase 4: Predação completa

- [~] **task-010 — Materializar todos os efeitos de predadores**
  - **Description**: Reutilizar catálogo existente; registrar/aplicar especialidade, disciplina, vantagens, defeitos e modificadores com origem/versionamento; substituição e reversão seguras.
  - **Acceptance Criteria**: Mesma escolha não duplica efeitos; troca preserva XP, perdas/danos e ajustes posteriores; fontes/exceções validadas.
  - **Validation**: Testes parametrizados de catálogo, idempotência, efeitos alterados/consumidos e rollback transacional.
  - **Dependencies**: task-005, task-008
  - **Status**: in_progress — Concessões dos 28 tipos materializadas: disciplina, especialidade pendente, traços/alternativas e modificadores. Aplicação/reaplicação/remoção parametrizadas, preservação de XP/danos, rollback e restrições testadas. Poderes/regras contextuais e refinamento de relações narrativas ainda pendentes; ver readiness atualizado.
- [~] **task-011 — Projeções e UI de predação**
  - **Description**: Integrar bônus/pendências ao formulário/resumo, separar jogador/Narrador e exibir histórico autorizado.
  - **Acceptance Criteria**: UI reflete efeitos realmente persistidos; overrides privados não vazam nem são forjados pelo jogador.
  - **Validation**: Testes de API, segurança, fontes desabilitadas e QA visual.
  - **Dependencies**: task-010
  - **Status**: in_progress — Seletores enviam alternativas/distribuições reais, salvam rascunho antes da confirmação; orçamento/disciplinas consideram concessões persistidas e metadados protegidos. Projeções/segurança/renderização estática testadas; histórico/relatórios refinados pendentes, QA visual posterior não bloqueante.

## Phase 5: Recursos de sessão

- [!] **task-012 — Recursos e comandos concorrentes auditáveis**
  - **Description**: Modelar danos superficiais/agravados, manchas/condições, revisão e eventos; separar máximos de estado atual; permissões por campo e comandos transacionais.
  - **Acceptance Criteria**: Nenhum save recupera recursos; conflitos não sobrescrevem alterações; Humanidade/manchas exigem controle autorizado.
  - **Validation**: Regras V5 confirmadas, integridade, motivo/autoria, 401/403, valores inválidos e concorrência.
  - **Dependencies**: task-003, task-001
  - **Status**: blocked — Comandos de recursos com revisão, motivo e idempotência implementados; Humanidade/manchas restritas ao Narrador. PostgreSQL e revisão de segurança pendentes.
- [!] **task-013 — Resumo editável e sincronização**
  - **Description**: Trilhas distintas por tipo de dano, Fome, Humanidade/manchas e condições; feedback de persistência, conflito e convergência entre telas.
  - **Acceptance Criteria**: Nenhum falso sucesso; leituras convergem para mesma revisão; campos restritos não se tornam editáveis pelo jogador.
  - **Validation**: UI, teclado/leitor de tela, 390/768/1280 px e eventos/canais autorizados se utilizados.
  - **Dependencies**: task-012
  - **Status**: blocked — Resumo editável implementado; QA em 390/768/1280 px, teclado e leitor de tela pendentes.

## Phase 6: Motor de dados e Awake

- [!] **task-014 — Motor de rolagens no servidor**
  - **Description**: Integrar DiceRollService/DiceProvider de game-upgrade; avaliar dependência/versionamento; montar pools com dados autoritativos e persistir resultados.
  - **Acceptance Criteria**: Cliente não determina resultado/pool livre; especialidade válida concede no máximo +1; dados secretos protegidos.
  - **Validation**: Testes determinísticos via provider de testes, auditoria da dependência e autorização de rolagens.
  - **Dependencies**: task-001, task-003, task-005
  - **Status**: blocked — Motor/serviço e API de rolagens autoritativas implementados, com resultados secretos restritos e +1 especialidade autorizado; integração PostgreSQL e segurança pendentes.
- [!] **task-015 — Noites, estados e constraints**
  - **Description**: Persistência de chronicle_nights/night_awakenings, revisão, chave/hash idempotente, unicidade e condições com causa de torpor.
  - **Acceptance Criteria**: Uma operação concorrente por campanha e um processamento por noite/personagem; data fictícia separada da sessão real.
  - **Validation**: Constraints e FKs em banco descartável, conflitos/retries e isolamento entre campanhas.
  - **Dependencies**: task-003, task-012
  - **Status**: blocked — Schemas e provider de noites implementados; constraints, FKs e concorrência PostgreSQL ainda não executadas.
- [x] **task-016 — Elegibilidade e regras de despertar**
  - **Description**: Rouse noturno, Fome 5/torpor HUNGER, estaqueados, torpor anterior, morte final e não selecionados.
  - **Acceptance Criteria**: Nunca Fome 6; Awake não remove torpor/estaca; impedimentos explícitos e nenhum efeito em não selecionados.
  - **Validation**: Matriz 1/5/6/10, Fome 0/4/5 e condições especiais da referência Awake.
  - **Dependencies**: task-014, task-015
  - **Status**: completed — Domínio de elegibilidade e despertar implementado e coberto na suíte de 332 testes informada pela entrega principal; nunca produz Fome 6 e preserva impedimentos. Integração da persistência pertence às tarefas 015/017.
- [!] **task-017 — Serviço Awake transacional e retomável**
  - **Description**: Validar seleção completa e processar noite, dados, consequências e eventos em uma transação de lote, com rollback e retry idempotente.
  - **Acceptance Criteria**: Retry reutiliza operação confirmada; chave igual/payload diferente retorna 409; rollback não apresenta dado não confirmado como resultado existente; só Narrador da campanha executa/consulta dados privados.
  - **Validation**: Dupla submissão, workers concorrentes, falha antes/depois da gravação, 401/403, IDs de outra campanha e manipulação de resultados.
  - **Dependencies**: task-016
  - **Status**: blocked — Lote Awake atômico implementado, com idempotência e rollback. Dado não confirmado em transação revertida não é conservado; PostgreSQL real e falhas concorrentes permanecem sem validação.
- [!] **task-018 — Interface e resumo de Awake**
  - **Description**: Seleção, confirmação, progresso por ficha, impedimentos e consulta/retomada do resumo final.
  - **Acceptance Criteria**: Ação contextual do Narrador; recarregar não processa novamente; resumo não divulga informações privadas a jogadores.
  - **Validation**: Fluxo manual, API/UI, estados de erro/retomada, acessibilidade e responsividade.
  - **Dependencies**: task-017
  - **Status**: blocked — Interface de seleção e resumo implementada; confirmação, erros e retry com chave preservada disponíveis. QA manual e integração PostgreSQL pendentes.

## Phase 7: Segurança e entrega

- [!] **task-019 — Integração, regressão e gate de segurança**
  - **Description**: Testes funcionais/de segurança, tipos/lint/build, auditoria/scan e revisão de autorização/isolamento. Reavaliar dependências da auditoria anterior e falhas de itens/XP.
  - **Acceptance Criteria**: Nenhum crítico/alto relacionado conhecido; todas as validações obrigatórias aprovadas e registradas.
  - **Validation**: `npm test`, `npx tsc --noEmit`, `npm run lint`, `npm run build`, `npm audit --json`, testes 401/403/IDOR, concorrência e privacidade.
  - **Dependencies**: task-004, task-007, task-009, task-011, task-013, task-018
  - **Status**: blocked — Gate pendente: integração PostgreSQL, QA visual/acessibilidade, auditoria de dependências, scan e consolidação da revisão de segurança. A suíte de 332 testes anterior não substitui esses checks.
- [!] **task-020 — Revisão e documentação final**
  - **Description**: Executar skill pre-commit-review, comparar CHANGELOG/diff, atualizar specs/evidências e documentar riscos residuais.
  - **Acceptance Criteria**: Documentação fiel à implementação; sem sugerir commit com bloqueios; task completed somente após validações.
  - **Validation**: Checklist AGENTS e relatório de revisão; data/horário BRT, tipo e arquivos no CHANGELOG.
  - **Dependencies**: task-019
  - **Status**: blocked — Documentação e revisão pré-commit registradas em review.md; gate task-019 impede conclusão e recomendação de commit.

## Validações e bloqueios

- Execução das pendências 008–011 de clãs/predação em andamento: catálogo, efeitos por origem, APIs/UI e validações. Preparação compartilhada já concluída, sem repetir reset. Registro detalhado em ../vtm-v5-cla/tasks.md; fontes locais, sem inventar regras/poderes não documentados.

- Seletor corrigido em 13/10/2026 12:18 BRT: validador compartilhado de IDs/aliases/pontos/limites/grants, API gera diagnóstico/elegibilidade, formulário canonicaliza e substitui aliases editados. Prévia acompanha pontos locais; confirmar salva/relê/valida a ficha. 385 testes/31 arquivos, tipos/build aprovados, lint direcionado sem erros e audit pnpm zero. Renderização testada sem navegador; não concluir SPEC inteira.

- Revisão de lib/predator-types.ts implementada/validada em 13/10/2026 11:54 BRT: validação estrita, clone/store atual, autorização/status/revisão no comando, projeção de campos e ledger atômico; política atual em memória, allowlist/duplicatas de override e aprovação invalidada por configuração/override. Removido backfill automático; 364 testes/29 arquivos (12 serviços reais), tipos/build aprovados, lint zero erros/5 avisos, audit pnpm zero. SQL real no backlog; catálogo/efeitos completos e revisão staged final ainda pendentes, sem concluir SPEC inteira.

- Auditoria corrigida em 13/10/2026 02:07 BRT: removida CLI vercel sem uso nos scripts/imports, @vercel/analytics preservado, lockfiles sincronizados. pnpm/npm audit sem vulnerabilidades; 344 testes/27 arquivos, TypeScript/lint/build aprovados (6 avisos). Gate de auditoria resolvido; task-019/020 ainda dependem do escopo funcional parcial e seleção/revisão staged final, sem declarar SPEC concluída. Review atual no topo de review.md; números anteriores históricos.

- Gate atual em 13/10/2026 02:01 BRT: 27 arquivos/344 testes aprovados, TypeScript/lint/build aprovados (6 avisos). Audit pnpm 43 achados (1 crítico, 20 altos, 17 moderados, 5 baixos). Role resolvido; SQL no backlog e QA desejável não bloqueiam dev. Staging vazio e .codex ignorada; revisar seleção final sem exclusões .kiro/artefatos. Tasks 019/020 continuam blocked por auditoria e conjunto final; detalhes atuais no topo de review.md.

- QA visual/acessibilidade/responsividade é desejável, não obrigatório para o commit atual, por decisão do usuário em 13/10. Pendência posterior em ../../backlog/qa-visual-responsividade.md; referências anteriores a QA como bloqueio são históricas. Não houve QA executado; demais critérios e gates de segurança permanecem, sem conclusão automática das tarefas.

- Decisão de 13/10/2026 01:45 BRT: dev somente em memória. Implementação/conexão e validação PostgreSQL movidas para ../../backlog/integracao-postgresql.md (pending), fora dos gates atuais de tasks 004/006/012/015/017/019. Menções anteriores a SQL blocked são históricas; não equivalem a SQL aprovado. Demais critérios funcionais/segurança/QA permanecem e tasks não são automaticamente concluídas.

- Role de Narrador restaurado em 13/10/2026 01:43 BRT: isMaster verifica mestre; 7 testes específicos aprovados, tipos/lint direcionado aprovados. IDs e permissões por campanha preservados. Mensagens/labels modelo.md ainda pendência textual separada. Auditoria/SQL/QA continuam bloqueando task-019.

- Revisão pré-commit refeita em 13/10/2026 01:35 BRT: 337 testes/26 arquivos, tipos/lint/build aprovados (6 avisos). Audit pnpm: 61 achados (1 crítico, 25 altos, 27 moderados, 8 baixos). Novo achado alto em lib/campaigns.ts: role mestre substituído por modelo.md, sem contrato aprovado; mensagens/UI também afetadas. SQL/QA/itens e consistência changelog/staged seguem bloqueados. Relatório atual no topo de review.md; não promovidas tarefas a completed nem realizado commit.

- Import CSS incompatível removido em 13/10/2026 01:28 BRT: Tailwind, tw-animate-css, tokens e variante dark locais preservados. Build novamente aprovado; TypeScript/lint sem erros (6 avisos), diff-check aprovado. Nenhuma reinstalação de dependência. Resultados de build reprovado abaixo são históricos; task-019 permanece blocked pela auditoria/SQL/QA.

- Provider de desenvolvimento atualizado em 13/10/2026 01:23 BRT: defaults revisão/gameState/XP, seeds canônicos, projeção isolada de danos e recursos, referências e cascade de itens/ledger/comandos. 26 arquivos/337 testes aprovados; TypeScript e lint sem erros (6 avisos). Task-019 permanece blocked: build falha por shadcn/tailwind.css, audit 40 achados (1 crítico/36 altos), DATABASE_URL ausente e SQL/QA não executados. Nenhum novo reset ou alteração de banco externo.

- Revalidação em 13/10/2026 00:56 BRT: TypeScript aprovado, lint zero erros/seis avisos, 25 arquivos/332 testes aprovados. Auditoria atual: 40 achados (1 baixo, 2 moderados, 36 altos, 1 crítico). DATABASE_URL não carregada; solicitado arquivo correto e confirmação dev/test. Nenhuma conexão externa/DDL/reset executada. SQL/QA/itens permanecem pendentes; referência de clãs agora localizada. Resultados anteriores abaixo são históricos; detalhes em `review.md`.
- Build atual reprovado: import `shadcn/tailwind.css` indisponível na versão instalada. Falha nova frente à validação anterior; task-019 continua blocked. Compatibilidade de estilos/dependências precisa de correção e nova validação.

- Validação final em 12/10/2026 23:42 BRT: 25 arquivos/332 testes aprovados com Next 16.3.8 e dados 5.5.0; TypeScript aprovado, lint zero erros/seis avisos e build aprovado. Auditoria: 42 achados (7 moderados, 33 altos, 2 críticos). Revisão e scan direcionado de segredos registrados em `review.md`. Domínios puros 005/016 concluídos nesse escopo; gate continua bloqueado.
- APIs, serviços e interfaces implementados parcialmente; integração PostgreSQL real, QA visual/acessibilidade e gate de segurança ainda pendentes.
- Políticas provisórias: apenas Narrador altera Humanidade/manchas e confirma aplicabilidade de especialidade; independentes aguardam vínculo e autoridade de aprovação.
- Awake usa transação atômica de lote. Resultados confirmados são reutilizados; rollback descarta dados não confirmados e uma nova tentativa pode gerar outra amostra.
- Rascunhos de itens independentes permanecem requisito; encaminhamento no ingresso e deduplicação idempotente ainda não entregues.

| Phase | Tasks | Total | Completed |
|---|---|---:|---:|
| Preparação | 001–004 | 4 | 2 |
| Especialidades | 005–007 | 3 | 1 |
| Clãs | 008–009 | 2 | 1 |
| Predação | 010–011 | 2 | 0 |
| Recursos | 012–013 | 2 | 0 |
| Dados/Awake | 014–018 | 5 | 1 |
| Segurança/entrega | 019–020 | 2 | 0 |
| **Total** | **001–020** | **20** | **5** |
