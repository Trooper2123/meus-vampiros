# Documentação — Meus Vampiros

> Arquivo histórico/importado. Os índices vigentes de requisitos e progresso são `docs/specs.md`, `docs/plan.md` e `docs/tasks.md`; SPECs locais novas ficam em `.codex/specs/`. Esta árvore é mantida para não quebrar referências antigas e não deve receber novas cópias de SPEC.

Atualizado em 15/10/2026. Ponto de entrada da documentação local; manter os caminhos existentes para não quebrar referências.

## Onde encontrar

| Necessidade | Referência |
| --- | --- |
| Estado atual de cada funcionalidade | [Índice de SPECs](specs/README.md) |
| Entregas e tarefas concluídas por escopo | [Concluídas](specs/entregas-concluidas.md) |
| Pendências e propostas | [Índice do backlog](backlog/README.md) |
| Decisões e prioridades P1–P4 | [Backlog mestre](backlog/backlog-mestre.md) |
| Implementação e validações por data | [CHANGELOG](../CHANGELOG.md) |
| Regras de trabalho | [AGENTS](../AGENTS.md) |
| Avaliação da refatoração | [Achados e esforço](backlog/avaliacao-refatoracao.md) |

## Organização

- specs/<funcionalidade>: requisitos, design, tasks e evidências/review. Uma SPEC pode conter um MVP concluído e extensões pendentes.
- specs/_template: modelo para nova SPEC, não entrega.
- backlog: trabalho não entregue, propostas e registros brutos; não duplicar tasks de SPECs existentes.
- steering: instruções auxiliares históricas; AGENTS.md continua referência obrigatória.
- Relatórios antigos preservam evidências da data em que foram produzidos. O índice de SPECs é o panorama vigente; números de testes não são percentuais de cobertura.

Última validação de código registrada: 691 testes/59 arquivos, tipos/build aprovados, lint sem erros/três avisos anteriores e audit sem vulnerabilidades, em 15/10/2026. Organização documental não reexecutou esses comandos nem reinicializou banco.

Documentação local não deve ser staged automaticamente. Não apagar histórico, mover arquivos de origem ou incluir exclusões .kiro para aplicar essa regra. Conclusão funcional não significa que as alterações já foram commitadas/publicadas.
