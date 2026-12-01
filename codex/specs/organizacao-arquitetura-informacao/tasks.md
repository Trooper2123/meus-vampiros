# Tasks: Organização da arquitetura de informação

> Snapshot anterior. Não usar estes status para acompanhar execução; fonte atual: [tasks canônicas](../../../.codex/specs/arquitetura-informacao/tasks.md).

## Status

- `[ ]` `pending`: ainda não iniciada.
- `[~]` `in_progress`: em execução ou parcialmente validada.
- `[!]` `blocked`: impedida por dependência externa ou decisão pendente.
- `[x]` `completed`: critérios e validações concluídos.

## Status geral

- SPEC proposta; a implementação anterior de navegação jogador/Narrador já cobre parte da task-003. O restante desta SPEC ainda não foi implementado.
- A refatoração front-end/back-end e a matriz de visões de acesso ainda estão em planejamento; nenhum módulo de código foi movido nesta SPEC.
- Persistência: não prevista; destino de teste e migração/rollback: não aplicável.
- Revisão de segurança obrigatória durante planejamento, implementação e revisão pré-commit; validações finais pendentes.

## Phase 1: Preparação

- [~] **task-001**: Confirmar rótulos e conferir arquitetura
  - **Description**: Validar grupos propostos e conferir destinos, `view`, `tab` e fluxos no código.
  - **Acceptance Criteria**: Inventário atual de rotas, `view` e `tab` foi conferido; nomes e agrupamentos finais ainda dependem de decisão antes da implementação visual.
  - **Validation**: Revisão desta SPEC, mapa de arquitetura, página do hub e portal do jogador.
  - **Dependencies**: none
  - **Status**: in_progress
- [ ] **task-002**: Inventariar fluxos, acessos e testes
  - **Description**: Mapear front-end (páginas/componentes), adaptadores de API, serviços server-side, persistência/integrações, callers, deep links, testes e verificações de acesso em cada contexto.
  - **Acceptance Criteria**: Inventário liga UI → endpoint → serviço → persistência e identifica autenticação, autorização, dados privados e operações de escrita para arquivo pessoal, jogador, Narrador, sessão, NPCs, referências, notas e mídia.
  - **Validation**: Busca de callers, revisão de rotas/services/tests e matriz de acesso por contexto documentada no design.
  - **Dependencies**: task-001
  - **Status**: pending
- [ ] **task-002a**: Definir fronteiras e sequência de extração front/back
  - **Description**: A partir do inventário, decidir mudanças mínimas por domínio; manter páginas e adaptadores Next.js nos diretórios exigidos e extrair apenas lógica de servidor acoplada ou duplicada.
  - **Acceptance Criteria**: Cada movimentação tem callers/testes listados, dependências permitidas e plano para compatibilidade; sem extração especulativa ou camada vazia.
  - **Validation**: Design revisado contra documentação do Next.js instalado e dependências reais.
  - **Dependencies**: task-002
  - **Status**: pending

## Phase 2: Implementação

- [~] **task-003**: Organizar navegação global
  - **Description**: Reconciliar a implementação existente da lista de mesas do jogador, seus filtros e a separação de perspectiva no menu; completar o acesso global às demais áreas pessoais.
  - **Acceptance Criteria**: Já implementado: `/campaigns/player`, filtro inativo, entradas separadas de jogador/Narrador, perfil, referências e rótulos de perspectiva. Pendente: decidir/implementar agrupamento explícito de fichas e criação de ficha; nenhum destino inexistente pode ser adicionado.
  - **Validation**: `pnpm exec vitest run tests/player-campaign-ia.test.tsx` (3 testes aprovados nesta revisão); `git diff --check` aprovado. QA visual não executado.
  - **Dependencies**: task-002
  - **Status**: in_progress
- [ ] **task-004**: Agrupar módulos da gestão do Narrador
  - **Description**: Agrupar `view` existentes em pessoas, crônica, registros/recursos, pesquisa e configurações; sessão permanece distinta.
  - **Acceptance Criteria**: Todos módulos continuam acessíveis, estado ativo correto e URLs profundas válidas.
  - **Validation**: Teste de cada `view` suportado e revisão do hub.
  - **Dependencies**: task-002
  - **Status**: pending
- [ ] **task-005**: Organizar abas do portal do jogador
  - **Description**: Tornar claras as áreas pessoais, compartilhadas e de registro usando as tabs existentes.
  - **Acceptance Criteria**: Deep links continuam válidos e o jogador não recebe conteúdo restrito do Narrador.
  - **Validation**: Testes de tabs/deep links, autorização e privacidade.
  - **Dependencies**: task-002
  - **Status**: pending
- [ ] **task-006**: Clarificar catálogos, referências, anotações e mídia
  - **Description**: Distinguir NPCs reutilizáveis de instâncias contextuais e conteúdos globais de conteúdos de mesa/pessoais.
  - **Acceptance Criteria**: Rótulos levam a destinos existentes e não prometem áreas conceituais ausentes.
  - **Validation**: Testes de navegação e revisão de escopos de acesso.
  - **Dependencies**: task-003, task-004, task-005
  - **Status**: pending

- [ ] **task-006a**: Separar responsabilidades front/back por fatias autorizadas
  - **Description**: Aplicar a fronteira aprovada em fatias pequenas, mantendo UI em páginas/componentes, handlers HTTP em `app/api` e regras de domínio/acesso em módulos server-side.
  - **Acceptance Criteria**: Nenhum acesso a banco/segredo sai para o cliente; contracts e autorização server-side permanecem; imports, callers e recursos da fatia continuam funcionais.
  - **Validation**: Testes de unidade/integração focados por camada, testes negativos de acesso e inspeção de bundle/imports cliente.
  - **Dependencies**: task-002a, task-004, task-005, task-006
  - **Status**: pending

## Phase 3: Segurança e validação

- [ ] **task-007**: Revisar segurança e acessibilidade
  - **Description**: Revisar contra OWASP e regras locais; executar testes negativos e QA de navegação por teclado e telas.
  - **Acceptance Criteria**: Sem vulnerabilidades críticas/altas relacionadas; autenticação, isolamento, foco e estado ativo verificados.
  - **Validation**: Testes de acesso não autenticado/indevido, revisão manual, QA desktop/celular.
  - **Dependencies**: task-003, task-004, task-005, task-006, task-006a
  - **Status**: pending
- [ ] **task-008**: Validar e atualizar documentação
  - **Description**: Executar testes focados, tipos, lint e build aplicáveis; atualizar mapa, CHANGELOG e tasks com resultados.
  - **Acceptance Criteria**: Resultados reais documentados, changelog confere com diff, mapa reflete implementação; bloqueios não são marcados concluídos.
  - **Validation**: Comandos definidos durante implementação e revisão pré-commit.
  - **Dependencies**: task-007
  - **Status**: pending

## Summary

| Phase | Tasks | Total | Completed |
|---|---|---:|---:|
| Preparação | 001-002, 002a | 3 | 0 |
| Implementação | 003-006, 006a | 5 | 0 |
| Segurança e validação | 007-008 | 2 | 0 |
| **Total** | **001-008, 002a, 006a** | **10** | 0 |
