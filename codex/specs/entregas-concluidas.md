
# Entregas e tarefas concluídas

Atualizado em 15/10/2026. Índice de resultados comprovados, não cópia integral dos checklists. Os IDs e critérios permanecem no tasks da SPEC. [Panorama](README.md) · [Pendências](../backlog/README.md).

## MVPs e recortes concluídos em memória

| Entrega | Tarefas/evidências | Limite |
| --- | --- | --- |
| Anotações P2 | [Tasks](sistema-anotacoes/tasks.md), [review](sistema-anotacoes/review.md) | Não entrega sessões/realtime P1 nem SQL |
| Gestão contextual | [Tasks](gestao-mesa-contextual/tasks.md) | QA manual e novo scan Sonar posteriores |
| Convocação da mesa | [Tasks](convocacao-mesa/tasks.md) | Sem conexão LiveKit real validada |
| Convite + ciência/exceções | [RM-01–RM-12](regras-mesa-planejada/tasks.md) | Novas mesas, token reutilizável; sem SQL/rotação |
| NPCs da mesa | [NPC-01–NPC-05](npcs-da-mesa/tasks.md) | Privados, vinculados; rota externa indisponível |
| Refatoração visual — primeira fatia | Revalidação atual: 45 testes focados em três arquivos | Cinco etapas; identidade/vantagens/estado ainda pendentes |

## Partes concluídas de SPECs ainda parciais

- [Personagens independentes](character/tasks.md): preparação, criação/edição e duplicação segura; ingresso posterior de ficha existente/desvínculo/exclusão não entregues. Convite cria rascunho novo, não transfere ficha existente.
- [Regras de criação](vtm-v5-character-rules/tasks.md): base de tipos/presets/workflow, orçamento e atributos secundários. Não representa todas as regras avançadas V5.
- [Potência do Sangue](autopreenchimento-potencia-sangue/tasks.md): preparação e PS-004/006/007 no recorte CORE_V5 0–5; UX, concessões e correções adicionais registradas no tasks.
- [Clãs](vtm-v5-cla/tasks.md): catálogo e concessões/seletores implementados; poderes/automação/histórico avançados não concluídos.
- [Predação](vtm-v5-predator-type/readiness.md): catálogo e concessões de 28 tipos, integração e reversão; conferir pendências contextuais, não considerar checklist histórico integralmente encerrado.
- [Fichas/noite](vtm-v5-fichas-e-inicio-de-noite/tasks.md): especialidades, recursos, XP, rolagens básicas e Awake em memória possuem código/testes; pacote maior permanece parcial.

## Evidências e manutenção

Última regressão compartilhada: 691 testes/59 arquivos em 15/10/2026. Cada review conserva seu resultado histórico; não substituir todos os números por essa contagem nem inferir cobertura completa.

Somente promover task mediante resultado verificável. Backlog e propostas não viram completed por existir infraestrutura semelhante. SQL/QA posteriores não anulam entregas explicitamente limitadas à memória, mas nunca devem ser declarados executados.
