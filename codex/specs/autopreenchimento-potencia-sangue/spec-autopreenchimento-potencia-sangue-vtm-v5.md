
SPEC — Autopreenchimento e efeitos da Potência do Sangue (VtM V5)
Projeto: Meus Vampiros
Status: especificação revisada para implementação
Prioridade: P0 — ficha jogável
Dependências: módulos existentes de personagem, mesa/campanha, clãs, vantagens/defeitos, rolagens V5 e recursos da ficha.
1. Revisão e autoridade das fontes
   Esta revisão substitui a proposta anexada. Foram removidas as cercas Markdown externas e atualizadas as regras verificadas nos arquivos recebidos. As tabelas do básico e do Companion foram conferidas também visualmente, incluindo células de alimentação que abrangem dois níveis.
   Fonte recebida	Referência impressa / PDF	Uso nesta SPEC
   Vampire: The Masquerade, livro básico	pp. 214–219 / PDF 216–221	Limites por geração; Potência; tabela completa; Surto; recuperação; Rouse e despertar.
   V5 Companion	pp. 61 e 63 / PDF 61 e 63	Atualização opcional de Surto e Gravidade da Perdição; tabela completa.
   V5 Player’s Guide — Bully, 2021	pp. 20–21 / PDF 21–22; pp. 42–43 / PDF 43–44	Comunitário: Powerful Vitae, Weak Blood e efeitos opcionais de Feitiçaria. Não é o Players Guide oficial.
   Gehenna War	pp. 46–50 / PDF 48–52	Fluent Swiftness/Endurance/Strength; Blood’s Curse; Reawakened Vigor; Atrocity’s Release; The Shallow Slumber.
   Livro básico — Blood of Potency	p. 273 / PDF 275	Aumento temporário, com exceção explícita ao teto da geração.
   Livro básico — Sangue-Fracos	p. 183 / PDF 185	Clan Curse e Mortal Frailty; exceções que prevalecem sobre a projeção genérica.
   Livro básico — criação/predação	p. 176 / PDF 178	Blood Leech concede aumento de Potência na criação; validar com o fluxo e limites aplicáveis.
   In Memoriam	pp. 17–18 / PDF 19–20	Pacotes de ancilla por geração; valores iniciais não substituem limites gerais.


As referências aos documentos spec-regras-criacao-fichas-vtm-v5.md, spec-evolucao-regras-jogo-vtm-v5.md e referencia-clas-vtm-v5.md são dependências declaradas do projeto; seus conteúdos não foram reapresentados nesta solicitação e não foram tratados como fontes de regras conferidas nesta revisão.
1.1 Perfis e decisão de adoção
- CORE_V5_ORIGINAL_V1: tabela da edição do básico recebida, p. 216.
- COMPANION_ERRATA_P63_V1: tabela do Companion recebido, p. 63.
- Proposta para novas mesas: oferecer o perfil Companion como recomendado, com escolha explícita na configuração da mesa. O próprio Companion apresenta suas atualizações como opcionais.
- Não trocar silenciosamente o perfil de uma mesa existente nem montar uma tabela híbrida. Em desenvolvimento, o seed pode criar a mesa de teste diretamente com o perfil recomendado.
- Regras comunitárias ficam em pacote separado, desativado por padrão. O perfil Companion não as habilita.
- VERIFIED significa conferido contra o arquivo/edição identificado, não que todas as publicações ou erratas existentes foram pesquisadas.
2. Objetivo e limites do cálculo
   Calcular os seis campos da ficha: Surto de Sangue, recuperação superficial, bônus de poder de Disciplina, alimentação, rerrolagem de Rouse de Disciplina e Gravidade da Perdição.
   São projeções de regra, somente leitura para jogadores, separadas de Fome, dano de Vitalidade e dano de Força de Vontade. Abrir uma ficha nunca rola dados, cura, alimenta ou consome recursos.
   Distinguir três conceitos:
1. Potência permanente: valor do personagem, sujeito a geração e progressão.
2. Potência temporária global: alteração expressamente autorizada por um poder; não modifica geração ou o valor permanente.
3. Potência efetiva por categoria: apenas o nível usado para consultar uma coluna, sem conceder os demais benefícios daquele nível.
   Efeitos exclusivamente de torpor e permissões de rerrolagem por ação não devem alterar artificialmente os seis campos.
