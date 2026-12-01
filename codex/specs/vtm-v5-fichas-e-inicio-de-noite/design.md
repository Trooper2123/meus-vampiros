# Design: Fichas V5 e início de noite

## 1. Visão geral

Camada de domínio compartilhada para regras de criação e estado de sessão, com serviços transacionais no servidor. Separar fontes de regras, concessões de criação, compras por XP, aplicação de efeitos, recursos atuais e rotina de noite. Esta spec complementa, sem duplicar os motores de `vtm-v5-character-rules`, `vtm-v5-predator-type` e `game-upgrade`.

## 2. Estado atual verificado

- `lib/vtm-v5/normalize.ts`, `presets.ts` e `validation.ts`: criação e validação básica; especialidades/clãs completos ainda não são domínios estruturados.
- `lib/vtm-v5/predator-types/`: catálogo, validação, escolhas e modificadores; `apply.ts` registra escolha e altera Humanidade/Potência, mas não materializa sozinho todos os bônus de disciplina/especialidade/vantagem/defeito.
- `lib/vtm-v5/secondary-attributes.ts`: máximos e Humanidade inicial; máximos já podem aparecer no resumo. Não representa sozinho manchas, condições ou trilhas completas de dano.
- `app/api/characters/resources/route.ts`: atualiza recursos escalares; falta contrato de revisão/motivo e transação com histórico por alteração.
- `lib/characters.ts` e `lib/db.ts`: fichas, XP agregado e ledger genérico existente.
- `../character/awake.md`: referência funcional detalhada; nenhum serviço/tabela de noites ou motor server-side de rolagens localizado nesta verificação.
- `verification-items-xp.md`: diagnóstico independente dos fluxos atuais de itens/XP; achados não significam correções realizadas.

## 3. Arquitetura proposta

| Componente proposto | Responsabilidade | Entrada/saída |
|---|---|---|
| Domínio de especialidades | Direitos gratuitos, escolhas, limites e aprovação | Ficha/ruleset → concessões e pendências |
| Catálogo versionado de clãs | Regras e projeções por perfil | Código/fonte/perfil → dados autorizados |
| Serviço de efeitos de criação | Aplicar/reverter efeitos de clã/predador pela origem | Comando/revisão → nova revisão/eventos |
| Serviço de progressão | Comprar especialidade, validar saldo e autoria | Comando idempotente → gasto de 3 XP ou erro |
| Serviço de recursos | Dano, Fome, Humanidade/manchas/condições | Comando/motivo/revisão → estado e evento |
| DiceRollService + DiceProvider | Montar pool/interpretar regras; gerar dados no servidor | Intenção de rolagem → resultado persistido |
| AwakeService | Reservar noite, seleção e processamento individual | Campanha/data/IDs/chave → operação e resultados |
| DTOs jogador/Narrador | Filtrar campos privados no backend | Entidade + autoridade → payload permitido |

A biblioteca de dados proposta em `../game-upgrade/spec.md` não está instalada atualmente e não deverá decidir permissões, alterar recursos ou definir consequências V5. Escolha/versionamento da dependência exige auditoria antes da implementação.

### 3.1 Fluxo padrão de comando

1. Autenticar, validar payload/origem e autorizar todos os recursos referenciados.
2. Carregar estado e ruleset no servidor; verificar revisão e chave idempotente.
3. Calcular efeitos/custo, rejeitando saldo insuficiente ou incompatibilidade.
4. Transacionar estado, origem dos efeitos, XP e evento; atualizar revisão uma única vez.
5. Responder com DTO autorizado; invalidar caches/recarregar resumo e formulário. Em 409, apresentar conflito e estado atual, sem retry que sobrescreva automaticamente.

## 4. Modelo de dados e preparação

Modelo proposto; nomes/tipos finais devem ser conciliados com o schema existente antes de código:

- `characters`: revisão monotônica para concorrência; recursos mecânicos separados do JSON editorial, com uma fonte autoritativa por campo.
- `character_specialties`: personagem, habilidade, nome normalizado, origem/grant, aprovação, autor, custo XP e ruleset. Unicidade por personagem/habilidade/nome normalizado; FK para concessão quando gratuita.
- `character_rule_grants`: direitos gratuitos com origem/versionamento. Uma concessão não pode ser consumida por duas escolhas. Não perder direito por repetir um save.
- `character_rule_effects`: origem, código, valor, comando, revisão e estado de aplicação/reversão. Unicidade por concessão/código evita dupla aplicação; reversão gera evento, não apaga compras de outra origem.
- Estado de recursos: Fome 0–5; máximos derivados; danos superficiais/agravados; Humanidade 0–10; manchas e condições. Constraints e fórmulas de danos/impairment dependem de regras oficiais verificadas, não da suposição de simples subtração genérica.
- Ledger/eventos existentes: ampliar contratos de payload com autor, motivo, antes/depois, ruleset e revisão. Eventos econômicos de XP são imutáveis; saldo e gasto são validados/transacionados, não um total arbitrário enviado pelo jogador.
- `chronicle_nights`: campanha, número sequencial, data da crônica, status, autor, timestamps, chave idempotente, hash canônico do payload e ruleset.
- `night_awakenings`: noite/personagem único, estado/Fome antes e depois, status, resultado de dado persistido, causa/impedimento e timestamps.
- `character_conditions`: ACTIVE/DAY_SLEEP/STAKED/TORPOR/FINAL_DEATH, com causa de torpor HUNGER/DAMAGE/VOLUNTARY e requisitos de recuperação.

Constraints: `UNIQUE(campaign_id, night_number)`, `UNIQUE(campaign_id, idempotency_key)`, `UNIQUE(night_id, character_id)` e no máximo uma noite PROCESSING por campanha. Unicidade por data não será aplicada antes de decisão de produto. IDs estrangeiros precisam pertencer à campanha autorizada.

Preparação obrigatória ao iniciar implementação: confirmar processo dev/test usando exclusivamente provider em memória; reset único em memória com script existente se houver; inicializar modelo e seeds de Narrador, jogadores A/B, duas campanhas, independentes, vampiros elegíveis, estaqueado, torpor e Fome 5; verificar relações, permissões e saldos. Registrar execução em tasks/CHANGELOG antes de qualquer tarefa de código. Não resetar para entrega documental ou retomada. Não criar backfill/migração para memória descartável. PostgreSQL persistente não é alvo dessa preparação: aplicação de schema/migração/seeds exige escopo e autorização específicos. Testes SQL continuam separados e não autorizam limpeza automática externa.

## 5. Contratos de API propostos

Nomes propostos, ainda não implementados. Route Handlers devem seguir a documentação instalada do Next.js (`params` assíncronos quando dinâmicos). A UI não deverá consumir dados privados e tentar ocultá-los depois.

| Contrato | Autoridade | Conteúdo/resultado |
|---|---|---|
| GET catálogo de clãs por campanha/personagem | Usuário autorizado no contexto | DTO público ou narrativo conforme autoridade real na campanha |
| POST especialidade da ficha | Proprietário ou Narrador autorizado | Habilidade, escolha/concessão ou compra, revisão, motivo/chave; pending ou ativada conforme regra |
| PATCH aprovação de especialidade | Narrador da campanha | Aprovar/devolver com justificativa; jogador não aprova a própria proposta |
| POST/DELETE escolha de predador existentes | Proprietário com estado permitido; revisão narrativa quando exigida | Escolhas validadas e efeitos por origem transacionados; nenhum bônus/override livre |
| PATCH `/api/characters/resources` | Matriz de permissão por campo | `characterId`, `expectedRevision`, `reason`, mudanças tipadas; estado/revisão/evento autorizados |
| POST intenção de rolagem | Proprietário/Narrador autorizado | IDs de habilidade/especialidade, dificuldade/modificadores autorizados; servidor monta pool e gera resultado |
| POST `/api/campaigns/[id]/nights/awake` | Narrador dessa campanha | Data da crônica, IDs selecionados, `Idempotency-Key`; operação persistida e resultados/estado |
| GET operação/resultado de noite | Narrador; eventual DTO de jogador apenas para seu resultado público | Nunca revelar rolagem secreta, modificador oculto ou impedimento privado de outro jogador |

