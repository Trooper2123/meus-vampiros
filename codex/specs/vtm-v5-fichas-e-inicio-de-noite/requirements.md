# Requisitos: Fichas V5 e início de noite

## 1. Contexto

Seletor de especialidades: opções derivadas de habilidades conhecidas, pontos inteiros 1–5, limite disponível e concessão compatível; aliases não multiplicam habilidades. Habilidades zero/inválidas/desconhecidas/conflitantes não elegíveis. Edição atualiza prévia; confirmar exige habilidades salvas e elegibilidade/revisão autoritativas. Falha não simula envio/custo. API retorna diagnóstico.

QA manual visual/acessibilidade/responsividade é desejável e fica para etapa posterior, conforme ../../backlog/qa-visual-responsividade.md; critérios de inspeção visual abaixo não constituem gate do commit atual. Testes de segurança, autorização e validações automatizadas continuam obrigatórios.

Escopo atualizado em 18/10: runtime usa PostgreSQL; testes SQL dependem do banco isolado configurado pelo desenvolvedor. Não executar limpeza automática nem aplicar schema/seed sem destino seguro confirmado e autorização específica. Critérios SQL e testes funcionais/de segurança fazem parte da validação da entrega; nenhum requisito de segurança alto/crítico dispensado.

O backlog `../../backlog/12102026` define cinco entregas P0. Atualmente existem criação/validação de fichas, um catálogo de predadores, metadados de atributos secundários, edição de recursos escalares e um ledger genérico. Isso não substitui especialidades estruturadas, catálogo completo de clãs, aplicação de todos os efeitos de predadores, trilhas de dano, concorrência ou rotina Awake.

## 2. Objetivos

- Cobrir todos os critérios do backlog com regras verificáveis e autoria dos efeitos.
- Separar escolhas de criação, alterações por XP, recursos atuais, máximos e condições.
- Centralizar cálculo, autorização, aleatoriedade, auditoria e controle concorrente no servidor.
- Permitir ficha independente quando a operação não depende de campanha; Awake exige uma campanha e seu Narrador.

## 3. Fora do escopo

- Implementar todo o combate, videochamada, calendário, recuperação automática de todas as formas de torpor ou fontes opcionais ainda não autorizadas.
- Reescrever os fluxos de itens/XP nesta entrega de planejamento. Seu diagnóstico consta em `verification-items-xp.md`; correções relacionadas são pré-requisitos quando afetarem a implementação.
- Migrar/backfill ou preservar dados legados no provider descartável em memória. O reset obrigatório é exclusivo de memória; não limpar PostgreSQL, autenticação ou recursos externos. Alterações de schema/dados persistentes exigem escopo e autorização específicos, com preservação de dados aplicável.
- Conceder acesso à campanha por simples conhecimento de um UUID.

## 4. Histórias de usuário e aceite

### US-001 — Especialidades de habilidades

**Como** jogador, **quero** escolher e visualizar especialidades ligadas às minhas habilidades, **para** usá-las corretamente na criação e nas rolagens.

1. A ficha mantém habilidade, nome, origem, custo, estado de aprovação e autor de cada especialidade.
2. Ao adquirir o primeiro ponto em Academics, Craft, Performance e Science, gerar o direito à especialidade gratuita correspondente; aumentar/repetir a gravação não duplica o direito. Mapear esses nomes para os identificadores reais de habilidades do aplicativo.
3. Criar um direito gratuito adicional na criação e outro quando o predador escolhido o conceder. Seleção automática significa disponibilizar os direitos/opções corretos; o sistema não inventa o texto ou escolhe arbitrariamente pelo jogador.
4. Opções personalizadas ficam pendentes até aprovação do Narrador da campanha. Fichas independentes podem registrar a proposta, mas não simular aprovação de um Narrador inexistente.
5. Validar habilidade existente, pontos necessários, limite por habilidade e duplicatas normalizadas. Corebook p.159–160: limite geral igual aos pontos, exceto Ofícios, que permite mais especialidades que pontos; manter exigência de habilidade positiva. Regras comunitárias não são ativadas sem configuração explícita.
6. Especialidade nova por progressão custa 3 XP, calculados no servidor; não usar XP negativo, duplicar gasto em retry ou ativar compra sem saldo/aprovação exigida.
7. Uma especialidade aprovada e aplicável concede +1 dado; no máximo uma especialidade por rolagem. O servidor confirma personagem, habilidade e aplicabilidade, sem aceitar um bônus arbitrário do cliente.
8. Exibir opções, origem, pendências e mensagens em português; erros de autorização não expõem especialidades de terceiros.

### US-002 — Clãs completos

**Como** jogador/Narrador, **quero** selecionar clãs conforme as fontes habilitadas, **para** conhecer disciplinas, Bane, compulsão e restrições.

