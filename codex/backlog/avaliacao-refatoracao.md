# Avaliação de esforço de refatoração

Data: 14/10/2026. Avaliação estática, não auditoria exaustiva. Estimativas para um desenvolvedor familiarizado, incluindo regressão/revisão; seis horas produtivas por dia. Não são compromisso de prazo nem medição de performance.

| Frente | Achado e proposta | Estimativa |
| --- | --- | --- |
| Formulário | character-form-client.tsx concentra cerca de 50 useState, carregamento, regras, salvamento e sete etapas visuais. Extrair UI controlada gradualmente, preservando handlers/contratos | 20–32 h |
| Persistência | Calendário/sala têm implementações em lib/dev-db.ts e lib/db.ts; separar conexão/schema/operações e consolidar apenas após mapear consumidores | 12–20 h |
| Painel do mestre | components/master-panel.tsx concentra campanhas, revisões e XP; separar por fluxo existente | 8–12 h |
| APIs | Padrões diferentes de validação/resposta/autorização; reaproveitar helpers existentes sem apagar permissões por campanha | 8–16 h |
| Testes/documentação | Parte dos testes depende de posições/valores de hooks; preferir contratos/eventos e reconciliar specs históricas | 12–20 h |
| Total prioritário | Incremental, sem reescrita | 60–100 h / 10–17 dias úteis |

## Primeira etapa autorizada
Pacote inicial estimado em 24–40 h para separar UI e ajustar testes, sem mudar regras/payload/persistência. Primeira fatia executável: atributos, habilidades, disciplinas, recursos/convicções e histórico; reutilizar controles visuais atuais e manter estado/cálculos/carregamento/salvamento no pai. Identidade, vantagens/pertences e extração de estado ficam para fatias seguintes, evitando um componente novo com dezenas de props misturadas. Estado não deve ser movido apenas para trocar arquivo.

## Riscos e controles
- Preservar names dos inputs, campos ocultos, montagem do payload, ordem de etapas, concessões azuis, limites de distribuição/poderes, bloqueios de edição e permissão no servidor.
- Extração visual não deve remontar estado nem perder rascunho ao trocar aba. FormData continua pertencendo ao mesmo form.
- Reusar motor V5, comandos, revisão/idempotência e autorização atuais. Nada de Redux, repositories genéricos, microserviços ou troca de framework nesta etapa.
- Atualizar testes ligados à UI extraída; caracterizar HTML e handlers antes/depois, executar suíte/tipos/lint/build/audit e revisão de segurança.
- PostgreSQL, LiveKit/Auth0 reais, regras novas e QA completo não fazem parte das estimativas. Evidência anterior: 666 testes aprovados, não reexecutados durante a avaliação inicial.
- Não implementar todas as frentes de uma vez. Reavaliar custos após a primeira fatia; não misturar correções funcionais com movimentação.

Execução acompanhada em codex/specs/refatoracao-formulario/.

## Execução — 15/10/2026
- Primeira fatia implementada: cinco etapas controladas em components/character-form, com controles/opções/tipos existentes compartilhados. Estado, cálculos, carregamento, payloads e requisições continuam no pai.
- 20 fingerprints do HTML completo registrados antes da mudança permaneceram idênticos após a extração; cinco testes adicionais verificam callbacks, names, bloqueios, princípios somente leitura e concessões.
- Regressão: 691 testes/59 arquivos; tipos/build aprovados; lint zero erros/três avisos anteriores; audit zero vulnerabilidades. Sem alegação de ganho de performance ou redução da complexidade do estado.
- Permanecem planejados: identidade, vantagens/pertences, revisão do estado/carregamento e demais frentes da tabela. Não considerar todo o pacote de 24–40 h ou todo o projeto refatorados.
- Nenhum banco/API/contrato/autorização alterado por esta fatia; QA visual pendente. Estilos/textos legados foram preservados, sem normalização cosmética junto da movimentação.
