# Tarefas do projeto

Este arquivo resume o trabalho ativo. Critérios de aceite e comandos de validação ficam na SPEC vinculada.

| ID | Tarefa | SPEC | Estado | Próximo critério |
|---|---|---|---|---|
| DOC-001 | Consolidar fontes canônicas e inventariar documentos duplicados | Arquitetura de informação (SPEC local) | completed | Índices canônicos definidos; árvores antigas sinalizadas como históricas |
| IA-000 | Gate UI temporário: criação liberada, demais páginas “Em construção” | Arquitetura de informação (SPEC local) | in_progress | Rotas de página permitidas/bloqueadas e bypass de API revisados |
| IA-001 | Inventariar UI, rotas API, serviços e acesso de um fluxo | Arquitetura de informação (SPEC local) | pending | Callers, matriz de acesso e testes revisados |
| IA-002 | Definir a fronteira front/back dessa fatia | Arquitetura de informação (SPEC local) | pending | Plano de arquivos/compatibilidade aprovado |
| IA-003 | Registrar e escolher a próxima fatia | Arquitetura de informação (SPEC local) | pending | Evidências e dependências atualizadas |
| QF-001 | Corrigir achados da auditoria ponytail | Manutenção de qualidade | completed | Teste de rollback, ausência de DDL em rotas normais, catálogo read-only e workflow geral validados |

Para QF-001, a validação PostgreSQL usa somente `localhost` com `search_path=meus_vampiros_test`. Não executar migração, seed ou limpeza em produção. A alteração não muda o schema; rollback é reversão do código e preservação de todos os dados existentes.

Validação QF-001: 20 testes de transação/schema/catálogo e 6 testes de gate/navegação aprovados; `pnpm exec tsc --noEmit --incremental false` aprovado; `pnpm lint` aprovado com 0 erros e 10 avisos existentes; `pnpm build` aprovado; `npm audit --omit=dev --audit-level=high` sem vulnerabilidades. Uma execução Vitest avisou demora no fechamento de processos auxiliares, mas encerrou com código 0. `git diff --check` limpo fora dos documentos históricos importados em `codex/`, que mantêm espaços finais usados como quebras Markdown. A auditoria completa continua mostrando 9 vulnerabilidades moderadas.

## Regras de atualização

- Atualizar estado após cada incremento.
- `blocked` exige causa e condição objetiva para retomar.
- Não contar alterações preexistentes como concluídas sem evidência.
- Registrar comandos realmente executados; documentação não comprova validação de código.
