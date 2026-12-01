# Design e fluxo de execução

Dispensa determinada por campaignId persistido no servidor. Especialidades automáticas somente após validação; pertences derivam vínculo atual da ficha, não da entrada. Independente pode aplicar especialidade aprovada em rolagem pública. Cópia independente recebe concessão própria, sem transportar autorização do Narrador. Entrada futura na mesa e reavaliação de aprovações permanecem dependentes do fluxo de vínculo ainda não implementado. Sem migração de dados em memória anteriores.

## Entrega inicial dos cálculos
- hasSummaryName valida string preenchida e exclui placeholders conhecidos. Componentes de vantagens/defeitos/disciplinas/poderes filtram apenas a apresentação, mantendo dados/ordem dos itens válidos. Cabeçalho omite opcionais vazios; nome padrão vira título neutro. Atributos/habilidades já tinham filtro; ferramentas interativas e efeitos calculados continuam disponíveis.
- Chaves de itens de relatório combinam código/campo/posição no snapshot. Índice é adequado à lista de mensagens sem estado/inputs; não alterar field da API nem eliminar ocorrências de disciplinas distintas.
- Carregamento usa fillDisciplinePowerSlots antes de editar; cria objetos vazios independentes até o nível e preserva entradas existentes/além do nível. Evita map vazio que ignorava digitação nos poderes concedidos. Preencher campo continua ação manual, não escolha automática de poder.
- Contagem de vantagens/defeitos soma os níveis reais materializados tanto na UI quanto no normalizador do servidor. creationAdvantageDots/creationFlawDots permanecem como metadados de origem/reversão, não abatimentos de orçamento. Não mudar aplicação/remover concessões ou ampliar limites do perfil para mascarar excesso.
- Feedback de especialidade mostra resposta canônica do servidor em status aria-live perto da ação e destaca a linha afetada. Processamento visível e erros junto ao botão; concessão PENDING não é descrita como bônus ativo. Apenas concessão aprovada e aplicável concede +1 dado, sem alterar habilidade.
- arrangeDisciplineEditor organiza cópia da lista carregada por origem registrada, conserva nome/nível/poder ou qualquer nota preenchida e acrescenta um único espaço vazio até sete linhas. Novas fichas começam com uma linha; botão mantém comportamento existente. IDs ausentes recebem UUID exclusivo no carregamento. Instruções derivadas de validation/clans/presets, sem novas regras mecânicas.
- Concessões são projetadas como creationGrants público (origin/kind/id/name/dots), a partir de gameState autorizado, nunca de metadata do cliente. Azul usa token/legenda/aria; pontos manuais preservados. Callbacks revalidam o ID salvo para mostrar concessões na primeira criação. Resumos indicam quantidade/origem; poderes continuam escolhas e especialidades mantêm aprovação.
- Seletor de predação preserva busca/catálogo recolhível com hidden e aria-expanded; foco vai para revisão após selecionar. Confirmação aparece depois das escolhas adicionais e usa ID retornado do salvamento inicial. Erros continuam visíveis mesmo recolhido.
- Primeiro bloco de Identidade contém Nome e Sire; mover os inputs existentes preservando seus estados/callbacks, sem mudar payload ou permissões.
- Catálogo puro lib/vtm-v5/blood-potency.ts reproduz linhas 0–5 da referência fornecida, com alimentação estruturada/cumulativa; sem consulta independente aos livros. Níveis 6–10/perfis desconhecidos falham explicitamente. Caitiff não ganha perdição fictícia; sangue-fraco exige Potência 0.
- Projeção autorizada em character-blood-potency/API; não persistir os seis valores nem consumi-los como estado. Campos legados não são backfilled e nunca são usados como autoridade do cálculo. Edição geral rejeita alterações nesses campos; reenvio idêntico legado não altera efeitos.
- Formulário usa o mesmo catálogo na prévia e remove derivados do payload; resumo carrega cálculo autorizado do servidor. Atualizações de Potência continuam pelos comandos existentes, com ledger/revisão e preservação de estados.
- Somente CORE_V5 ativo nesta entrega; seleção de perfil por campanha, limites refinados de geração, modificadores seletivos, rolagens/cura/alimentação automáticas pendentes, não interpretar o cálculo informativo como execução dessas ações.

Reutilizar lib/vtm-v5, character-commands, character-rolls, recursos, clãs e formulário/resumo. Não criar outro motor nem adicionar dependências.

1. Conferir fonte e tabela CORE_V5; registrar exatamente o verificado. Não declarar consulta aos livros realizada apenas pela leitura do backlog.
2. Antes do código, preparar provider dev/test em processo isolado uma única vez com script existente; seeds/integridade e tasks/changelog registrados, sem PostgreSQL ou servidor corrente.
3. Catálogo puro versionado e calculador único, alimentação estruturada e erros explícitos de configuração. Separar Potência real de nível efetivo por categoria.
4. Projeção autorizada GET /api/characters/:id/blood-potency-effects; comandos existentes validam Potência e não aceitam campos derivados como autoridade. Abrir não grava/rola dados.
5. Integrar em criação/edição/resumo com prévia usando o mesmo catálogo público; substituir os seis inputs manuais somente quando cálculo for suportado e persistência validada.
6. Integrar ações mecânicas incrementalmente, preservando snapshot de regras/resultado e idempotência. Sem mapear toda gravidade para penalidade de dados.
7. Revisão de segurança, testes/tipos/lint/build/audit/segredos e changelog antes de completed.

Escopo alcança callers de personagem, predação, clã, cópia, validação, recursos, rolagens e Awake; fixtures/DTOs/exports devem ser atualizados sem copiar overrides privados. Não apagar valores/históricos persistentes para compatibilidade; SQL requer plano próprio.