Erros padronizados: 400 formato/tipo/limite inválido; 401 sem sessão; 403 sem autoridade; 404 inexistente para usuário autorizado; 409 conflito de revisão/idempotência/estado; 422 incompatibilidade mecânica/saldo insuficiente; 429 limite sensível; 500 mensagem genérica, sem SQL/tokens. Request IDs internos não autorizam leitura por terceiros.

## 6. Awake e recuperação de falhas

1. Validar a seleção completa, eliminar duplicatas e canonizar o payload (IDs ordenados para o hash).
2. Reservar número/noite/chave sob lock/transação; comando com mesma chave e outro hash recebe 409. Data real e fictícia são campos diferentes.
3. Gravar seleção e snapshots; criar um processamento por personagem. Mortos/não vampiros/outros vínculos são rejeitados; torpor preexistente é tratado como impedimento específico, não despertar normal.
4. Processar o lote inteiro em uma transação: noite, dados, consequências, revisões e eventos são confirmados juntos. Falha em qualquer ficha reverte o lote; nenhum resultado revertido aparece como confirmado.
5. Retry reutiliza operação e resultados já confirmados. Após rollback, a amostra não confirmada não é conservada e uma tentativa posterior pode gerar outro dado. Não há promessa de retomada individual de amostra não persistida nem seed exposta no DTO. A integração PostgreSQL e concorrência real ainda precisam ser validadas.
6. Sucesso preserva Fome. Falha com Fome <5 incrementa uma vez. Falha com Fome 5 preserva 5 e cria torpor HUNGER. Estaqueado mantém restrição; torpor existente nunca é removido automaticamente.
7. Agregar concluídos/impedidos/falhas, disponibilizar resumo e retomada sem reexecutar resultados confirmados.

## 7. Interface e acessibilidade

- Formulário/resumo: especialidades por habilidade, concessões restantes, origem dos efeitos, informações públicas de clã/predador, XP disponível e pendências de aprovação.
- Trilhas: máximos e dois tipos de dano separados; Fome, Humanidade/manchas e condições com permissões por campo. Solicitar motivo quando aplicável.
- Awake: acesso contextual exclusivo do Narrador, seleção explícita, confirmação, progresso por ficha, impedimentos e resumo recuperável após recarregar.
- Loading, vazio, erro, conflito e desabilitado com mensagens PT-BR; labels/aria, foco, teclado e feedback de sucesso apenas após persistência.
- Tokens e padrões de `UI-GUIDE.md`/`design-system.md`; QA em 390/768/1280 px. Revalidação/SWR ou canal autorizado garante convergência; push em tempo real não é pré-requisito se leitura após atualização resolver a sincronização.

## 8. Segurança e matriz de permissões

| Operação | Proprietário/jogador | Narrador da campanha | Terceiro/Narrador de outra campanha |
|---|---|---|---|
| Ler ficha/opções públicas | Própria/autorizada | Participantes conforme regras | Negado |
| Propor especialidade personalizada | Própria, sem aprovar | Permitido | Negado |
| Aprovar exceção/alterar Humanidade/manchas | Solicitação, sem efeito definitivo | Permitido com motivo | Negado |
| Alterar Fome/dano | Apenas conforme política confirmada | Permitido no contexto | Negado |
| Comprar especialidade | Própria, saldo/regra validados | Conforme autoridade específica | Negado |
| Awake/resultado narrativo | Negado; no máximo resultado público próprio | Permitido nessa campanha | Negado |

Revalidar participação/estado no momento da transação. Não confiar em `origin`, `role`, `approved`, saldo, resultado de dado ou IDs de campanha enviados pelo cliente. SQL parametrizado, limites de payload/lote, CSRF/origin e sessão conforme autenticação, rate limit de comandos sensíveis, logs sem dados privados. Testar IDOR/BOLA, escalada jogador→Narrador, canais/eventos e respostas de erro. Achados atuais de itens/XP e a auditoria anterior de dependências impedem aprovação funcional até correção/verificação.

