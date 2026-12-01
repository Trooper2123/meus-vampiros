# Tasks: <Nome da funcionalidade>

## Status

- `[ ]` `pending`: ainda não iniciada.
- `[~]` `in_progress`: em execução ou parcialmente validada.
- `[!]` `blocked`: impedida por dependência externa ou decisão pendente.
- `[x]` `completed`: critérios e validações concluídos.

## Phase 1: Preparação

Antes da implementação, identificar o destino de teste e registrar a estratégia de schema, migração e rollback conforme AGENTS.md. Não executar limpeza de dados persistentes sem autorização específica.

- [ ] **task-001**: Validar requisitos e arquitetura
  - **Description**: Revisar requisitos, código existente, documentação do framework e decisões do design.
  - **Acceptance Criteria**: Requisitos sem ambiguidades essenciais e design aprovado para implementação.
  - **Validation**: Revisão dos arquivos `requirements.md` e `design.md`.
  - **Dependencies**: none
  - **Status**: pending

## Phase 2: Implementação

- [ ] **task-002**: <Resultado implementável>
  - **Description**: <mudança concreta e arquivos prováveis>.
  - **Acceptance Criteria**: <resultado observável>.
  - **Validation**: `<teste ou comando específico>`.
  - **Dependencies**: task-001
  - **Status**: pending

## Phase 3: Validação e entrega

- [ ] **task-003**: Validar e documentar a funcionalidade
  - **Description**: Executar testes específicos, TypeScript, lint/build aplicáveis e atualizar documentação e changelog.
  - **Acceptance Criteria**: Critérios de aceitação atendidos e nenhuma regressão relacionada.
  - **Validation**: `<comandos finais>`.
  - **Dependencies**: task-002
  - **Status**: pending

## Summary

| Phase | Tasks | Total | Completed |
|---|---|---:|---:|
| Preparação | 001 | 1 | 0 |
| Implementação | 002 | 1 | 0 |
| Validação e entrega | 003 | 1 | 0 |
| **Total** | **001-003** | **3** | **0** |
