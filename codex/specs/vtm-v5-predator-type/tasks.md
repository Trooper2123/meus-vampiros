# Tasks: Tipos de Predação VtM V5

## Status

### Leitura vigente — 15/10/2026
Catálogo/concessões/seletores/reversão possuem implementação e testes. O checklist detalhado abaixo é o plano original, não inventário atualizado de tudo que falta. Usar [readiness](readiness.md) e [índice atual](../README.md) para definir a próxima fatia. Exceções individuais foram substituídas por [política na criação da mesa](../regras-mesa-planejada/tasks.md); não recriar o painel retirado. Backfill automático em memória (task-014 original) foi descartado pelas regras atuais, não deve ser executado; persistência externa exige SPEC própria. Poderes/contexto/relações/histórico/fontes permanecem parciais, sem promoção automática de tarefas compostas.

- `[ ]` `pending`: ainda não iniciada.
- `[~]` `in_progress`: em execução ou parcialmente validada.
- `[!]` `blocked`: impedida por dependência externa ou decisão pendente.
- `[x]` `completed`: critérios e validações concluídos.

- **Última atualização:** 2026-10-13 13:38 BRT.
- **Entrega atual:** contratos/catálogos, escolhas, concessões rastreadas, APIs e UI implementados/testados na continuação agregada das tasks 008–011; ver `../vtm-v5-cla/tasks.md` e `readiness.md`. Checklist histórico abaixo não equivale à conclusão integral desta SPEC. Poderes/contexto narrativo, configuração/histórico refinados e verificação independente de livros permanecem pendentes; SQL e QA de navegador posteriores.

## Phase 1: Fundação compartilhada

- [~] **task-001**: Criar contratos e catálogo base
  - **Description**: Definir códigos, fontes, opções mecânicas, riscos, pendências e cadastrar os 10 tipos do Corebook.
  - **Acceptance Criteria**: Códigos únicos, contratos imutáveis e catálogo básico completo.
  - **Validation**: Testes unitários de completude e unicidade.
  - **Dependencies**: none
  - **Status**: in_progress

- [ ] **task-002**: Adicionar catálogo expandido
  - **Description**: Cadastrar os 18 tipos do Players Guide como conteúdo opcional desabilitado por padrão.
  - **Acceptance Criteria**: Fonte, flag opcional e dados mecânicos definidos para os 18 tipos.
  - **Validation**: Testes de catálogo e comparação com a referência.
  - **Dependencies**: task-001
  - **Status**: pending

- [ ] **task-003**: Implementar normalização e compatibilidade legada
  - **Description**: Mapear nomes, códigos, caixa, espaços e aliases do campo `predador` para códigos estáveis.
  - **Acceptance Criteria**: Valores conhecidos migram sem perda; desconhecidos geram aviso estruturado.
  - **Validation**: Testes parametrizados dos 28 tipos e aliases.
  - **Dependencies**: task-001, task-002
  - **Status**: pending

- [ ] **task-004**: Implementar motor de validação e aplicação
  - **Description**: Validar restrições, escolhas obrigatórias, modificadores e pendências; produzir patches idempotentes.
  - **Acceptance Criteria**: Regras possuem códigos estáveis e reaplicação não duplica efeitos.
  - **Validation**: Testes unitários de Bagger, Farmer, thin-blood, alternativas e idempotência.
  - **Dependencies**: task-003
  - **Status**: pending

## Phase 2: Persistência e auditoria

- [ ] **task-005**: Persistir configuração por campanha
  - **Description**: Criar migração idempotente e provider em memória para fontes e exceções habilitadas.
  - **Acceptance Criteria**: Corebook habilitado e Players Guide desabilitado por padrão; configuração legível sem banco externo.
  - **Validation**: Testes de persistência, TypeScript e migração repetida.
  - **Dependencies**: task-002
  - **Status**: pending

- [ ] **task-006**: Persistir seleção, pendências e ledger
  - **Description**: Salvar código, escolhas, versão aplicada, pendências e eventos de seleção/aplicação.
  - **Acceptance Criteria**: Toda alteração possui origem, autor e timestamp; dados legados permanecem legíveis.
  - **Validation**: Testes de persistência e idempotência.
  - **Dependencies**: task-004, task-005
  - **Status**: pending

## Phase 3: Pacote de visão do jogador

- [ ] **task-007**: Criar projeção e API pública do catálogo
  - **Description**: Implementar DTO seguro e rota autenticada filtrada pela campanha e ficha.
  - **Acceptance Criteria**: Resposta não contém riscos, custos completos nem notas exclusivas do Mestre.
  - **Validation**: Testes de contrato, autenticação, autorização e filtragem.
  - **Dependencies**: task-004, task-005
  - **Status**: pending

- [ ] **task-008**: Criar API de seleção do jogador
  - **Description**: Validar ficha em rascunho, escolhas mecânicas e aplicação idempotente no servidor.
  - **Acceptance Criteria**: Restrições bloqueiam confirmação, rascunho continua salvável e ledger é gerado.
  - **Validation**: Testes de rota para sucesso, `401`, `403`, `409` e `422`.
  - **Dependencies**: task-006, task-007
  - **Status**: pending

