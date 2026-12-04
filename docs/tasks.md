# Tarefas do projeto

Este arquivo resume o trabalho ativo. Critérios de aceite e comandos de validação ficam na SPEC vinculada.

| ID | Tarefa | SPEC | Estado | Próximo critério |
|---|---|---|---|---|
| DOC-001 | Consolidar fontes canônicas e inventariar documentos duplicados | Arquitetura de informação (SPEC local) | completed | Índices canônicos definidos; árvores antigas sinalizadas como históricas |
| IA-000 | Gate UI temporário: criação liberada, demais páginas “Em construção” | Arquitetura de informação (SPEC local) | in_progress | Rotas de página permitidas/bloqueadas e bypass de API revisados |
| IA-001 | Inventariar UI, rotas API, serviços e acesso de um fluxo | Arquitetura de informação (SPEC local) | pending | Callers, matriz de acesso e testes revisados |
| IA-002 | Definir a fronteira front/back dessa fatia | Arquitetura de informação (SPEC local) | pending | Plano de arquivos/compatibilidade aprovado |
| IA-003 | Registrar e escolher a próxima fatia | Arquitetura de informação (SPEC local) | pending | Evidências e dependências atualizadas |
| QF-001 | Corrigir achados da auditoria ponytail | Manutenção de qualidade | completed | Teste de rollback, ausência de DDL em rotas normais, catálogo read-only, workflow geral e auditoria completa sem alertas conhecidos |
| QF-002 | Fix `npm run test` failures without weakening controls | Test reliability (local SPEC) | in_progress | Full suite and TypeScript passed; run lint, build, dependency audit, and security checks before completion |

Para QF-001, a validação PostgreSQL usa somente `localhost` com `search_path=meus_vampiros_test`. Não executar migração, seed ou limpeza em produção. A alteração não muda o schema; rollback é reversão do código e preservação de todos os dados existentes.

Validação QF-001: 20 testes de transação/schema/catálogo e 6 testes de gate/navegação aprovados; `pnpm exec tsc --noEmit --incremental false` aprovado; `pnpm lint` aprovado com 0 erros e 10 avisos existentes; `pnpm build` aprovado; `npm audit --json` sem vulnerabilidades (0 críticas, altas, moderadas ou baixas). `pnpm why minimatch` confirma a versão corrigida 11.0.9 em todo o toolchain. Uma execução Vitest avisou demora no fechamento de processos auxiliares, mas encerrou com código 0. `git diff --check` limpo fora dos documentos históricos importados em `codex/`, que mantêm espaços finais usados como quebras Markdown.

Validação inicial QF-002 em 01/12/2026: `npm run test` terminou com código 1, 139 falhas, 1.396 aprovações e 1 ignorado em 146 arquivos (253,32 s). `tests/character-clans.test.ts` isolado reproduziu 15 falhas porque espera o provider em memória removido, enquanto `runCharacterCommand` usa PostgreSQL. `tests/session11-projects-coterie.test.ts` isolado reproduziu 11 falhas por divergência entre schema legado persistido e as tabelas atuais. Destino PostgreSQL: `localhost`, `search_path=meus_vampiros_test`; migração versionada `20261201_session11_schema_reconciliation.sql`, aditiva e idempotente, copia Coteries mantendo IDs e converte estados antigos de objetivos. Teste focado: 13/13 aprovados; preparação repetida validou idempotência. Rollback: reverter código e preservar schema/dados migrados; nenhuma migração foi executada fora do schema de teste local.

Revalidação QF-002 após migração das fixtures de Clãs, evolução, Disciplinas e dados V5 em 01/12/2026: `npm run test -- --reporter=json --outputFile=tmp/qf-003-full-after-discipline-20261201.json` terminou com código 1, 67 falhas, 1.468 aprovações e 1 teste pendente em 146 arquivos. `tests/discipline-access.test.ts` passou 28/28 com o schema local isolado. A revisão de UI permanece ativa; não substituir requisitos existentes por snapshots sem validação da SPEC.

Revalidação após a migração em 01/12/2026: `npm run test` terminou com código 1, 125 falhas, 1.410 aprovações e 1 ignorado em 146 arquivos (146,47 s). Causa confirmada em parte das suítes: `vi.stubEnv` não era restaurado entre testes. O grupo QF-002 inclui habilitar `unstubEnvs` e migrar fixtures em memória que chamam serviços PostgreSQL.

Revalidação após isolamento de ambiente e limites PostgreSQL em 01/12/2026: `npm run test -- --reporter=json --outputFile=tmp/qf-002-full-after-timeout-20261201.json` terminou com código 1, 121 falhas, 1.414 aprovações e 1 ignorado em 146 arquivos. O relatório agrupou as falhas: 15 em `character-clans.test.ts`, 21 em `v5-spec-dice.test.ts`, 11 em `discipline-access.test.ts`, 5 em `character-evolution-page.test.ts` e 2 em `blood-potency.test.ts` usam fixtures de memória ou desligam o PostgreSQL. Também há falhas de expectativas/snapshots de UI e testes PostgreSQL lentos. Foco após ajuste: `tests/campaign-npcs.test.ts` e `tests/character-xp-route.test.ts`, 44/44 aprovados em 46,76 s; limite global Vitest: 15 s.

## Final QF-002 validation

On 2026-12-02, the Vitest JSON report returned success: 1,536 passed, 0 failed, and 1 skipped out of 1,537 tests in 211 suites. The skipped case requires `BLOB_READ_WRITE_TOKEN`. The report is `tmp/qf-006-full-final-20261202.json`. The full test suite used only the local test schema `meus_vampiros_test`.

The focused run passed all 18 tests in `tests/campaign-npcs.test.ts`. Three slow PostgreSQL cases passed with a 60-second test-specific timeout; the global timeout remains 15 seconds. After two type-only test edits, `npx tsc --noEmit` passed and 34 focused tests passed. Lint, build, dependency audit, and security review remain pending. QF-002 stays in progress.

## Regras de atualização

- Atualizar estado após cada incremento.
- `blocked` exige causa e condição objetiva para retomar.
- Não contar alterações preexistentes como concluídas sem evidência.
- Registrar comandos realmente executados; documentação não comprova validação de código.

## Security hardening
| ID | State | Acceptance |
|---|---|---|
| SEC-001 | in_progress | Unavailable APIs denied; creation dependencies preserved |
| SEC-002 | pending | Character deletion does not revoke membership; Narrator can revoke explicitly |
| SEC-003 | blocked | Await explicit approval |
| SEC-004 | pending | Administrative migration without public HTTP execution |
| SEC-005 | pending | Local bypass fails closed outside isolated development DB |
| SEC-006 | pending | Explicit writable field allowlist |
| SEC-007 | pending | Context-specific response allowlist |

Validation pending. Do not run migrations against production during tests.
