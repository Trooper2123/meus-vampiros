# Prontidão: Tipos de predação V5

## Atualização mecânica — 13/10/2026 13:33 BRT

Implementados os efeitos fixos dos 28 tipos da referência local e grupos de escolhas/distribuições para Blood Leech, Osiris, Scene Queen, Online Predator e Pay for Blood. Confirmação materializa uma disciplina, especialidade pendente e traços por origem; remoção/troca preserva outros efeitos, XP e danos. UI envia escolhas reais; validação exige pontos/limites de habilidade, restringe Feitiçaria de Sangue Bagger/Osiris a Tremere e Siren para Nosferatu, além de exigir override explícito para sangue-fraco. Orçamentos/formulário, cópia independente e APIs protegem metadados de origem. Testes parametrizados aplicam/reaplicam/revertem todos os 28 tipos.

468 testes/34 arquivos; tipos aprovados, lint zero erros/4 avisos, audit zero, scan/diff-check sem achados. Regras vêm exclusivamente dos arquivos locais, não de conferência independente dos livros. Achados históricos abaixo sobre ausência desses efeitos/seletores foram superados nesta entrega. A SPEC completa ainda depende de configuração/histórico refinados e poderes/regras contextuais; SQL e QA de navegador permanecem posteriores. Nenhum reset adicional, backfill automático ou commit.

## Atualização de segurança — 13/10/2026 11:54 BRT

Implementadas allowlist/rejeição de duplicatas de override, entrada de configuração estrita, autorização atual no serviço, revisão/projeção de campos e auditoria atômica de seleção/remoção/override. Configuração invalida aprovação/audita fichas elegíveis com predador da mesa; override retorna a rascunho. Escolhas/recursos preservados. Política/restrições rechecadas dentro da gravação em memória; removido backfill automático. 364 testes/29 arquivos aprovados, incluindo 12 casos de serviço em memória real e rotas negativas. SQL real continua backlog; replay exato de requisições, relatório mecânico refinado e efeitos completos ainda não concluídos. Achados antigos de ausência dessas proteções abaixo são históricos, não estado atual.

Data: 2026-10-12, BRT. Auditoria paralela à implementação de Fichas V5 e início de noite.

## Escopo e conclusão

A funcionalidade já possui implementação parcial extensa. Não está pronta para conclusão: o motor não concede todos os efeitos exigidos, o catálogo omite opções mecânicas e faltam garantias de consistência, revalidação e cobertura integrada. Esta auditoria não executou reset, migração, backfill ou chamadas a serviços externos.

A comparação mecânica usa exclusivamente `referencia-tipos-predacao-vtm-v5.md` deste diretório. A atribuição dos 18 tipos expandidos ao Players Guide e a fidelidade dos valores aos livros não foram verificadas em fontes oficiais.

## Matriz de prontidão

| Área | Implementado | Necessário |
| --- | --- | --- |
| Contratos e catálogo | 28 códigos, fontes opcionais, aliases e projeções separadas | Completar bônus, custos, alternativas, distribuição de pontos e restrições por clã da referência |
| Motor | Restrições Bagger/Farmer, aviso sangue-fraco, modificadores de Humanidade/Potência | Aplicar e reverter especialidades, pontos de disciplina, vantagens e falhas com origem rastreável |
| Escolhas | Validação de especialidade/disciplina e allowlist de códigos opcionais | Representar grupos obrigatórios, alternativas exclusivas e quantidades; impedir confirmação incompleta |
| Persistência | Configuração por campanha, seleção, pendências e ledger | Transação entre alteração e auditoria, controle de concorrência e tratamento de persistência sem registro atualizado |
| Jogador | Catálogo autenticado, seletor, resumo e remoção em rascunho | Escolhas mecânicas completas, confirmação dos efeitos, carregamento sincronizado e recuperação de falhas de rede |
| Narrador | Catálogo completo, configuração e formulário de override | Revisão contextual da ficha, incompatibilidades e revalidação ao alterar configurações ou overrides |
| Segurança | Autorização nas rotas específicas, DTO público com allowlist | Testes negativos integrados, escopo e allowlist de overrides, limites de entrada e atomicidade |
| Documentação | Requirements, design e tasks | Sincronizar implementação real, evidências e política de banco descartável |

## Evidências e lacunas