3. Tabelas completas verificadas
   0 em Surto/bônus/rerrolagem significa ausência do benefício numérico. A elegibilidade e o custo da ação são campos separados. “Rerrolagem até N” usa o nível do poder ativado, não a graduação total da Disciplina.
   3.1 CORE_V5_ORIGINAL_V1 — básico, p. 216
   Potência	Dados de Surto	Superficiais recuperados / Rouse	Bônus de Disciplina	Rerrolagem até nível	Gravidade na tabela	Alimentação
   0	0	1	0	0	0	F0
   1	1	1	0	1	1	F0
   2	1	2	1	1	1	F2
   3	2	2	1	2	2	F3
   4	2	3	2	2	2	F4
   5	3	3	2	3	3	F5
   6	3	3	3	3	3	F6_7
   7	4	3	3	4	4	F6_7
   8	4	4	4	4	4	F8_9
   9	5	4	4	5	5	F8_9
   10	5	5	5	5	5	F10


3.2 COMPANION_ERRATA_P63_V1 — Companion, p. 63
Potência	Dados de Surto	Superficiais recuperados / Rouse	Bônus de Disciplina	Rerrolagem até nível	Gravidade na tabela	Alimentação
0	1	1	0	0	0	F0
1	2	1	0	1	2	F0
2	2	2	1	1	2	F2
3	3	2	1	2	3	F3
4	3	3	2	2	3	F4
5	4	3	2	3	4	F5
6	4	3	3	3	4	F6_7
7	5	3	3	4	5	F6_7
8	5	4	4	4	5	F8_9
9	6	4	4	5	6	F8_9
10	6	5	5	5	6	F10


Conferência importante: as penalidades F6_7 abrangem os níveis 6 e 7; F8_9 abrangem 8 e 9. Não perder os efeitos herdados ao importar a tabela de um PDF.
Potência 0: a tabela do Companion mantém Gravidade 0, embora o texto de p. 61 generalize o aumento de gravidade e mencione Clan Curse. Não calcular essa coluna com uma fórmula universal “básico +1”. Persistir a linha explicitamente. O defeito Clan Curse tem tratamento próprio na seção 7.
3.3 Alimentação — regras normalizadas
Código	Animal / ensacado	Penalidade de sangue humano por humano	Limiar sem drenar e matar humano
F0	Sem penalidade adicional de Potência	0	Regras gerais de alimentação continuam aplicáveis
F2	Exige o dobro da quantidade para saciar a mesma Fome	0	Regras gerais
F3	Não sacia Fome	0	Regras gerais
F4	Não sacia Fome	−1	Regras gerais
F5	Não sacia Fome	−1	Não reduzir abaixo de 2
F6_7	Não sacia Fome	−2	Não reduzir abaixo de 2
F8_9	Não sacia Fome	−2	Não reduzir abaixo de 3
F10	Não sacia Fome	−3	Não reduzir abaixo de 3


As linhas são regras completas, não apenas diferenças em relação à anterior. F0 não concede permissão irrestrita para zerar Fome. “Ensacado” também depende de aptidão para consumir esse sangue; uma vantagem que permita ingeri-lo não elimina automaticamente as penalidades da Potência.
Implementar por fonte e episódio de alimentação:
- Separar HUMAN_LIVING, ANIMAL, BAGGED, VAMPIRE e outras fontes autorizadas por regras específicas.
- Considerar quantidade, identidade da vítima, condição e morte por drenagem. A penalidade por humano não se repete a cada turno ou a cada chamada de API sobre a mesma vítima/episódio.
- Em F2, representar volume necessário dobrado, evitando arredondar cada pequena ingestão de forma contraditória. Não criar armazenamento fracionário entre cenas sem regra definida.
- Não produzir saciedade negativa nem aumentar Fome ao alimentar-se com algo ineficaz.
- Se a Fome já estiver abaixo de um limiar de alimentação, uma tentativa ineficaz mantém a Fome; nunca a aumenta até o limiar.
- Tratar saciedade zero e custo de obter sangue como resultados distintos. Uma alimentação pode falhar em saciar e ainda ter consequências de cena.
- Vitae vampírica usa regra própria do básico, p. 213: razão 1:1 normalmente; doador pelo menos 2 níveis mais potente concede 2 pontos saciados por ponto de Fome causado; doador pelo menos 2 níveis menos potente concede 1 por 2 pontos causados. Não aplicar a penalidade “por humano” a vampiros. Risco de Laço de Sangue é um evento próprio.
- Modificadores exclusivos das seis categorias não alteram automaticamente a comparação de Potência entre doador e receptor. Consultar o escopo do efeito global efetivamente ativo.
4. Limites por geração e suporte a níveis elevados
   Básico, p. 214:
   Geração	Mínimo permanente	Máximo permanente
   4ª	5	10
   5ª	4	9
   6ª	3	8
   7ª	3	7
   8ª	2	6
   9ª	2	5
   10ª–11ª	1	4
   12ª–13ª	1	3
   14ª–16ª	0	0