## 9. Estratégia de testes

- Domínio: concessões gratuitas/limites/3 XP; +1 especialidade única por roll; clãs/exceções/fontes; aplicação/reversão de efeitos idempotentes; máximos/danos/manchas; Rouse 1/5/6/10, Fome 0/4/5, torpor/estaqueado e não selecionados.
- Integração memória/PostgreSQL descartável: transações, saldo/gasto, FKs, revisão conflitante, duplicação de comando, resultado persistido antes do efeito, falha parcial e retry concorrente.
- Segurança: 401, 403, IDs de outra ficha/campanha, falsa aprovação/XP/bônus/roll enviado pelo cliente, campos narrativos privados, payloads inválidos e eventos não autorizados.
- UI: fluxo de escolhas e aprovação, erro sem falso sucesso, saldo insuficiente, conflito, atualização entre telas, confirmação e resumo de Awake, layout/teclado/leitor de tela.
- Comandos: testes específicos por módulo; `npm test`, `npx tsc --noEmit`, `npm run lint`, `npm run build`, `npm audit --json`, scan de segredos e skill `pre-commit-review`. Registrar resultados em tasks/CHANGELOG; qualquer validação obrigatória indisponível mantém a tarefa blocked.

## 10. Riscos e decisões

Execução: a confirmação do ambiente e a preparação em memória são independentes de decisões de clã/recursos. Correções de itens/XP com regras explícitas podem prosseguir depois da preparação; catálogo de clãs e operações com política essencial indefinida continuam bloqueados. O script `scripts/prepare-v5-development.mjs` recusa produção ou DATABASE_URL efetivo, carrega configuração local sem imprimir segredos, reinicializa apenas seu processo e cria fixtures de dois Narradores/jogadores, campanhas distintas e condições especiais. Alterações futuras de schema serão validadas por módulo sem repetir limpeza; nenhum servidor aberto é reinicializado por esse script.

Decisão do usuário para itens independentes: permitir rascunho em memória sem campanha. `campaignId: null` e ausência no painel do Narrador são estados esperados antes do vínculo. O ingresso efetivo da ficha, após as validações/aprovações do vínculo, dispara encaminhamento dos rascunhos à mesa autorizada. O servidor confirma propriedade, cria itens/solicitações pendentes com origem jogador e chave estável por rascunho/mesa, e confirma o envio antes de remover o rascunho local. Retry não duplica; falha conserva o conteúdo e apresenta erro. Não usar fallback local para simular aprovação ou persistência bem-sucedida. A implementação deve declarar se a memória é apenas temporária ou se existe armazenamento adicional para recuperação; não assumir que memória de componente e provider em memória tenham a mesma duração.

| Risco | Impacto | Mitigação |
|---|---|---|
| Referência de clãs ausente/regras ambíguas | Mecânicas incorretas | Bloquear catálogo afetado até fonte confirmada |
| Reaplicar/remover efeito sem origem | Bônus duplicados/perda de XP | Concessões e efeitos rastreados por origem/versionamento |
| Jogador altera aprovação/XP/estado narrativo | Escalada de privilégios | Políticas específicas e DTOs filtrados no servidor |
| Saves concorrentes de JSON inteiro | Perda de dano/estado | Comandos parciais tipados, revisão e transação |
| Retry de Awake gera novo dado/efeito | Corrupção de Fome/torpor | Resultado durável e unicidade por noite/personagem |
| Dependências críticas/altas conhecidas | Entrega insegura | Corrigir/revalidar antes de aprovação; sem exceção automática |

Decisões de planejamento: reutilizar specs existentes; não reiniciar banco durante autoria documental; referência de clãs ausente é bloqueio explícito; itens/XP são diagnóstico paralelo separado. Aprovações de narrativa e recuperação de torpor não são inferidas da propriedade ou existência de sala LiveKit.

## 11. Estado implementado e políticas provisórias

