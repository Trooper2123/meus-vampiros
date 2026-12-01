# Workflow — autopreenchimento

Dispensa de aprovação em ficha independente: completed. Pertences, especialidades gratuitas/XP, predação, cópia e uso público de especialidade; validação, custo, autorização e revisão nas mesas preservados. 591 testes/46 arquivos aprovados; TypeScript, build e lint sem erros (4 avisos anteriores), audit sem vulnerabilidades e revisão de segurança/diff focada concluída. Continuação da SPEC, sem repetir reset. Vínculo futuro deve reavaliar aprovações no contexto da mesa; sem migração de registros antigos em memória. QA visual/SQL posteriores.

Resumo mostra somente itens nomeados/preenchidos, sem placeholders Sem nome nem seções vazias: completed. Filtragem só de apresentação, dados/valores zero válidos preservados. 584 testes/46 arquivos, TypeScript/lint/build aprovados (4 avisos anteriores), audit sem vulnerabilidades; QA manual posterior.

Colisão DISCIPLINE_POWER_REQUIRED-disciplines confirmada e corrigida: completed. Todos os erros/códigos/campos mantidos, chaves de erros/avisos distintas por posição no snapshot. 24 testes específicos, assert JSX, TypeScript e lint aprovados; QA de navegador/build não repetidos para correção de chave sem mudança de regra/API.

Edição de poderes em disciplinas concedidas com powers vazio corrigida: completed. Slots inicializados pelo nível, objetos independentes, poderes existentes/notas preservados, sem escolhas automáticas. 569 testes/45 arquivos, TypeScript/lint/build aprovados (4 avisos anteriores), audit sem vulnerabilidades; QA manual posterior.

Contar vantagens/defeitos de clã/predação nos totais de preenchimento conforme decisão do usuário: completed. UI e normalização/validador alinhados, sem desconto por origem; limites/mínimos do perfil preservados. 563 testes/45 arquivos, TypeScript/lint/build aprovados (4 avisos anteriores), audit sem vulnerabilidades. QA manual posterior; sem novo reset.

Legenda manual em vermelho e feedback contextual junto ao botão de concessão gratuita (nome/habilidade, XP e aprovação real): completed. Destaque da linha afetada, estados de processamento e erro visíveis; nenhuma mudança em pontos da habilidade/aprovação. 561 testes/45 arquivos, TypeScript/lint/build aprovados (4 avisos anteriores), audit sem vulnerabilidades. QA manual posterior; sem novo reset.

Limpar a aba Disciplinas: concessões primeiro, demais preenchidas depois e um espaço vazio (limite vigente de sete), botão de adicionar e instruções por perfil conforme regras existentes. Status: completed. 19 testes específicos; suíte 559 testes/45 arquivos, TypeScript/lint/build aprovados (4 avisos anteriores). Sem novas regras/permissões nem descarte de dados; QA manual posterior; sem novo reset.

Concessões automáticas em azul e atualização após confirmar clã/predação, inclusive primeiro salvamento: completed. Origens públicas registradas reutilizadas, pontos manuais preservados, sem pontos/poderes inventados ou novo reset. 548 testes/44 arquivos, tipos/build/lint aprovados (4 avisos anteriores), audit sem vulnerabilidades. QA manual posterior.

Ajuste: confirmação de predação sem salvamento manual prévio, com comunicação de salvamento automático/falha real. Status: completed. 9 testes e lint aprovados; não aplicar efeitos se o salvamento automático falhar. Build/QA manual não repetidos para este ajuste de mensagem.

Ajuste do seletor de predação: catálogo recolhe após selecionar, reabre por botão e confirmação explícita vem após alternativas. Status: completed; 14 testes específicos, TypeScript e lint aprovados. Permissões/API preservadas, salvamento inicial usa ID retornado; foco/erros acessíveis. Build/QA manual não repetidos; sem novo reset.

Ajuste solicitado: Nome e Sire movidos para o topo da Identidade, antes dos seletores, sem duplicar inputs. Status: completed. 8 testes específicos e lint aprovados; ajuste visual sem novos cálculos/permissões ou reset. Build/QA manual não repetidos.

Implementação inicial dos cálculos solicitada. Tabela 0–5 fornecida pelo backlog adotada como referência local CORE_V5, sem alegar conferência independente dos livros. Níveis 6–10, Companion, modificadores e ações mecânicas posteriores.

Preparação PS-003 completed: 13/10/2026, processo test-memory isolado pelo script vigente; 8 fichas/3 mesas, seeds e integridade OK. Nenhum banco externo ou servidor aberto alterado. Sem repetir reset por tarefa.
PS-004/PS-006/PS-007 completed somente no recorte cálculo/projeção pública CORE_V5 0–5 e controles de campos derivados. 23 testes específicos e suíte 544 testes/43 arquivos aprovados; tipos/build/lint aprovados (4 avisos anteriores), audit sem vulnerabilidades e review sem bloqueios do recorte. Demais regras/integrações/perfis e validação refinada de geração permanecem pending; não considerar SPEC inteira concluída.

| Task | Resultado / validação | Dependência | Status |
|---|---|---|---|
| PS-001 | Conferir tabela, fontes por linha e exceções; listar lacunas 6–10/Companion/vantagem não identificada | nenhuma | pending |
| PS-002 | Mapear callers, DTOs, limites de geração e perfil da campanha; definir critérios suportados | PS-001 | pending |
| PS-003 | Preparar memória isolada uma vez, seeds/integridade; evidência em 13/10/2026 registrada acima, sem repetir reset | preparação compartilhada autorizada | completed |
| PS-004 | Catálogo CORE_V5 0–5/calculador puro conforme referência local, testes de linhas e erro das ausentes | PS-003 | completed |
| PS-005 | Alimentação estruturada e modificadores por categoria somente com fonte conferida; testar isolamento | PS-004 | pending |
| PS-006 | API/controles de derivados e cálculo autorizados, 401/403/BOLA e preservação de Fome/dano; limites refinados/perfil da mesa posteriores | PS-004 (entrega inicial sem modificadores) | completed |
| PS-007 | Criação/edição/resumo somente leitura CORE_V5, cálculo único/erro explícito; troca de perfil futura | PS-006 | completed |
| PS-008 | Surto/cura/Disciplina/Rouse beneficiado e perdas/limites/retry; Awake sem benefício indevido | PS-006 | pending |
| PS-009 | Gravidade/clãs e auditoria; testar Caitiff/sangue-fraco e snapshots históricos | PS-008 | pending |
| PS-010 | Regressão, tsc, lint, build, audit/segredos/pre-commit-review; atualizar documentação | PS-007, PS-009 | pending |

Marcar in_progress antes de editar, completed após evidências; falha obrigatória blocked. Não habilitar regra sem fonte; níveis ausentes não bloqueiam automaticamente as linhas verificadas. QA manual posterior, não gate obrigatório. Nenhuma tarefa concluída por mera proposta.