- As duas tabelas 0–10 devem ser semeadas integralmente. Remover o bloqueio anterior que dizia que 6–10 não haviam sido conferidos.
- O básico, p. 217, reserva Potência 6+ para personagens do narrador no seu escopo. Disponibilidade para personagens jogadores exige política explícita da mesa; existência do registro não equivale a autorização de seleção.
- Não inferir regras para 1ª–3ª gerações a partir dessa tabela.
- O básico descreve aumento geral de um nível a cada 100 anos ativos e redução de um nível a cada 50 anos em torpor, respeitando limites. Guardar períodos de atividade/torpor; não converter a idade civil inteira em ganho automático.
- Sangue-Fracos não compram aumento permanente mantendo sua condição; mudanças por diablerie exigem o fluxo de geração/tipo de personagem correspondente.
- In Memoriam fornece pacotes de ancilla: 12ª geração com Potência inicial 1; 10ª–11ª com 2; 8ª–9ª com 3. São opções do módulo de criação, não substituições universais dos mínimos da tabela.
5. Requisitos funcionais dos seis campos
   RF-PS-001 — Cálculo e atualização
   Recalcular ao criar, abrir, mudar Potência, clã, defeitos relevantes, perfil, efeitos ativos ou seu prazo. Invalidar cache por revisão do personagem, catálogo e relógio da sessão. Expiração em cena/noite deve funcionar mesmo sem uma nova edição manual da ficha.
   Nunca aceitar valores derivados do frontend. Mudanças de perfil e regra não reescrevem resultados históricos. Se a versão necessária estiver ausente, devolver erro explícito, sem substituir por Potência 5 ou pelo perfil mais próximo.
   RF-PS-002 — Surto de Sangue
   Básico, p. 218: custa 1 Rouse Check; aplica-se a uma única rolagem que incorpore um Atributo, no máximo uma vez por rolagem. Os dados permanecem em rerrolagens de Força de Vontade dessa mesma rolagem.
   Vedado para rolagens de Humanidade e Força de Vontade, rolagens que se estendam por mais de uma cena e One-Roll Combat; o narrador pode vetar outros casos. Não usar vitória automática ou Take Half na rolagem aumentada por Surto.
   No perfil original, Potência 0 não concede dados de Surto; desabilitar a ativação sem benefício como política da interface. No Companion, Potência 0 concede +1 dado. Fluent powers podem melhorar o Rouse dessa ação; não acrescentam dados de Surto por si sós.
   RF-PS-003 — Recuperação
   O valor é dano superficial de Vitalidade por Rouse. Básico, p. 218: até um Rouse por turno para essa recuperação. Limitar a cura ao dano existente e registrar a ação, o Rouse e a quantidade efetiva.
   Cura agravada tem fluxo próprio: esperar o anoitecer seguinte, fazer três Rouse adicionais ao de despertar e recuperar um agravado por noite, além de uma lesão incapacitante ou equivalente conforme a regra (pp. 218–219). Se esses testes elevarem Fome além de 5, aplicar torpor, sem substituir pela regra genérica de frenesi.
   Não usar essa coluna para cura de Força de Vontade. Mortal Frailty impede um Sangue-Fraco de usar Rouse para regenerar: mostrar o valor nominal da tabela, mas a ação como indisponível por esse defeito. Cura por poder, como Valeren, conserva sua própria regra; não substituí-la por esta coluna.
   RF-PS-004 — Bônus de poder
   Acrescentar apenas a testes elegíveis de uso ou resistência a poderes de Disciplina. Não acrescentar a todos os testes por haver uma Disciplina ativa, nem uma vez pelo uso e outra pela resistência na mesma composição.
   Cada definição de ação/poder declara se recebe o bônus. Rituais, Cerimônias, Fórmulas, paradas fixas e quantidades estáticas não herdam o bônus sem uma regra correspondente. Apresentar composição e origem de cada parcela.
   RF-PS-005 — Alimentação
   Consumir o catálogo normalizado da seção 3.3. Validar separadamente aptidão de consumo, rendimento, limiar e exceções de clã/defeito/poder. A descrição visível é gerada desses mesmos dados; não manter uma segunda tabela textual nos componentes.
   RF-PS-006 — Rouse e rerrolagens