1. Usar `referencia-clas-vtm-v5.md` e o ruleset da campanha após localizar/conferir a referência.
2. Catálogo versionado possui código estável, fonte, disciplinas disponíveis, Bane, compulsão, características especiais e exceções.
3. Caitiff e Thin-blood seguem seus fluxos próprios; não receber automaticamente Bane, compulsão ou disciplinas de um clã fictício.
4. Selecionar/substituir clã recalcula apenas efeitos provenientes dessa escolha, sem duplicar bônus ou apagar compras por XP. Incompatibilidades existentes são apresentadas, sem sobrescrita silenciosa.
5. Dicas e informações exclusivas do Narrador são filtradas no backend, inclusive em detalhes, busca, validação e eventos.
6. A ficha/resumo apresenta características e restrições públicas, com mensagens de fontes desabilitadas.

### US-003 — Predação com todos os efeitos

**Como** jogador, **quero** aplicar minha escolha de predação, **para** receber suas especialidades, disciplinas, vantagens, defeitos e modificadores corretamente.

1. Reutilizar o catálogo existente e habilitação de fontes por campanha; regra padrão explícita para personagens independentes.
2. Validar escolhas e exceções de recém-abraçados/Thin-blood conforme a fonte confirmada; não tratar avisos como aprovações.
3. Aplicar no servidor todos os efeitos definidos: especialidade, disciplina, vantagem, defeito, Humanidade e outros modificadores existentes no catálogo.
4. Cada efeito mantém origem, versão, valor anterior/aplicado e evento de auditoria. Mesmo comando repetido não aplica bônus outra vez.
5. Substituir/remover escolha desfaz somente efeitos daquela origem, preservando perdas de Humanidade, danos, compras por XP e ajustes autorizados posteriores. Efeitos já consumidos ou alterados exigem resolução explícita, sem saldo negativo ou remoção de compras independentes.
6. Alteração em ficha em uso segue aprovação/regras da campanha; jogador não altera overrides do Narrador.
7. Respostas ao jogador e ao Narrador são distintas; nenhum campo privado aparece no payload público.

### US-004 — Recursos durante a sessão

**Como** participante autorizado, **quero** ajustar recursos pelo resumo, **para** acompanhar a sessão sem abrir o formulário completo.

1. Separar máximos, dano superficial, dano agravado e valores atuais/derivados. Vitalidade máxima = Vigor + 3; Vontade máxima = Determinação + Compostura.
2. Representar Fome, danos em Vitalidade/Vontade, Humanidade, manchas e condições temporárias quando habilitadas. Dano e capacidade de agir seguem regras V5 verificadas, sem inventar recuperação automática.
3. Edição de atributos não recupera recursos consumidos nem remove danos/manchas.
4. Toda mudança exige autenticação, autorização por personagem/campanha, motivo, revisão esperada e limites mecânicos validados no servidor.
5. Humanidade/manchas são controladas pelo Narrador ou por fluxo de solicitação autorizado; propriedade da ficha não implica aprovação de alteração narrativa.
6. Persistir imediatamente com autor, motivo, antes/depois e versão. Atualização rejeitada não deve aparecer como salva.
7. Duas alterações baseadas na mesma revisão não podem sobrescrever uma à outra: conflito retorna 409 e a UI recarrega o estado.
8. Formulário, resumo e outras visualizações convergem para a mesma revisão após uma alteração confirmada. Canais em tempo real, se usados, verificam participação no servidor e revogam acesso quando necessário.

### US-005 — Awake: iniciar nova noite

**Como** Narrador da campanha, **quero** selecionar vampiros e iniciar a noite, **para** registrar seus despertares e consequências.

1. Exigir campanha e autoridade de Narrador; sessão real vinculada é opcional. Data da crônica é independente da data real da sessão.
2. Apresentar seleção, Fome, estado e impedimentos; confirmar antes de executar. Personagens não selecionados não são alterados.
3. Validar vínculo, elegibilidade e autorização de todos os IDs antes de iniciar. Personagens independentes, de outra campanha, mortos definitivamente ou não vampiros não são processados como despertares normais.
4. Despertar normal realiza Rouse Check no servidor: 6–10 é sucesso e mantém Fome; 1–5 aumenta Fome quando inferior a 5.
5. Falha com Fome 5 mantém Fome em 5, entra em TORPOR e registra causa HUNGER. Não produzir Fome 6 nem resultado de despertar normal.
6. Personagem estaqueado não recupera capacidade normal de agir. Torpor preexistente mantém causa/condições e não é removido pelo botão Awake. Casos não automatizados são registrados como impedimento/intervenção do Narrador.
7. Persistir noite, seleção, rolagem, estado antes/depois, autoria, ruleset e resultado individual. Exibir resumo final e permitir consulta posterior autorizada.
8. Mesma chave/mesmo payload retorna a operação anterior; mesma chave/payload diferente retorna 409. Nenhum personagem recebe dois resultados para a mesma noite, inclusive em retries concorrentes.
9. O lote confirma noite, dados e efeitos atomicamente. Retry reutiliza resultados de operação confirmada; rollback não conserva nem apresenta dados não confirmados e nova tentativa pode gerar outra amostra. O servidor não aceita dado, sucesso ou Fome final enviados pelo cliente.

