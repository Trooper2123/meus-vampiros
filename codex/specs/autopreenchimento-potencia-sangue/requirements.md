# Autopreenchimento da Potência do Sangue

Ficha sem mesa dispensa aprovação: pertences e especialidades válidas (criação, predação e XP) são aprovados automaticamente. Custo de XP, limites e autorização continuam obrigatórios. Em mesa, manter revisão do Narrador; dispensa não permite rolagem secreta nem alteração de vínculo pelo cliente.

Fonte: ../../backlog/spec-autopreenchimento-potencia-sangue-vtm-v5.md. Cálculo/projeção inicial CORE_V5 0–5 implementados a pedido do usuário; demais ações/modificadores/perfis posteriores.

## Aceite
- Resumo omite registros/campos textuais sem nome, whitespace e placeholders Sem nome, e não mostra seções vazias. Não apagar dados do editor nem ocultar zeros válidos de recursos ou regras calculadas por confundí-los com ausência.
- Relatório preserva erros/avisos repetidos por recurso, sem chaves React duplicadas; não colapsar mensagens distintas por código/campo compartilhado.
- Disciplinas concedidas com powers vazio inicializam campos editáveis conforme nível, permitindo atribuir os poderes exigidos sem alterar pontos/origem ou apagar poderes existentes.
- Vantagens e defeitos concedidos por clã/predação contam nos totais e no preenchimento validado, sem desconto de origem; limites e mínimos do perfil permanecem vigentes, conforme decisão explícita do usuário.
- Legenda diferencia pontos manuais em vermelho e concessões em azul; aplicar concessão gratuita oferece feedback visível junto ao botão, indicando habilidade/nome, XP e aprovação real, sem aumentar pontos da habilidade.
- Aba Disciplinas ordena concessões confirmadas primeiro, demais disciplinas preenchidas depois e deixa uma linha vazia dentro do limite existente; botão permite adicionar mais. Instrução distingue vampiro jogador/perfil, sangue-fraco, NPC e retentor, sem apagar poderes/dados em andamento.
- Pontos materializados por clã/predação aparecem automaticamente na ficha e em azul por origem; pontos manuais preservados. Especialidades continuam com aprovação quando exigida, sem inventar poderes ou dados não concedidos.
- Confirmar predação não exige salvar manualmente o rascunho: salvamento automático é parte da confirmação; falha de salvamento/validação impede aplicar efeitos e apresenta erro real.
- Predação recolhe o catálogo ao selecionar; revisão e alternativas permanecem acessíveis, com ação Confirmar escolha e opção de reabrir catálogo. Seleção local não aplica efeitos sem confirmação.
- Identidade começa por Nome e Sire, com cada entrada apenas uma vez, antes de classificação/clã/predação.
- Calcular no servidor seis campos somente leitura: Surto, recuperação superficial, bônus de poder, benefício de Rouse de Disciplinas, gravidade e alimentação estruturada por fonte.
- CORE_V5 versionado, linhas com fonte/revisão; níveis 6–10 indisponíveis até conferir os valores, sem fallback para 5. Companion e vantagens não confirmadas não cadastrados por suposição.
- Cálculos iguais em criação/edição/resumo; nenhum Rouse, consumo de recurso, alteração de dano/Fome ou histórico ao abrir/recalcular.
- Modificadores autorizados por categoria e origem; Caitiff/sangue-fraco interpretados com regras de clã, não como penalidade universal.
- Servidor rejeita derivados forjados, valida acesso e Potência/geração; correções do Narrador justificadas/auditadas.
- Integração de Surto, cura e bônus exige ações elegíveis explícitas; benefício de Rouse de Disciplina não se aplica ao Awake nem se confunde com rerroll de Vontade.

SQL, novos perfis, alimentação completa por cena e QA manual posteriores. Bloqueios de fonte afetam somente as regras não verificadas, não autorizam números inventados.