- Rouse é teste de um D10, sucesso em 6+, sem dados de Fome e sem rerrolagem de Força de Vontade.
- Benefício da coluna: para um Rouse elegível de ativação de poder de Disciplina, rolar dois D10 e usar o maior. Registrar ambos. Se o poder exigir vários Rouse, avaliar cada um individualmente.
- Não aplicar automaticamente a despertar, Surto, Rubor da Vida, cura ou qualquer teste por ter origem vampírica.
- Permissão adicional de um efeito como Fluent é consultada pelo tipo da ação; não alterar o limite de nível mostrado na coluna de Disciplina.
- Não acumular várias permissões equivalentes para lançar três ou mais dados sem uma regra que o autorize. A política de não acumulação é decisão de implementação explícita, não uma nova concessão dos livros.
- Falhar no Rouse normalmente aumenta Fome, mas não faz a capacidade falhar por si só. Fome 5, despertar e cura agravada requerem suas regras específicas.
- Resolver o custo de ativação com o estado anterior ao novo efeito. Um poder que aumenta Potência não se beneficia retroativamente do próprio aumento.
  RF-PS-007 — Perdição de clã
  Guardar tableBaneSeverity, effectiveBaneSeverity e baneApplicable separadamente. O número não implica uma penalidade universal em dados: o comportamento vem do catálogo do clã e da versão da Perdição adotada.
  Caitiff e Sangue-Fracos normalmente não têm Perdição de clã. Não mostrar uma penalidade aplicada apenas porque a tabela tem um número. Exceções de Clan Curse e Blood’s Curse podem conferir uma Perdição sem mudar permanentemente o clã.
  RF-PS-008 — Permissões
  Jogador visualiza regras e altera a Potência apenas por criação/progressão autorizada. Narrador corrige valores e concede exceções com justificativa. A autorização usa a mesa e o personagem reais no servidor, não um role enviado pelo cliente.
  Configurações narrativas ocultas e motivos privados devem ficar em recurso/DTO separado. O jogador recebe o valor aplicável e os modificadores tornados públicos pelo narrador; não enviar detalhes secretos e escondê-los apenas na interface.
