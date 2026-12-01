# Backlog Mestre — Meus Vampiros

**Versão:** 1.1  
**Data:** 15/10/2026 (origem: 12/10/2026)  
**Finalidade:** Registrar ideias, decisões, melhorias e dependências, mantendo as SPECs como referência técnica.

## 1. Decisões arquiteturais

### Navegação e estado de execução

[Backlog organizado](README.md) · [SPECs vigentes](../specs/README.md) · [Entregas concluídas](../specs/entregas-concluidas.md). Prioridades P1–P4 abaixo preservadas; descrições originais não significam que tudo continua pendente. P2 tem MVP entregue, P1 permanece planejado; P3/P4 parciais. As tasks e critérios ficam na SPEC correspondente, sem duplicação neste documento. Organização em 15/10/2026 sem testes/reset/alteração de implementação.

### QA visual posterior e desejável

Decisão de 13/10/2026: QA manual visual/acessibilidade/responsividade é desejável, não requisito obrigatório do commit atual. Planejamento em `qa-visual-responsividade.md`; segurança e validações automatizadas continuam obrigatórias.

### Dev em memória e integração PostgreSQL futura

Atualização 21/10/2026: dev já implementa postgress para ambiente de dev.
Decisão de 13/10/2026: dev utiliza somente memória, sem conexão externa entregue. Implementação/validação PostgreSQL em [backlog próprio](integracao-postgresql.md), fora do gate atual. Schema/caminhos SQL não declarados prontos. Segurança continua obrigatória; QA visual permanece desejável/posterior conforme decisão acima, não bloqueio automático.

### DEC-001 — Personagens independentes de campanhas

**Status:** Aprovada

- `Character.campaign_id` passa a ser opcional (`UUID nullable`).
- Um personagem pode existir sem pertencer a uma mesa.
- A duplicação de personagem cria uma ficha independente, sem vínculo com a campanha original.
- A exclusão de uma mesa não deve excluir automaticamente os personagens dos jogadores.
- A vinculação posterior de uma ficha a uma campanha deverá respeitar suas regras e permissões.
- A migração do banco deverá preservar os vínculos existentes.

**SPEC afetada:** `spec-regras-criacao-fichas-vtm-v5.md`, seção 4.1.

**Pendência técnica:** revisar validações, consultas, APIs e fluxos de criação que atualmente exigem `campaign_id`.

### DEC-002 — Modo Sessão como funcionalidade central

**Status:** Aprovada

O Modo Sessão será a principal interface de utilização do aplicativo durante as partidas.

Deverá aproveitar os módulos existentes de Personagem, Mesa/Campanha e videochamada.

### DEC-003 — Separação entre planejamento e implementação

**Status:** Aprovada

Cada item do backlog terá:

- Status de produto.
- Status da especificação.
- Status da implementação.
- Referência à SPEC correspondente.
- Dependências e critérios de aceite.

A existência de uma SPEC não comprova que a funcionalidade foi implementada.

## 2. Backlog de funcionalidades

| ID | Funcionalidade | Especificação | Implementação |
|---|---|---|---|
| 001 | Atribuição de itens sob demanda | Parcial — Fichas V5 | Parcial: criar/atribuir/revisar testados; ingresso e idempotência pendentes |
| 002 | Anotações de jogadores e narradores | [P2](../specs/sistema-anotacoes/requirements.md) | MVP em memória: CRUD/ACL/grants/backlinks/editor implementados e testados; SQL posterior |
| 003 | Rolagem de dados V5 | Existente — Fichas V5 | Núcleo/API V5 testados; evolução avançada e integração P1 pendentes |
| 004 | Rolagens na videochamada | [P1 planejado](../specs/modo-sessao/requirements.md) | Não integrado: sala e rolagens existem separadamente |
| 005 | Controle de recursos ao vivo | [P1 planejado](../specs/modo-sessao/requirements.md) | Parcial: comandos/revisões/painéis testados; realtime multi-cliente pendente |
| 006 | Modo Sessão central | [P1 elaborado](../specs/modo-sessao/requirements.md) | Tela central/agregado de sessão real pendentes; módulos existentes reutilizáveis |
| 007 | Exclusão de mesas inativas | Pendente — P3 | Não entregue: sem fluxo manual com regra de 30 dias |
| 008 | Exclusão e duplicação de personagens | Parcial — Personagens independentes | Duplicação independente testada; DELETE de ficha retorna 409 até política/sessão ativa |

## 3. Prioridades de evolução

### P1 — Modo Sessão
- Integrar rolagens à videochamada existente.
- Permitir atualização em tempo real de Fome, Vitalidade e Força de Vontade.
  - 
- Disponibilizar ferramentas contextuais do narrador.

### P2 — Sistema de anotações
- Anotações privadas de jogadores.
- Anotações exclusivas do narrador.
- Compartilhamento autorizado.
- Vínculos bidirecionais com personagens, NPCs, eventos e sessões.

### P3 — Gerenciamento
- Personagens independentes de campanhas.
- Duplicação de fichas.
- Exclusão manual de mesas com pelo menos 30 dias de inatividade.

### P4 — Experiência de uso
- Atribuição de itens sob demanda.
- Redução da poluição visual.

## 4. Referências técnicas

- `spec-regras-criacao-fichas-vtm-v5.md`
- `referencia-tipos-predacao-vtm-v5.md`
- `spec-evolucao-regras-jogo-vtm-v5.md`
- `referencia-clas-vtm-v5.md`
- `tasks.md`

## 5. Regras de manutenção