1. `lib/vtm-v5/predator-types/apply.ts:17`: armazena especialidade, disciplina e `optionCodes`, mas altera apenas Humanidade/Potência. A remoção também desfaz somente esses modificadores. Não há concessão real de pontos ou vantagens/falhas.
2. `components/predator-types/player-predator-selector.tsx:55`: a confirmação envia `optionCodes: []`. Não há seleção de alternativas ou distribuição de pontos. `validatePredatorChoices` aceita a lista vazia quando especialidade e disciplina são válidas.
3. `lib/vtm-v5/predator-types/catalog.ts:21`: Corporate Leech e a maioria dos expandidos não cadastram bônus/custos presentes na referência. Exemplos: Power Behind the Throne/Dull/Dark Secret, os efeitos de Confidant e Haven/Cell/Sadistic de Kidnapper.
4. A referência exige Feitiçaria de Sangue apenas para Tremere em Bagger/Osiris, exclusões de presas em Blood Leech/Consensualist e alternativas para Scene Queen. Essas escolhas e restrições não estão representadas integralmente no motor.
5. `app/api/characters/[id]/predator-type/override/route.ts:16`: aceita qualquer `ruleCode` limitado por tamanho, permite overrides ativos duplicados, revoga somente a última instância e não revalida ou retorna relatório atualizado. Definir regras permitidas e escopo por seleção/campanha.
6. `app/api/campaigns/[id]/predator-types/settings/route.ts`: `flaggedCharacters` conta qualquer ficha com código selecionado, sem calcular incompatibilidade real. Mudanças não produzem relatório atualizado por ficha.
7. `app/api/characters/[id]/predator-type/route.ts`: persistência e ledger continuam separados. As garantias transacionais adicionadas a comandos de XP em outra entrega não cobrem predadores.
8. `components/predator-types/master-review-panel.tsx:5`: exige UUID manual, sem apresentar seleção ou incompatibilidades. O catálogo oferece filtros por fonte/disponibilidade e busca textual, mas não filtro específico de compatibilidade.
9. `lib/predator-types.ts:68` e `app/api/migrate/route.ts:33`: há backfill legado. Design e task-014 também o exigem, em conflito com AGENTS, que proíbe backfill e preservação de dados legados nesta fase descartável. Replanejar antes de implementar esta SPEC; não executar o backfill como preparação.
10. `tasks.md` marca apenas task-001 em andamento apesar de código parcial para as demais fases. Reclassificar com evidências; existência de arquivos não comprova conclusão.

## Correções executadas na entrega paralela

Foi confirmada por leitura a inclusão de `predatorTypeCode` e `predador` em `PROTECTED_FIELDS` de `app/api/characters/route.ts:13`. O fluxo genérico passa a preservar a seleção anterior e impede gravação direta desses campos recebidos do cliente. Antes, POST/PUT podiam alterar a identidade sem a validação da rota específica.

Também foi confirmada por leitura a remoção de `predatorTypeRelationshipRequirements` na projeção pública de `app/api/characters/route.ts:70`, evitando exposição de pendências narrativas por essa resposta.

Estado dessas duas correções neste relatório: **implementadas; validação integrada pendente de consolidação pela entrega principal**. Os testes direcionados abaixo foram executados antes da consolidação dessas alterações e não devem ser usados como prova de seus novos comportamentos.

## Validação realizada

Comando: `npm test -- tests/predator-types-core.test.ts tests/predator-types-player-routes.test.ts tests/predator-types-master-routes.test.ts tests/character-predator-removal.test.ts`.

Resultado: **47 testes passaram, em 4 arquivos**, duração informada pelo Vitest de 1,43 s. Cobrem contagem/unicidade dos códigos, aliases, projeção pública, restrições básicas, idempotência de modificadores, autenticação/autorização selecionada, configuração, override e remoção.

Limites: as rotas usam principalmente mocks. Não comprovam concessão real dos efeitos, integridade do banco, concorrência, transação, revogação completa de overrides duplicados, bypass pelos fluxos genéricos após a correção ou responsividade/acessibilidade manual. Os testes de catálogo verificam contagem, não completude mecânica frente à referência.

## Prioridades de implementação

1. Consolidar testes das correções de proteção dos campos e projeção pública; testar IDs malformados, usuário externo, ficha fora de rascunho e recursos de outros usuários.
2. Completar catálogo e contratos de opções, conferindo a referência por tipo e registrando informação que ainda depende de fonte oficial. Modelar restrições por clã, alternativas e distribuição de pontos.
3. Implementar concessão/reversão com origem por seleção, preservando efeitos externos e sem duplicação; garantir transação com ledger e controle de concorrência.
4. Revalidar configuração e overrides, limitar regras/escopo e impedir duplicação ativa; manter regra original auditável.
5. Integrar escolhas e revisão contextual nas interfaces e validar teclado, mensagens, falhas de rede e larguras previstas.
6. Substituir plano de backfill pela preparação descartável autorizada no AGENTS, sincronizar tasks/design e executar validações funcionais, segurança, tipos, lint, build e auditoria de dependências antes de concluir.