6. Efeitos temporários e integrações verificadas
   Regra	Fonte	Escopo e comportamento a implementar
   Blood of Potency, Feitiçaria 3	Básico, p. 273	Determinação + Feitiçaria, dificuldade 2 + Potência. Vitória: +1; crítico: +2. Aumento global temporário; pode exceder teto da geração. Sistema descreve a cena; campo duração diz cena ou noite. Usar cena como caminho explícito do sistema; duração de noite precisa de escolha versionada do narrador, sem inventar um gatilho de extensão.
   Blood’s Curse, Feitiçaria 2	Gehenna War, p. 48	Inteligência + Feitiçaria contra Vigor + Ocultismo ou Fortitude; 1 Rouse. Vitória: tratar Potência como +2; crítico: +4, somente para Gravidade e alimentação dos vampiros. Até o amanhecer. Não aumentar Surto, cura, bônus, rerrolagem, geração ou Potência permanente.
   Blood’s Curse sobre carniçal/Caitiff/Sangue-Fraco	Gehenna War, p. 48	Pode conferir Perdição do clã do sangue mais recentemente ingerido ou da ascendência, conforme decisão do narrador. Modelar clã/perdição temporária como payload próprio; não atribuir clã permanente nem conceder todos os benefícios de Potência a carniçais.
   Fluent Swiftness	Gehenna War, p. 46	Rapidez 1: permite repetir Rouse de Surto usado em teste de Destreza ou Rapidez. Não é rerrolagem universal de todo uso de Rapidez. Continua sujeito à elegibilidade do Surto.
   Fluent Endurance	Gehenna War, p. 46	Fortitude 1: mesmo princípio, para Surto em teste de Vigor ou Fortitude.
   Fluent Strength	Gehenna War, p. 47	Potência 1: mesmo princípio, para Surto em teste de Força ou Potência.
   Reawakened Vigor	Gehenna War, p. 49	Ritual 4: restaura 1 nível perdido por torpor, mais 1 por sucesso na margem. Exige histórico de perda, Ritual bem-sucedido e condições do texto. Não concede aumento se não houve perda. Recalcular após alteração permanente autorizada; não criar reversão temporária automática.
   Atrocity’s Release	Gehenna War, p. 49	Ritual 5 reverte a última diablerie, incluindo alterações em Potência/Disciplinas/personalidade, mas não Humanidade. Exige snapshot/evento daquela diablerie; não implementar como “Potência −1”. Falha total possui consequência própria do ritual.
   The Shallow Slumber	Gehenna War, p. 50	Cerimônia 3: modifica Potência e Humanidade efetivas somente para duração de torpor/despertar prematuro. Não altera os seis campos. Enquanto os símbolos persistirem, com regras de sucesso/falha do texto; uma tentativa por indivíduo por torpor.


Os fluxos completos de rituais e Cerimônias podem pertencer aos módulos de jogo respectivos, mas os contratos de alteração/expiração devem existir nesta entrega. A tabela não dispensa ingredientes, pré-requisitos, custos e demais condições dos poderes.
Não empilhar instâncias repetidas do mesmo efeito por padrão. Se fontes diferentes modificarem simultaneamente a mesma categoria sem regra de acumulação conferida, a configuração da mesa deve escolher uma política explícita ou o serviço deve indicar conflito, sem somar tudo silenciosamente.
7. Vantagens, defeitos e exceções
   7.1 Powerful Vitae / Weak Blood — pacote comunitário opcional
   Bully, pp. 20–21; ambos têm custo de 5 pontos no arquivo (vantagem e defeito, respectivamente).
   Característica	Categoria escolhida	Modificação	Limites
   Powerful Vitae	Exatamente uma entre Surto, recuperação, bônus de Disciplina ou rerrolagem de Rouse de Disciplina	Consultar a categoria como Potência +1	Só pode ser adquirido uma vez; escolher uma categoria. A fonte não fixa um teto superior além da tabela: em Potência efetiva 10, uma consulta a 11 não pode ser inventada. Bloquear essa configuração até existir política versionada explícita.
   Weak Blood	Uma das mesmas quatro categorias	Consultar a categoria como Potência −1, piso 1	Não usar o piso para transformar Potência 0 em benefício de nível 1. Aplicação a Sangue-Fraco exige regra explícita da mesa; por padrão, impedir essa combinação não resolvida.


