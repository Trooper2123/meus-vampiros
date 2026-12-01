# Backlog — pendências e propostas

Atualizado em 15/10/2026. [Central](../README.md) · [SPECs](../specs/README.md) · [Concluídas](../specs/entregas-concluidas.md).

## Pendências por frente

| Frente | Próximo trabalho / fonte |
| --- | --- |
| P1 — Modo Sessão | [SPEC planejada](../specs/modo-sessao/tasks.md): agregado autoritativo, sincronização e fluxo central; convocação não substitui isso |
| P2 — Anotações | [MVP entregue](../specs/sistema-anotacoes/tasks.md); extensões externas seguem escopos próprios |
| P3 — Personagens/mesas | [Personagens](../specs/character/tasks.md): vínculo posterior de ficha existente, desvínculo e exclusão; [decisões](backlog-mestre.md) de retenção/inatividade |
| P4 — Itens e UX | Encaminhamento de rascunhos no ingresso e idempotência/retry de itens; [verificação histórica](../specs/vtm-v5-fichas-e-inicio-de-noite/verification-items-xp.md) |
| Regras V5 | [Clãs](../specs/vtm-v5-cla/tasks.md), [predação](../specs/vtm-v5-predator-type/readiness.md) e [evolução do jogo](../specs/game-upgrade/spec.md): poderes, contexto, combate/rolagens e progressão |
| Potência do Sangue | [Tasks](../specs/autopreenchimento-potencia-sangue/tasks.md): níveis 6–10/fontes, modificadores e ações mecânicas; cálculo 0–5 já entregue |
| Refatoração | [Avaliação/esforço](avaliacao-refatoracao.md); próxima fatia: identidade, vantagens/pertences e revisão do estado, sem reescrita |
| Persistência externa | [PostgreSQL](integracao-postgresql.md), ambiente identificado, integração/segurança sem reset externo automático |
| QA manual | [Visual/acessibilidade/responsividade](qa-visual-responsividade.md), desejável/posterior, não executado |
| Qualidade estática | [Triagem Sonar](sonar-triagem.md); requer export/scan novo antes de alegar resolução integral |

A ordem P1–P4 vem do backlog mestre; esta tabela não redefine prioridades aprovadas.

## Documentos de origem e históricos

- [Backlog mestre](backlog-mestre.md): decisões aprovadas e prioridades; tarefas executáveis ficam nas SPECs.
- [Ideias](ideias.md): propostas, não requisitos automaticamente aprovados.
- [Registro 12/10](12102026) e [erros a validar](erros-a-validar): entradas brutas; verificar código/reviews antes de reabrir algo.
- [Validação de implementação](validacao-implementacao.md): fotografia histórica de 13/10, não painel atual.
- [Modelo](modelo.md): documento auxiliar, não papel Auth0 nem tarefa de implementação.

## Regras

Não duplicar uma pendência com SPEC existente. Registrar escopo, dependência, aceite e evidência lá; manter este índice como navegação. Distinguir pending de blocked e de decisão descartada. Backfill automático em memória foi descartado, não deve ser retomado por checklist antigo.

Esta organização não executa auditoria Sonar, testes SQL, QA manual, reset, commit ou push.
