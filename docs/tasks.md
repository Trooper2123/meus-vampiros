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
| QF-002 | Corrigir falhas de `npm run test` sem reduzir controles | Confiabilidade da suíte (SPEC local) | in_progress | Schema de teste reconciliado e suítes legadas usam persistência PostgreSQL isolada |

Para QF-001, a validação PostgreSQL usa somente `localhost` com `search_path=meus_vampiros_test`. Não executar migração, seed ou limpeza em produção. A alteração não muda o schema; rollback é reversão do código e preservação de todos os dados existentes.

Validação QF-001: 20 testes de transação/schema/catálogo e 6 testes de gate/navegação aprovados; `pnpm exec tsc --noEmit --incremental false` aprovado; `pnpm lint` aprovado com 0 erros e 10 avisos existentes; `pnpm build` aprovado; `npm audit --json` sem vulnerabilidades (0 críticas, altas, moderadas ou baixas). `pnpm why minimatch` confirma a versão corrigida 11.0.9 em todo o toolchain. Uma execução Vitest avisou demora no fechamento de processos auxiliares, mas encerrou com código 0. `git diff --check` limpo fora dos documentos históricos importados em `codex/`, que mantêm espaços finais usados como quebras Markdown.

Validação inicial QF-002 em 01/12/2026: `npm run test` terminou com código 1, 139 falhas, 1.396 aprovações e 1 ignorado em 146 arquivos (253,32 s). `tests/character-clans.test.ts` isolado reproduziu 15 falhas porque espera o provider em memória removido, enquanto `runCharacterCommand` usa PostgreSQL. Causas restantes em triagem. PostgreSQL local respondeu a uma consulta somente leitura; testes usam o schema configurado `meus_vampiros_test`.

## Regras de atualização

- Atualizar estado após cada incremento.
- `blocked` exige causa e condição objetiva para retomar.
- Não contar alterações preexistentes como concluídas sem evidência.
- Registrar comandos realmente executados; documentação não comprova validação de código.