Nenhum dos dois modifica alimentação ou Gravidade, a Potência permanente, a geração, o preço de progressão ou a relação de sangue entre doador e receptor. Não presumir que Weak Blood tenha o mesmo limite de aquisição única só porque Powerful Vitae o tem; multiplicidade e combinação dependem da política de vantagens do pacote. Empilhamento contraditório exige configuração explícita.
O suplemento remete à tabela Companion. Por padrão, vincular estes modificadores ao perfil Companion; uso com o básico original é uma adaptação de mesa identificada como tal.
7.2 Clan Curse e Mortal Frailty
- Clan Curse: básico, p. 183, conta Gravidade como 1 para a Perdição escolhida. Brujah/Gangrel exigem Bestial Temper; Tremere exige Catenating Blood. Registrar essa origem separada da linha Potência 0. Como o texto geral do Companion p. 61 e sua tabela p. 63 não são inteiramente consistentes para esse caso, manter a regra específica 1 do defeito na versão original cadastrada; qualquer revisão para 2 deve ser uma decisão de perfil explícita e documentada, não resultado de “+1 em tudo”.
- Mortal Frailty: básico, p. 183, impede regeneração por Rouse; não muda o valor bruto da tabela. Não pode coexistir com Vampiric Resilience no texto recebido.
- Perdições especiais de clã e variantes devem ser resolvidas pelo catálogo de clãs; Blood’s Curse não autoriza aplicar penalidade numérica genérica a todos os clãs.
  7.3 Poderes comunitários que pedem hooks, não alterações globais
  Regra comunitária	Referência	Integração
  Dilute the Line	Bully, p. 42	Reduz Potência temporária do alvo em 1, ou 2 em crítico, por uma cena. Não há exceção a limites no texto consultado: piso e interação com geração exigem política do pacote; não inferir que transforma automaticamente um vampiro em Sangue-Fraco.
  Healer’s Bane	Bully, p. 42	Bloqueia regeneração por uma cena, ou pela noite no crítico. Representar mendingBlocked, sem zerar permanentemente a coluna da tabela.
  Curse of the Slow Blood	Bully, pp. 42–43	Acrescenta um Rouse cada vez que o alvo desperta o Sangue, por uma cena, conforme o poder. Modifica custo da ação, não nível ou bônus; validar a elegibilidade do Rouse adicional pela regra adotada.


Desativados enquanto o pacote comunitário não estiver selecionado pela mesa. Efeitos da edição alternativa de Sabbat não devem entrar nos seeds canônicos por coincidência de nomes.
8. Modelo de dados e ordem de resolução
   8.1 Catálogo
   blood_potency_rules:
- ruleset_version, potency_level com unicidade composta; níveis 0–10.
- blood_surge_dice, superficial_mend_amount, discipline_power_bonus_dice, discipline_rouse_reroll_max_level, table_bane_severity: inteiros explícitos; zero para ausência de benefício numérico.
- feeding_rule_code, feeding_rule_params JSONB; cada linha guarda regra completa.
- source_file, printed_pages, pdf_pages, status, reviewed_at, catalog_revision.
  blood_potency_effects / tabela de efeitos existente:
- Personagem, habilidade/efeito de origem, pacote de regras e ator responsável.
- scope: global, categorias específicas, torpor, elegibilidade de Rouse, bloqueio de cura, custo de ação ou Perdição temporária.
- operation: delta de nível, substituição, permissão, bloqueio ou custo adicional.
- Categorias atingidas, dados da Perdição temporária e condições da ação quando aplicáveis.
- Início, término por instante/cena/noite/amanhecer/condição; origem da expiração.
- stacking_key, política de acumulação, prioridade explícita, exceção ao limite de geração e referência de fonte.
- Visibilidade e notas privadas em recurso separado.
  Usar os IDs/contratos de efeitos existentes se já houver esse módulo. Não criar um segundo sistema concorrente de condições temporárias.
  8.2 Ordem de cálculo
1. Identificar tipo de criatura, clã/perdição, geração, perfil e permissões da mesa.
2. Validar Potência permanente contra limites e os eventos de criação/progressão.
3. Filtrar efeitos ativos pela cena/noite/tempo e pacote habilitado.
4. Resolver alterações globais autorizadas, incluindo exceções expressas ao teto de geração.
5. Resolver substituições e deltas de cada categoria conforme política explícita; detectar conflitos e níveis fora do catálogo.
6. Consultar cada coluna no nível efetivo correspondente.
7. Aplicar exceções de aplicabilidade, como ausência de Perdição ou cura bloqueada. Não conceder benefícios a tipos de criatura inelegíveis.
8. Resolver permissões/custos da ação solicitada, sem alterar os valores informativos de outras categorias.
9. Devolver composição, revisões e explicações públicas; manter dados privados fora da resposta ao jogador.
   Nenhum cálculo pode limitar silenciosamente nível 11 a 10 ou reduzir qualquer Potência inválida a uma linha existente. Retornar erro de configuração/efeito, distinguindo-o de erro de autorização.
   8.3 Contrato sugerido
   type BloodCategory =
   | "BLOOD_SURGE" | "SUPERFICIAL_MENDING" | "DISCIPLINE_BONUS"
   | "DISCIPLINE_ROUSE_REROLL" | "FEEDING" | "BANE_SEVERITY";

