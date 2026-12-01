### TASK — Cálculo e preenchimento automático de atributos secundários

**SPEC:** `spec-regras-criacao-fichas-vtm-v5`  
**Prioridade:** Alta  
**Status:** blocked — implementação funcional entregue; conclusão bloqueada pela auditoria de dependências e QA visual pendente. Ver `tasks.md`, task-015, e `../character/review.md`.

**Descrição**

Implementar o cálculo automático e o preenchimento dos campos Humanidade, Vitalidade e Força de Vontade durante a criação e edição de personagens V5.

**Requisitos**

- Calcular Vitalidade máxima como `Stamina + 3`.
- Calcular Força de Vontade máxima como `Resolve + Composure`.
- Calcular Humanidade inicial a partir do valor-base 7, considerando modificadores de idade, tipo de predador e regras aplicáveis.
- Atualizar os valores exibidos quando os atributos ou escolhas relevantes forem alterados.
- Aplicar os cálculos no backend e persistir os resultados.
- Registrar a fórmula, os modificadores e eventuais ajustes autorizados.
- Permitir ajustes manuais somente conforme as permissões e regras de criação.
- Diferenciar os valores máximos das trilhas dos valores atuais e dos danos sofridos.
- Não restaurar automaticamente recursos consumidos durante a edição de uma ficha já utilizada.

**Critérios de aceite**

- [ ] Alterar Vigor atualiza automaticamente a Vitalidade máxima.
- [ ] Alterar Determinação ou Autocontrole atualiza a Força de Vontade máxima.
- [ ] Selecionar um tipo de predador com modificador de Humanidade recalcula o valor inicial.
- [ ] Remover ou substituir o tipo de predador desfaz o modificador anterior, sem acumular efeitos.
- [ ] Os valores calculados aparecem automaticamente na ficha.
- [ ] Os valores persistidos correspondem aos cálculos do backend.
- [ ] Ajustes autorizados não são sobrescritos indevidamente.
- [ ] Testes unitários, de integração e de autorização aprovados.