Habilidades/especialidades: lib/vtm-v5/skills.ts centraliza IDs/rótulos, aliases e pontos 0–5. specialtyView fornece skillValidation e eligibility por compra/grantId; eligibleSpecialtySkills compartilha critérios de pontos/limite/concessão/opções. Comando mantém validação autoritativa. Formulário carrega rótulos e salva chaves canônicas; merge parcial substitui aliases correspondentes. draftSkills regenera prévia sem conceder efeito; submit salva alterações, relê API e usa revisão atual. Mudança de revisão atualiza SWR; falha de save/validação impede envio. Dados inválidos geram diagnóstico, não XP debitado nem seletor vazio silencioso.

Segurança de predação atualizada em 13/10: configuração estrita e isolada, seleção/remoção/override em runCharacterCommand com autoria/revisão/status e projeção de campos, ledger atômico. Em memória, serviço reverifica política/restrições no momento da gravação. Configuração e override invalidam aprovação; configuração afeta somente fichas elegíveis com predador da mesa, preservando escolhas e estado. Overrides aceitam somente regras mecânicas conhecidas, nunca o bloqueio de disponibilidade da mesa. Backfill automático removido. SQL planeja transações/locks mas integração operacional e rechecagem equivalente de política SQL permanecem no backlog, sem alegar validação externa. Replay exato por chave estável de requisição e refinamento de revalidação/relatórios são melhorias futuras; revisão não equivale a efeitos V5 completos.

QA visual/acessibilidade e responsividade adiado como melhoria desejável, não bloqueante para o commit atual, em ../../backlog/qa-visual-responsividade.md. Não afirmar evidências visuais executadas. Automatização, segurança e autorização permanecem obrigatórias.

Decisão de 13/10: dev somente em memória; conexão/integração operacional PostgreSQL em ../../backlog/integracao-postgresql.md. Planejamento SQL abaixo não significa implantação pronta nem bloqueio da entrega dev por ausência de DATABASE_URL. Gates SQL serão aplicáveis à futura entrega persistente, sem reset externo automático.

Paridade do provider de personagens revisada em 13/10: criação de baixo nível inicializa revision=0/gameState={} e XP=0 como SQL; seeds recebem estado canônico. A leitura projeta danos/recursos/XP e retorna JSON isolado, sem referência mutável ao armazenamento. Criação de ficha/posse/ledger verifica referências; exclusão de ficha respeita cascade de itens, ledger e comandos e impede remover registros de despertar referenciados. Comandos/noites continuam nos holders globais próprios de seus serviços, não em tabelas físicas dentro de dev-db.ts. Isto não é equivalência completa de todos os schemas/constraints: PostgreSQL, calendários, disponibilidade e configurações possuem providers próprios, cuja integração real continua pendente.

Foram implementados domínio de especialidades, comandos de compra/aprovação, XP e recursos auditáveis, serviços e APIs de rolagem, schemas/provider de noites, domínio Awake, serviço de lote e interfaces correspondentes. O registro de 332 testes aprovados informado pela entrega principal é anterior à consolidação final; não comprova integração PostgreSQL real, QA visual/acessibilidade ou conclusão do gate de segurança.

A política provisória restringe Humanidade/manchas ao Narrador da campanha. Proprietário pode executar apenas comandos de recursos permitidos no servidor, sem inferir autoridade narrativa da propriedade. Uma única especialidade aprovada concede +1 dado quando o Narrador confirma sua aplicabilidade; o jogador não pode enviar o bônus nem declarar essa autorização. Rolagem secreta exige autoridade de Narrador.

Referência de clãs e exceções oficiais de fontes continuam ausentes. Predação completa permanece bloqueada pelas lacunas documentadas em `../vtm-v5-predator-type/readiness.md`; proteção contra escrita genérica de predador e remoção de pendências narrativas do DTO público foram implementadas. Não declarar catálogo ou efeitos completos.

Itens independentes permanecem rascunhos temporários conforme decisão do usuário. O encaminhamento automático após ingresso efetivo e a deduplicação por chave de rascunho/mesa ainda estão pendentes. Correções de autorização de itens e comandos de XP não completam esse fluxo.