interface BloodPotencyEffects {
permanentBloodPotency: number;
globalEffectiveBloodPotency: number;
effectiveLevelByCategory: Record<BloodCategory, number>;
rulesetVersion: string;
catalogRevision: string;
characterRevision: string;
bloodSurgeDice: number;
superficialMendAmount: number;
mendingAllowed: boolean;
disciplinePowerBonusDice: number;
disciplineRouseRerollMaxLevel: number;
tableBaneSeverity: number;
effectiveBaneSeverity: number | null; // null: não aplicável
baneApplicable: boolean;
feedingPenalty: {
code: string;
params: Record<string, unknown>;
displayText: string;
};
publicExplanations: Array<{ category: BloodCategory; text: string }>;
sourceRefs: Array<{ file: string; printedPages: string; pdfPages: string }>;
}

interface BloodPotencyCalculator {
calculate(characterId: string, sessionContextId?: string): Promise<BloodPotencyEffects>;
}
O servidor obtém o perfil da mesa e o contexto autorizado. Um rulesetVersion enviado pelo jogador não permite trocar regras. O catálogo canônico deve rejeitar efeitos comunitários sem habilitação.
GET /api/characters/{id}/blood-potency-effects: somente leitura e sem efeitos colaterais. Edições permanentes usam o fluxo existente de criação/progressão; ações de jogo usam o serviço de rolagens/recursos, com chave de idempotência e controle de concorrência.
Cada evento de jogo guarda snapshot do perfil/revisão, Potência relevante, composição, resultados dos Rouse e variação efetiva dos recursos. Atualizar o catálogo não muda esse snapshot.
9. UI/UX e Modo Sessão
   Manter os seis campos no resumo, criação e edição; controles de alteração ficam no fluxo autorizado da Potência, não nos campos derivados.
   Exemplo — Potência 3, Companion: Surto +3; recuperação 2 superficiais/Rouse; bônus de Disciplina +1; rerrolagem de Rouse até poder de nível 2; Gravidade da tabela 3; animal/ensacado não sacia. A descrição aplicada da Perdição depende do clã.
   Mostrar “Potência permanente 3; temporária 4” quando houver alteração global. Para Blood’s Curse, preservar “Potência 3” e marcar somente alimentação/Perdição como afetadas. Apresentar bloqueios de ação, como Mortal Frailty, junto ao valor nominal relevante.
   No Modo Sessão existente, recalcular após ação, expiração ou correção e sincronizar os usuários autorizados. Integrar aos módulos de personagem/mesa já iniciados e à chamada existente. Evitar duplicar ficha ou reconstruir a mesa.
10. Testes e critérios de aceite
    10.1 Catálogos e limites
- Verificar as 22 linhas esperadas (11 por perfil), com fixture independente baseada nas tabelas desta SPEC.
- Conferir em especial: Companion 0 = Surto 1/Gravidade 0; Companion 1 = Surto 2/Gravidade 2; original 0 = Surto 0; F6_7 em 6 e 7; F8_9 em 8 e 9.
- Geração 12ª permite Potência permanente 1–3; geração 8ª permite 2–6; exceção temporária expressa não altera essa validação permanente.
- Níveis 6–10 existem no catálogo, mas a seleção de jogador depende da política da mesa.
  10.2 Comportamento e exceções