1. Novas ideias recebem identificadores sequenciais.
2. Decisões aprovadas são registradas separadamente.
3. SPECs existentes devem ser consultadas antes de propor novas implementações.
4. Status de implementação só devem ser alterados mediante evidência de código, testes ou entrega.
5. Alterações arquiteturais devem registrar seus impactos sobre dados legados e funcionalidades existentes.
6. Funcionalidades já especificadas devem ser evoluídas, evitando duplicação de requisitos.

## 6. Histórico de decisões

| Data | Decisão |
|---|---|
| 12/10/2026 | Modo Sessão elevado a funcionalidade central |
| 12/10/2026 | Anotações disponíveis para jogadores e narradores |
| 12/10/2026 | Personagens podem existir sem campanha |
| 12/10/2026 | Backlog separado das SPECs técnicas |

# Backlog Mestre — Meus Vampiros

**Versão:** 1.0  
**Data:** 12/10/2026  
**Finalidade:** Registrar ideias, decisões, melhorias e dependências, mantendo as SPECs como referência técnica.

## 1. Decisões arquiteturais

### DEC-001 — Personagens independentes de campanhas

**Status:** Aprovada

- `Character.campaign_id` passa a ser opcional (`UUID nullable`).
- Um personagem pode existir sem pertencer a uma mesa.
- A duplicação de personagem cria uma ficha independente, sem vínculo com a campanha original.
- A exclusão de uma mesa não deve excluir automaticamente os personagens dos jogadores.
- A vinculação posterior de uma ficha a uma campanha deverá respeitar suas regras e permissões.
- A migração do banco deverá preservar os vínculos existentes.

**SPEC afetada:** `spec-regras-criacao-fichas-vtm-v5.md`, seção 4.1.

**Pendência técnica:** revisar validações, consultas, APIs e fluxos de criação que atualmente exigem `campaign_id`.

### DEC-002 — Modo Sessão como funcionalidade central

**Status:** Aprovada

O Modo Sessão será a principal interface de utilização do aplicativo durante as partidas.

Deverá aproveitar os módulos existentes de Personagem, Mesa/Campanha e videochamada.

### DEC-003 — Separação entre planejamento e implementação

**Status:** Aprovada

Cada item do backlog terá:

- Status de produto.
- Status da especificação.
- Status da implementação.
- Referência à SPEC correspondente.
- Dependências e critérios de aceite.

A existência de uma SPEC não comprova que a funcionalidade foi implementada.

## 2. Backlog de funcionalidades

| ID | Funcionalidade | Especificação | Implementação |
|---|---|---|---|
| 001 | Atribuição de itens sob demanda | Parcial — Fichas V5 | Parcial: criar/atribuir/revisar testados; ingresso e idempotência pendentes |
| 002 | Anotações de jogadores e narradores | [P2](../specs/sistema-anotacoes/requirements.md) | MVP em memória: CRUD/ACL/grants/backlinks/editor implementados e testados; SQL posterior |
| 003 | Rolagem de dados V5 | Existente — Fichas V5 | Núcleo/API V5 testados; evolução avançada e integração P1 pendentes |
| 004 | Rolagens na videochamada | [P1 planejado](../specs/modo-sessao/requirements.md) | Não integrado: sala e rolagens existem separadamente |
| 005 | Controle de recursos ao vivo | [P1 planejado](../specs/modo-sessao/requirements.md) | Parcial: comandos/revisões/painéis testados; realtime multi-cliente pendente |
| 006 | Modo Sessão central | [P1 elaborado](../specs/modo-sessao/requirements.md) | Tela central/agregado de sessão real pendentes; módulos existentes reutilizáveis |
| 007 | Exclusão de mesas inativas | Pendente — P3 | Não entregue: sem fluxo manual com regra de 30 dias |
| 008 | Exclusão e duplicação de personagens | Parcial — Personagens independentes | Duplicação independente testada; DELETE de ficha retorna 409 até política/sessão ativa |

## 3. Prioridades de evolução

### P1 — Modo Sessão
- Integrar rolagens à videochamada existente.
- Permitir atualização em tempo real de Fome, Vitalidade e Força de Vontade.
- Disponibilizar ferramentas contextuais do narrador.

### P2 — Sistema de anotações
- Anotações privadas de jogadores.
- Anotações exclusivas do narrador.
- Compartilhamento autorizado.
- Vínculos bidirecionais com personagens, NPCs, eventos e sessões.

### P3 — Gerenciamento
- Personagens independentes de campanhas.
- Duplicação de fichas.
- Exclusão de personagens.
- Exclusão manual de mesas com pelo menos 30 dias de inatividade.

### P4 — Experiência de uso
- Atribuição de itens sob demanda.
- Redução da poluição visual.

## 4. Referências técnicas

- `spec-regras-criacao-fichas-vtm-v5.md`
- `referencia-tipos-predacao-vtm-v5.md`
- `spec-evolucao-regras-jogo-vtm-v5.md`
- `referencia-clas-vtm-v5.md`
- `tasks.md`

## 5. Regras de manutenção

1. Novas ideias recebem identificadores sequenciais.
2. Decisões aprovadas são registradas separadamente.
3. SPECs existentes devem ser consultadas antes de propor novas implementações.
4. Status de implementação só devem ser alterados mediante evidência de código, testes ou entrega.
5. Alterações arquiteturais devem registrar seus impactos sobre dados legados e funcionalidades existentes.
6. Funcionalidades já especificadas devem ser evoluídas, evitando duplicação de requisitos.

## 6. Histórico de decisões

| Data | Decisão |
|---|---|
| 12/10/2026 | Modo Sessão elevado a funcionalidade central |
| 12/10/2026 | Anotações disponíveis para jogadores e narradores |
| 12/10/2026 | Personagens podem existir sem campanha |
| 12/10/2026 | Backlog separado das SPECs técnicas |
