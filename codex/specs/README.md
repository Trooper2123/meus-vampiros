# SPECs — estado atual e execução

> Índice histórico. Para novas alterações, use `docs/specs.md`, `docs/plan.md`, `docs/tasks.md` e a SPEC local em `.codex/specs/`. Esta cópia permanece para preservar links e evidências anteriores; não crie uma segunda lista de tarefas aqui.

Atualizado em 15/10/2026. [Central](../README.md) · [Entregas concluídas](entregas-concluidas.md) · [Backlog](../backlog/README.md).

Esta é a visão vigente das 15 frentes. Conclusão refere-se ao recorte explícito em memória, não a produção, todas as regras V5 ou integração externa. Reviews antigos preservam suas evidências; checklists históricos não devem ser executados cegamente.

## MVPs e fatias entregues

| SPEC | Recorte concluído | Tasks |
| --- | --- | --- |
| Anotações P2 | Privadas, do Narrador, compartilhamento e vínculos autorizados | [Tasks](sistema-anotacoes/tasks.md) |
| Gestão contextual | Revisões condicionais, modal de notas, resumos e organização da mesa | [Tasks](gestao-mesa-contextual/tasks.md) |
| Convocação | Estado autorizado e acesso do jogador condicionado ao chamado | [Tasks](convocacao-mesa/tasks.md) |
| Regras da mesa planejada | Convite + ciência + rascunho vinculado; exceções predefinidas na criação | [Tasks](regras-mesa-planejada/tasks.md) |
| NPCs da mesa | Criação humana/vampira, vínculo atual e visibilidade do Narrador | [Tasks](npcs-da-mesa/tasks.md) |
| Refatoração do formulário | Primeira fatia: cinco etapas visuais, sem mudança de estado/regra/payload; revalidada agora com 45 testes focados | Evidência detalhada removida após validação solicitada |

## Bases entregues e SPECs parciais

| SPEC | Já existe | Ainda pendente / referência |
| --- | --- | --- |
| Regras de criação V5 | Tipos, presets, workflow, distribuição e atributos secundários | Não equivale a todas as regras avançadas; [tasks](vtm-v5-character-rules/tasks.md) |
| Personagens independentes | Criação/edição e cópia segura | Vínculo posterior de ficha existente, desvínculo/exclusão; [tasks](character/tasks.md) |
| Potência do Sangue | Cálculo/projeção CORE_V5 0–5 e ajustes do formulário | Fontes/6–10, modificadores e ações; [tasks](autopreenchimento-potencia-sangue/tasks.md) |
| Calendários e LiveKit | CRUD, planejamento/horários e integração de componentes/token | Auth0/LiveKit reais e persistência externa; [tasks](campaign-calendar-and-livekit/tasks.md) |
| Clãs | Catálogo e concessões/seletores | Poderes/Alquimia, automação contextual e histórico; [tasks](vtm-v5-cla/tasks.md) |
| Predação | 28 tipos e concessões/integração/reversão | Contexto/relações/histórico/fontes; [readiness](vtm-v5-predator-type/readiness.md), [plano histórico](vtm-v5-predator-type/tasks.md) |
| Fichas e início da noite | Especialidades, XP, recursos, rolagens básicas e Awake | Pacote mecânico e ciclo de itens incompletos; [tasks](vtm-v5-fichas-e-inicio-de-noite/tasks.md) |

## Planejamento sem entrega integral

| Frente | Estado | Referência |
| --- | --- | --- |
| P1 — Modo Sessão | LiveKit, PostgreSQL e polling compatível com Vercel implementados; validação global permanece bloqueada por falhas anteriores na suíte e no lint | [Tasks](modo-sessao/tasks.md) |
| Evolução do jogo | Proposta com infraestrutura básica reaproveitada; combate/rerolls/progressão avançada pendentes | [Proposta](game-upgrade/spec.md) |

## Como interpretar a documentação

- tasks.md: fonte de tarefas/escopo/evidências. Ajustar status somente quando comprovado; não promover uma SPEC inteira por uma correção pontual.
- review.md/readiness.md: resultados e limites da data registrada, não auditoria contínua.
- [Resumo de 13/10](resumo-implementacao.md) e [validação antiga](../backlog/validacao-implementacao.md): históricos, com contagens/bloqueios possivelmente superados.
- Última regressão registrada: 691 testes/59 arquivos em 15/10/2026; tipos/build aprovados, lint sem erros/três avisos anteriores, audit sem vulnerabilidades. Não reexecutados nesta organização.
- A integração PostgreSQL e QA manual têm backlog próprio. Não declarar testes externos/visuais executados sem evidência.
- Nova SPEC parte de [_template](_template/requirements.md). Esta manutenção documental não inicia SPEC nem repete preparação de banco.

## Arquivos obrigatórios

- `requirements.md`: problema, objetivos, histórias de usuário, critérios de aceitação, regras e itens fora do escopo.
- `design.md`: arquitetura, dados, APIs, componentes, fluxos, segurança, acessibilidade, testes, riscos e decisões técnicas.
- `tasks.md`: implementação dividida em fases e tarefas pequenas, numeradas, dependentes e com status atualizado.
- `tasks.meta.json`: metadados de execução mantidos pela ferramenta; iniciar vazio.

## Roteiro do agente

Preparação de dados: identificar um PostgreSQL isolado de desenvolvimento/testes antes de executar integração ou aplicar schema. Não limpar dados automaticamente. Versionar migrações e seeds revisáveis; consultar `AGENTS.md`.

1. **Descobrir**: ler `AGENTS.md`, a documentação relevante do Next.js em `node_modules/next/dist/docs/`, `UI-GUIDE.md` para mudanças visuais e o código afetado.
2. **Especificar**: criar ou atualizar `requirements.md`; registrar dúvidas e não implementar enquanto houver requisito essencial ambíguo.
3. **Projetar**: preencher `design.md` com contratos, persistência, autorização, migração, estados de UI, acessibilidade e estratégia de testes.
4. **Planejar**: decompor o trabalho em `tasks.md`, com dependências e ordem executável. Usar os estados `pending`, `in_progress`, `blocked` e `completed`.
5. **Executar**: marcar a tarefa atual como `in_progress`, implementar apenas seu escopo e atualizar o progresso quando houver impedimento ou decisão relevante.
6. **Validar**: começar pelos testes específicos e avançar para TypeScript, lint e build conforme o impacto. Não corrigir falhas não relacionadas.
7. **Concluir**: marcar como `completed` apenas após critérios de aceitação e validações passarem; atualizar o resumo da spec e o `CHANGELOG.md`.
8. **Revisar**: antes de commit, verificar diff, segredos, validação de rotas, autorização, migrações e arquivos não relacionados.

## Regras de manutenção

- Requisitos alterados durante o desenvolvimento devem ser refletidos primeiro em `requirements.md` e `design.md`.
- O status em `tasks.md` deve representar o estado real; trabalho parcialmente validado permanece `in_progress`.
- Cada tarefa deve produzir um resultado verificável e preferencialmente caber em um único commit.
- Decisões divergentes do design inicial devem ser registradas na seção “Decisões e desvios” de `design.md`.
- Nunca copiar IDs, sessões ou histórico de execução de outra spec para `tasks.meta.json`.