1. Abrir ficha não modifica recursos nem gera Rouse.
2. Surto respeita elegibilidade, limite de um por rolagem e proibição de Take Half/vitória automática.
3. Poder de nível 1 em uma Disciplina de graduação 4 ainda recebe rerrolagem se o limite da Potência for 1; poder de nível 2 não a recebe nesse caso.
4. Awakening sem efeito específico continua com um dado; Fluent permite benefício apenas ao Rouse do Surto correspondente.
5. Falha no Rouse aumenta Fome conforme a ação, sem fazer automaticamente o poder falhar.
6. Recuperação superficial cura apenas dano existente e respeita um Rouse por turno; agravada não usa a coluna superficial.
7. Mortal Frailty bloqueia regeneração, preservando o valor nominal para inspeção.
8. Bônus de Disciplina não se propaga a teste comum nem é contado duas vezes.
9. Blood’s Curse em Potência 3 trata alimentação/Gravidade como 5 em vitória; Surto/cura/rerrolagem permanecem de 3. Em crítico, categorias como 7; termina no amanhecer.
10. Powerful Vitae altera exatamente uma das quatro categorias autorizadas; Weak Blood não muda alimentação/Perdição. Pacote desativado impede ambos.
11. Blood of Potency recalcula categorias globais e expira; seu próprio custo é calculado antes da ativação.
12. The Shallow Slumber não muda os seis campos; Reawakened Vigor não restaura mais do que a perda elegível de torpor; Atrocity’s Release usa o snapshot da última diablerie.
13. Alimentação de Potência 6 aplica a mesma penalidade de 7; Potência 8 aplica a de 9.
14. Alimentação ineficaz não aumenta Fome; penalidade por humano não é duplicada por reenvio/turno.
15. Vitae vampírica usa a razão específica de Potência do doador/receptor; não a penalidade de sangue humano.
16. Clan Curse e Blood’s Curse podem aplicar uma Perdição a personagem normalmente sem ela; clã permanente continua intacto.
17. Troca de perfil atualiza projeções, mas preserva eventos anteriores.
18. Requisições concorrentes/idempotentes não duplicam custo, cura ou saciedade.
19. API rejeita alteração de derivados, escalada de papel e uso de perfil não autorizado.
20. Resposta pública não contém ajustes ou notas exclusivos do narrador.
    Aceite: cálculo consistente na criação, edição, resumo e sessão; fontes e versões auditáveis; tabelas completas; ausência de dados inventados; ações reais separadas do cálculo; regras opcionais condicionadas à configuração da mesa.
11. Tasks de implementação
- [ ] PS-001 — Semear e revisar os dois perfis completos 0–10 e regras integrais F0–F10.
- [ ] PS-002 — Configurar perfil por mesa, política de Potência 6+ e pacote comunitário opcional.
- [ ] PS-003 — Implementar calculador por categoria, expiração e erros de conflito/faixa.
- [ ] PS-004 — Integrar limites por geração, criação, progressão e perdas por torpor.
- [ ] PS-005 — Implementar exceções de Clan Curse/Mortal Frailty e aplicação de Perdições.
- [ ] PS-006 — Implementar alimentação por fonte/episódio e razão de vitae vampírica.
- [ ] PS-007 — Integrar Surto, cura, bônus e Rouse com contexto da ação.
- [ ] PS-008 — Integrar Blood of Potency, Blood’s Curse e Fluent powers.
- [ ] PS-009 — Disponibilizar hooks para rituais, Cerimônias e histórico de diablerie/torpor.
- [ ] PS-010 — Implementar opções comunitárias somente em pacote separado e com suas pendências explícitas.
- [ ] PS-011 — Atualizar grade da ficha, explicações e sincronização do Modo Sessão existente.
- [ ] PS-012 — Validar autorização, DTOs privados, concorrência, auditoria e testes da seção 10.
12. Escopo e ambiente de desenvolvimento
    Nesta entrega entram cálculo completo, dois perfis, dados estruturados, exceções e contratos de integração. A execução integral de cada Ritual/Cerimônia permanece no serviço apropriado; seus efeitos sobre Potência não podem ser simulados por edição livre dos derivados.
    O projeto está em testes e o banco é limpo periodicamente: privilegiar alterações diretas de schema, recriação de seeds e fixtures. Não dedicar esforço a migração de dados legados nesta entrega. Reutilizar estruturas de personagem, mesa e efeitos já existentes.
13. Limites da conferência e decisões abertas
    Não é uma pesquisa de todas as erratas publicadas na internet. O básico, Companion, Gehenna War, In Memoriam e o suplemento comunitário identificados acima foram usados nas regras novas desta revisão. Boston by Night sem extração útil, Second Inquisition de uma página sem texto de regras, a amostra de Tattered Façade e Children of the Blood com codificação defeituosa não sustentam confirmação de regras adicionais nesta SPEC.
    Pendências devem aparecer como configuração/decisão explícita, não bloquear o cálculo ordinário 0–10: adoção de perfil; interação revisada de Clan Curse no Companion; extensão noturna de Blood of Potency; empilhamentos não esclarecidos; combinações comunitárias fora de faixa. Os caminhos padrão definidos nesta SPEC continuam utilizáveis sem tais combinações.