## 5. Regras comuns

### Dependência de itens — decisão do usuário

Usuário pode criar itens de uma ficha independente e mantê-los em memória como rascunhos. Não exigir uma mesa nem aprovação de Narrador inexistente para preparar esses itens. Ao ingresso efetivo da ficha em uma mesa, encaminhar os rascunhos à aprovação do Narrador dessa mesa, com autoria preservada, origem jogador e estado pendente definidos no servidor. Validar propriedade/vínculo e impedir duplicação em retries. Falha de envio preserva o rascunho e não aparece como sucesso; consulta vazia não deve descartá-lo antes do encaminhamento. O caráter temporário da memória deve ser indicado, sem prometer persistência entre recargas/reinícios que não tenha sido implementada. Esta decisão não permite forjar origem Narrador nem escolher campanha arbitrária.

- RB-001: autorizar no servidor leitura, criação, aprovação, alteração e execução, incluindo tentativas por UUIDs de terceiros.
- RB-002: origem dos efeitos distingue regra inicial, clã, predador, XP e ajuste autorizado; recomputação não reaplica eventos anteriores.
- RB-003: regras e fontes são fixadas por versão da campanha/operação; mudança de ruleset não reinterpreta silenciosamente eventos já registrados.
- RB-004: pré-requisitos de integridade, testes e segurança são obrigatórios para concluir tarefas; críticos/altos não podem ser dispensados.
- RB-005: antes de implementar esta spec, confirmar banco descartável, limpar uma vez, aplicar schema/seeds, validar integridade, registrar em tasks/CHANGELOG. Se não confirmado ou reset falhar, não começar código.

## 6. Requisitos não funcionais

- Segurança: OWASP Top 10/ASVS como checklist; sessão válida, matriz de permissões no backend, SQL parametrizado, validação de tipos/limites, proteção CSRF adequada à autenticação, rate limiting em comandos sensíveis e nenhum segredo ou dado privado em logs/respostas.
- Integridade: transações para efeitos/XP/recursos, chaves idempotentes, revisão otimista e constraints de unicidade; provider de memória com comportamento equivalente para testes.
- Acessibilidade: WCAG 2.1 AA, teclado, foco, rótulos, erros e status acessíveis, confirmação de ações sensíveis.
- Interface: português do Brasil, tokens/padrões de `UI-GUIDE.md` e `design-system.md`, estados loading/vazio/erro/conflito e validação em 390/768/1280 px.
- Operação: limitar tamanhos de texto, listas e seleções; definir limites de lote de Awake após teste de carga e registrar a configuração no design.

## 7. Dúvidas e dependências abertas

- [ ] Localizar e validar referência de clãs e versões/fontes oficiais, incluindo exceções de especialidades e recém-abraçados.
- [ ] Definir aprovação de especialidades/alterações narrativas de fichas independentes e política de reavaliação ao entrar em campanha.
- [ ] Definir autoridade para dano/Fome e transferência de controle de ficha; Humanidade/manchas permanecem restritas por padrão.
- [ ] Definir formato de data fictícia e se pode haver mais de uma noite por data; padrão técnico é número sequencial por campanha, sem presumir unicidade da data.
- [ ] Definir condições temporárias iniciais e limites da automação de torpor; recuperação automática não integra o escopo inicial.
- [ ] Confirmar política de aleatoriedade/versionamento do adaptador de dados e recuperação após falha antes da gravação do resultado.
- [ ] Resolver falhas de itens/XP e achados críticos/altos de dependências antes de aprovar a entrega funcional.

## 8. Decisões provisórias e estado da entrega

- Humanidade/manchas exigem Narrador autorizado. Aplicar especialidade à rolagem também exige confirmação de aplicabilidade pelo Narrador; o bônus é calculado pelo servidor e limitado a +1.
- Operações Awake usam transação de lote com rollback completo. Idempotência conserva somente resultado confirmado; não há retomada individual de dado cuja gravação foi revertida.
- Domínio de especialidades e elegibilidade/despertar foram implementados e cobertos pela suíte de 332 testes informada pela entrega principal, anterior à consolidação final. APIs, serviços e interfaces correspondentes existem, mas suas tarefas permanecem bloqueadas por integração PostgreSQL real, QA e segurança ainda pendentes.
- Clãs e predação completa aguardam referência/exceções e materialização integral dos efeitos; consultar `../vtm-v5-predator-type/readiness.md`.
- Autorização de itens e XP foi corrigida parcialmente. Encaminhamento de rascunhos no ingresso e idempotência de atribuição de itens continuam pendentes; não considerar US-003 ou a dependência de itens concluídas.