- [ ] **task-009**: Implementar seletor e comparação para jogador
  - **Description**: Criar cards públicos, busca, filtros, detalhe progressivo e confirmação de escolhas.
  - **Acceptance Criteria**: Fluxo funciona por teclado, exibe rolagem e não revela conteúdo do Mestre.
  - **Validation**: Testes de componente, acessibilidade e teste manual responsivo.
  - **Dependencies**: task-007, task-008
  - **Status**: pending

- [ ] **task-010**: Integrar resumo público à ficha
  - **Description**: Exibir tipo aplicado, fonte, rolagem, escolhas públicas e alertas na edição e no resumo.
  - **Acceptance Criteria**: Dados permanecem visíveis após recarregar e refletem o relatório mais recente.
  - **Validation**: Testes de integração e build.
  - **Dependencies**: task-009
  - **Status**: pending

## Phase 4: Pacote de visão do Mestre

- [ ] **task-011**: Criar API completa e configuração de campanha
  - **Description**: Expor catálogo completo ao Mestre e permitir habilitar fontes/códigos com auditoria.
  - **Acceptance Criteria**: Somente o Mestre da campanha acessa ou altera configurações.
  - **Validation**: Testes de autorização, persistência e fichas sinalizadas.
  - **Dependencies**: task-005, task-006
  - **Status**: pending

- [ ] **task-012**: Implementar catálogo e filtros do Mestre
  - **Description**: Criar visão completa com filtros de fonte, risco, disciplina, disponibilidade e compatibilidade.
  - **Acceptance Criteria**: Informações públicas, mecânicas e narrativas aparecem em seções distintas.
  - **Validation**: Testes de componente, acessibilidade e responsividade.
  - **Dependencies**: task-011
  - **Status**: pending

- [ ] **task-013**: Implementar revisão e overrides
  - **Description**: Exibir incompatibilidades e permitir criar/revogar override com justificativa.
  - **Acceptance Criteria**: Override autorizado mantém regra original visível, revalida a ficha e gera ledger.
  - **Validation**: Testes de rota, autorização, revogação e auditoria.
  - **Dependencies**: task-004, task-011, task-012
  - **Status**: pending

## Phase 5: Migração e entrega

- [ ] **task-014**: Migrar fichas legadas
  - **Description**: Executar backfill idempotente de nomes conhecidos e gerar relatório para valores desconhecidos.
  - **Acceptance Criteria**: Nenhum valor legado é apagado; códigos reconhecidos ficam disponíveis nas novas interfaces.
  - **Validation**: Testes com fixtures legadas e execução repetida.
  - **Dependencies**: task-003, task-006
  - **Status**: pending

- [ ] **task-015**: Validar segurança entre visões
  - **Description**: Auditar DTOs, respostas, componentes e permissões para impedir vazamento de dados do Mestre.
  - **Acceptance Criteria**: Testes negativos confirmam ausência de campos privados nas rotas do jogador.
  - **Validation**: Testes de contrato e revisão de segurança.
  - **Dependencies**: task-010, task-013
  - **Status**: pending

- [ ] **task-016**: Validar e documentar a entrega
  - **Description**: Executar suíte, TypeScript, lint, build, testes manuais e atualizar changelog e spec.
  - **Acceptance Criteria**: Critérios atendidos, documentação sincronizada e nenhuma regressão relacionada.
  - **Validation**: `npm test`, `npx tsc --noEmit`, `npm run lint`, `npm run build`.
  - **Dependencies**: task-014, task-015
  - **Status**: pending

## Summary

| Phase | Tasks | Total | Completed |
|---|---|---:|---:|
| Fundação compartilhada | 001-004 | 4 | 0 |
| Persistência e auditoria | 005-006 | 2 | 0 |
| Pacote Jogador | 007-010 | 4 | 0 |
| Pacote Mestre | 011-013 | 3 | 0 |
| Migração e entrega | 014-016 | 3 | 0 |
| **Total** | **001-016** | **16** | **0** |

## Ajuste 2026-10-19 — valor ausente na fonte

- [x] completed: permitir pontuação definida pelo jogador para Exclusão de Presa de ROADSIDE_KILLER, validada no servidor e aplicada pelos efeitos existentes. Sem mudança de persistência; nenhuma preparação de banco necessária.


Validação do ajuste: 136 testes aprovados em cinco arquivos; ESLint focado e diff-check aprovados. Tipos globais continuam falhando nos testes legados, sem diagnósticos nos arquivos desta alteração. Validação global da SPEC segue blocked, sem commit/push. Revisão: parâmetros forjados, limites, habilitação da fonte e origens protegidos; sem vulnerabilidade crítica/alta conhecida neste ajuste. QA de navegador/PostgreSQL não executado.
