# Referencia - Clas VtM V5

## Objetivo

Este arquivo serve como referencia para implementar selecao de cla na criacao de personagens de Vampiro: A Mascara V5.

Ele cobre:

- peculiaridades de cada cla;
- bonus de criacao de personagem;
- defeitos de cla, chamados de Bane;
- pool de dados sugerido para uso recorrente;
- surto da Besta, tratado como Compulsao de Cla;
- dicas expandidas para o Narrador, em componente opcional habilitavel.

## Escopo desta referencia

Clas com bloco mecanico completo nos arquivos carregados:

- Brujah;
- Gangrel;
- Malkavian;
- Nosferatu;
- Toreador;
- Tremere;
- Ventrue;
- Caitiff;
- Thin-blood.

Clas mencionados nos arquivos, mas sem bloco completo de criacao nesta base:

- Banu Haqim;
- Lasombra;
- Ministry;
- Ravnos;
- Hecata/Giovanni;
- Tzimisce;
- Salubri.

Para estes, o dominio deve permitir cadastro futuro via `rule_presets`, mas nao deve expor opcoes oficiais incompletas como selecionaveis por padrao.

## Modelo Sugerido

```json
{
  "code": "BRUJAH",
  "name": "Brujah",
  "source": "COREBOOK",
  "selectable": true,
  "clan_disciplines": ["Celerity", "Potence", "Presence"],
  "creation_bonus": {
    "initial_disciplines_rule": "Escolher 2 disciplinas de cla; uma com 2 pontos e outra com 1 ponto.",
    "suggested_skill_pools": ["Strength + Brawl", "Charisma + Intimidation"]
  },
  "bane": {
    "summary": "Penalidade para resistir a furia.",
    "uses_bane_severity": true
  },
  "compulsion": {
    "name": "Rebellion",
    "trigger": "Bestial Failure ou Compulsion",
    "summary": "Precisa desafiar ordem, autoridade ou expectativa."
  },
  "storyteller_guidance_enabled": false
}
```

## Visibilidade por Perfil

| Informacao | Jogador | Narrador |
| --- | --- | --- |
| Nome e resumo do cla | Sim | Sim |
| Disciplinas de cla | Sim | Sim |
| Regra de bonus de criacao | Sim | Sim |
| Defeito de cla/Bane | Sim | Sim |
| Resumo da compulsao | Sim | Sim |
| Pool de dados sugerido | Sim | Sim |
| Dicas expandidas de interpretacao | Nao | Sim |
| Gatilhos narrativos sensiveis | Nao | Sim |
| Sugestoes de conflito contra a ficha | Nao | Sim |

O componente `storyteller_guidance` deve ser habilitavel por campanha. Quando desabilitado, o Narrador ainda ve dados mecanicos, mas nao recebe dicas de condução narrativa.

## Regras Gerais de Criacao

### Vampiros de Cla

- O jogador escolhe um cla disponivel na campanha.
- O cla concede 3 disciplinas de cla.
- Na criacao padrao, o personagem escolhe 2 disciplinas de cla.
- Uma disciplina escolhida recebe 2 pontos.
- A outra disciplina escolhida recebe 1 ponto.
- Para cada ponto de disciplina, o jogador escolhe um poder valido.
- O Bane do cla deve ser registrado automaticamente na ficha.
- A Compulsao de Cla deve ser registrada automaticamente para uso quando houver Bestial Failure ou efeito equivalente.

### Caitiff

- Nao possuem disciplinas de cla.
- Escolhem 3 disciplinas iniciais disponiveis, conforme permissao da campanha.
- Na criacao, escolhem 2 disciplinas entre elas para receber pontos iniciais.
- Nao possuem Bane comum de cla.
- Comecam com a falha Suspect 1 e nao podem comprar Status positivo na criacao.
- Disciplinas Caitiff custam novo nivel x 6 XP.

### Thin-blood

- Sempre considerados sem cla.
- Nao sofrem Bane ou Compulsao de cla.
- Usam Thin-Blood Alchemy como eixo sobrenatural proprio.
- Possuem Blood Potency 0.
- Nao criam Blood Bonds, Embrace ou ghouls com confiabilidade.
- Podem manifestar disciplinas temporarias por Resonance do sangue consumido.

## Referencia Rapida de Clas

| Codigo | Cla | Peculiaridade | Disciplinas de cla | Bonus de criacao | Bane/Defeito | Compulsao/Surto da Besta | Pool sugerido |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `BRUJAH` | Brujah | Rebeldes, contestadores, violentos ou idealistas. | Celerity, Potence, Presence | Escolher 2 disciplinas de cla; 2 pontos em uma e 1 em outra. | Subtrai Bane Severity de rolagens para resistir a fury frenzy; minimo 1 dado. | Rebellion: precisa desafiar autoridade, ordem ou expectativa. | `Strength + Brawl`, `Charisma + Intimidation`, `Manipulation + Persuasion` |
| `GANGREL` | Gangrel | Predadores ferais, sobreviventes e andarilhos. | Animalism, Fortitude, Protean | Escolher 2 disciplinas de cla; 2 pontos em uma e 1 em outra. | Em frenesi, manifesta caracteristicas animais; cada uma reduz atributo em 1. Quantidade ligada a Bane Severity. | Feral Impulses: fala e comportamento se tornam animalescos. | `Stamina + Survival`, `Strength + Brawl`, `Wits + Animal Ken` |
| `MALKAVIAN` | Malkavian | Visionarios, oraculares, instaveis e perceptivos. | Auspex, Dominate, Obfuscate | Escolher 2 disciplinas de cla; 2 pontos em uma e 1 em outra. | Ao sofrer Bestial Failure ou Compulsion, aplica penalidade igual a Bane Severity a uma categoria de pools por uma cena. | Delusion: percepcoes se distorcem e prejudicam Dexterity, Manipulation, Composure, Wits e terror frenzy. | `Wits + Awareness`, `Resolve + Auspex`, `Manipulation + Insight` |
| `NOSFERATU` | Nosferatu | Monstruosos, secretos, informantes e sobreviventes subterraneos. | Animalism, Obfuscate, Potence | Escolher 2 disciplinas de cla; 2 pontos em uma e 1 em outra. | Conta como Repulsive 2, nao pode melhorar Looks; disfarces humanos sofrem penalidade igual a Bane Severity. | Cryptophilia: fome por segredos, penalidade se nao estiver buscando informacao oculta. | `Intelligence + Investigation`, `Wits + Stealth`, `Strength + Potence` |
| `TOREADOR` | Toreador | Estetas, artistas, sedutores, criticos e obsessivos. | Auspex, Celerity, Presence | Escolher 2 disciplinas de cla; 2 pontos em uma e 1 em outra. | Em ambiente sem beleza segundo sua estetica, perde Bane Severity em pools para usar disciplinas. | Obsession: fixa em algo belo e sofre penalidade para agir fora disso. | `Charisma + Performance`, `Manipulation + Persuasion`, `Wits + Auspex` |
| `TREMERE` | Tremere | Feiticeiros do sangue, estudiosos, ocultistas e sobreviventes da queda da Piramide. | Auspex, Dominate, Blood Sorcery | Escolher 2 disciplinas de cla; 2 pontos em uma e 1 em outra. | Vitae Tremere nao cria Blood Bond em outros Kindred; mortais e ghouls exigem ingestões adicionais iguais a Bane Severity. | Perfectionism: sofre penalidade ate obter resultado critico ou repetir a tarefa com rigor. | `Intelligence + Occult`, `Resolve + Blood Sorcery`, `Manipulation + Dominate` |
| `VENTRUE` | Ventrue | Aristocratas, lideres, administradores e predadores seletivos. | Dominate, Fortitude, Presence | Escolher 2 disciplinas de cla; 2 pontos em uma e 1 em outra. | So consegue se alimentar de preferencia especifica; fora dela exige Willpower igual a Bane Severity. | Arrogance: precisa assumir comando e fazer alguem obedecer ordem nao sobrenatural. | `Charisma + Leadership`, `Manipulation + Dominate`, `Resolve + Awareness` |
| `CAITIFF` | Caitiff | Sem cla, marginalizados, flexiveis e socialmente suspeitos. | Escolha livre conforme campanha | Escolhe 3 disciplinas; aplica regra inicial em 2 delas. | Sem Bane comum; comeca com Suspect 1 e nao compra Status positivo na criacao. | Sem compulsao de cla padrao; usar compulsao geral ou customizada pelo Narrador. | Variavel por conceito |
| `THIN_BLOOD` | Thin-blood | Meio vivos, meio mortos, instaveis, adaptaveis e rejeitados pelos Kindred. | Thin-Blood Alchemy | Usa meritos/falhas Thin-blood; nao segue pacote normal de cla. | Sem Bane de cla; Blood Potency 0; limita Blood Bond, Embrace e ghouls. | Sem compulsao de cla; raramente entra em frenzy sem provocacao sobrenatural. | `Intelligence + Science`, `Intelligence + Occult`, variavel por Resonance |

## Detalhamento por Cla

### Brujah

**Peculiaridade:** Brujah sao movidos por causa, raiva, inconformismo ou desejo de derrubar sistemas. Podem ser ativistas sinceros, agitadores vazios, intelectuais radicais ou monstros que racionalizam violencia como libertacao.

**Bonus de criacao:** acesso a Celerity, Potence e Presence como disciplinas de cla. A criacao deve sugerir habilidades ligadas a combate, lideranca, intimidacao, politica ou rua.

**Bane:** penalidade igual a Bane Severity para resistir a fury frenzy, sem reduzir abaixo de 1 dado.

**Surto da Besta:** Rebellion. O personagem sente necessidade de confrontar autoridade, ordem, expectativa ou comando. Enquanto nao desafiar o status quo, sofre penalidade.

**Pool de dados sugerido:**

- `Strength + Brawl` para briga direta;
- `Charisma + Intimidation` para incendiar uma multidao;
- `Manipulation + Persuasion` para virar alguem contra uma autoridade;
- `Dexterity + Athletics` para acao rapida com Celerity.

**Dicas para Narrador - componente habilitavel:**

- Pressione o Brujah com ordens razoaveis, nao apenas tiranicas. O drama melhora quando desobedecer custa caro.
- Evite reduzir o cla a "brigao". O melhor Brujah tem tese, ferida e contradição.
- Use a Compulsao para criar escolhas: obedecer por estrategia ou destruir a estrategia por orgulho.
- NPCs Brujah devem desafiar hipocrisia dos jogadores, especialmente quando a coterie vira autoridade.

### Gangrel

**Peculiaridade:** Gangrel encarnam sobrevivencia, territorio, instinto e adaptacao. Podem ser eremitas, andarilhos urbanos, predadores corporativos ou protetores ferozes.

**Bonus de criacao:** acesso a Animalism, Fortitude e Protean. A criacao deve sugerir Survival, Animal Ken, Brawl, Athletics e Awareness.

**Bane:** apos frenesi, manifesta traços animais em numero ligado a Bane Severity. Cada traço reduz um atributo em 1 ate o fim da duracao definida pela regra.

**Surto da Besta:** Feral Impulses. A fala, a postura e a resolucao de conflitos ficam animalescas. O personagem sofre penalidade em Manipulation e Intelligence, e pode ter dificuldade de se expressar.

**Pool de dados sugerido:**

- `Stamina + Survival` para resistir e rastrear;
- `Wits + Animal Ken` para lidar com animais;
- `Strength + Brawl` para combate feral;
- `Resolve + Fortitude` para suportar dano e pressao.

**Dicas para Narrador - componente habilitavel:**

- Trate o Gangrel como territorial: pergunte o que ele protege e o que considera invasao.
- Use o Bane como marca visivel de perda de controle, nao apenas penalidade.
- Mostre que "feral" nao significa burro. Instinto pode ser uma forma de inteligencia.
- Coloque dilemas entre liberdade e pertencimento a coterie.

### Malkavian

**Peculiaridade:** Malkavians percebem padroes, sinais e verdades de formas que os outros chamam de loucura. Podem ser profetas, investigadores, conspiracionistas, terapeutas, hackers sociais ou fanaticos.

**Bonus de criacao:** acesso a Auspex, Dominate e Obfuscate. A criacao deve sugerir Awareness, Insight, Investigation, Occult e Subterfuge.

**Bane:** quando sofre Bestial Failure ou Compulsion, escolhe uma categoria de pools afetada por penalidade igual a Bane Severity durante a cena.

**Surto da Besta:** Delusion. O personagem interpreta realidade por sinais distorcidos. Sofre penalidades em Dexterity, Manipulation, Composure, Wits e terror frenzy.

**Pool de dados sugerido:**

- `Wits + Awareness` para perceber sinais;
- `Intelligence + Investigation` para ligar pistas;
- `Resolve + Auspex` para percepcoes sobrenaturais;
- `Manipulation + Dominate` para controlar narrativa alheia.

**Dicas para Narrador - componente habilitavel:**

- Nunca use o Malkavian como piada. Trate percepcoes distorcidas como horror, dom e custo.
- Combine com o jogador a forma da aflicao na criacao.
- Dê informacoes verdadeiras em formato dificil, nao apenas alucinacoes falsas.
- Em Compulsion, ofereça pistas misturadas a obsessao para que o jogador ainda tenha agencia.

### Nosferatu

**Peculiaridade:** Nosferatu vivem de segredo, ocultamento e informacao. Sao monstros visiveis demais para a superficie e valiosos demais para serem ignorados.

**Bonus de criacao:** acesso a Animalism, Obfuscate e Potence. A criacao deve sugerir Stealth, Investigation, Technology, Streetwise e Larceny.

**Bane:** todos contam como Repulsive 2 e nao podem melhorar Looks. Disfarces humanos sofrem penalidade igual a Bane Severity.

**Surto da Besta:** Cryptophilia. O personagem fica consumido por descobrir segredos e sofre penalidade para acoes que nao avancem essa busca.

**Pool de dados sugerido:**

- `Wits + Stealth` para vigiar sem ser visto;
- `Intelligence + Investigation` para descobrir segredo;
- `Intelligence + Technology` para vigilancia digital;
- `Strength + Potence` para neutralizar rapidamente uma ameaca.

**Dicas para Narrador - componente habilitavel:**

- Dê ao Nosferatu informacao util, mas sempre com preco social, moral ou logistico.
- Use beleza, espelhos sociais e lugares publicos como pressao constante.
- Evite punir toda interacao social; o interessante e como ele contorna a rejeicao.
- Crie segredos que tentem o personagem a trair confianca da coterie.

### Toreador

**Peculiaridade:** Toreador buscam beleza, experiencia, arte, desejo e intensidade. Podem ser artistas sinceros, criticos cruéis, socialites, musas, colecionadores ou predadores esteticos.

**Bonus de criacao:** acesso a Auspex, Celerity e Presence. A criacao deve sugerir Performance, Persuasion, Etiquette, Insight e Craft.

**Bane:** em ambiente que contrarie sua estetica, perde Bane Severity em pools para usar disciplinas.

**Surto da Besta:** Obsession. O personagem fica fixado em algo belo e sofre penalidade para agir fora desse foco.

**Pool de dados sugerido:**

- `Charisma + Performance` para fascinar;
- `Manipulation + Persuasion` para seduzir socialmente;
- `Wits + Auspex` para captar detalhes;
- `Dexterity + Celerity` para agir com graca e velocidade.

**Dicas para Narrador - componente habilitavel:**

- Pergunte qual estetica define o personagem. Beleza para um Toreador nao precisa ser "bonito".
- Use ambientes feios, vulgares ou emocionalmente vazios para pressionar o Bane.
- A Obsession deve atrair e atrasar, nao remover o jogador da cena.
- Coloque o Toreador diante de arte feita por pessoas moralmente repulsivas.

### Tremere

**Peculiaridade:** Tremere sao feiticeiros do sangue, estudiosos e sobreviventes de uma estrutura quebrada. Poder, conhecimento e controle definem o cla, mesmo quando a antiga hierarquia falha.

**Bonus de criacao:** acesso a Auspex, Dominate e Blood Sorcery. A criacao deve sugerir Occult, Academics, Investigation, Medicine e Science.

**Bane:** vitae Tremere nao cria Blood Bond em outros Kindred. Mortais e ghouls exigem ingestões adicionais iguais a Bane Severity para formar vinculo.

**Surto da Besta:** Perfectionism. O personagem sofre penalidade ate obter um sucesso critico ou repetir a tarefa com rigor suficiente.

**Pool de dados sugerido:**

- `Intelligence + Occult` para pesquisa arcana;
- `Resolve + Blood Sorcery` para rituais e efeitos de sangue;
- `Manipulation + Dominate` para comando;
- `Intelligence + Investigation` para analise.

**Dicas para Narrador - componente habilitavel:**

- Pressione o Tremere com informacao incompleta e prazos ruins.
- Use Perfectionism para criar custo de tempo, nao para travar a cena.
- Explore a queda da Piramide: quem ele obedece agora? Quem quer controla-lo?
- Rituais devem pedir recursos, risco e rastros narrativos.

### Ventrue

**Peculiaridade:** Ventrue sao lideres, administradores e predadores seletivos. Acreditam em ordem, heranca, comando e legitimidade, mesmo quando tudo isso e fachada.

**Bonus de criacao:** acesso a Dominate, Fortitude e Presence. A criacao deve sugerir Leadership, Finance, Politics, Etiquette e Persuasion.

**Bane:** so se alimenta adequadamente de um tipo especifico de presa. Fora da preferencia, precisa gastar Willpower igual a Bane Severity ou vomita o sangue.

**Surto da Besta:** Arrogance. O personagem precisa assumir comando e fazer alguem obedecer uma ordem nao sobrenatural.

**Pool de dados sugerido:**

- `Charisma + Leadership` para comandar;
- `Manipulation + Dominate` para impor vontade;
- `Resolve + Fortitude` para resistir;
- `Resolve + Awareness` para identificar presa adequada.

**Dicas para Narrador - componente habilitavel:**

- Desafie a autoridade do Ventrue com crises em que mandar nao basta.
- A preferencia alimentar deve ser especifica o bastante para gerar cena, nao impossivel a ponto de inviabilizar jogo.
- Use subordinados incompetentes, rivais educados e favores antigos.
- Arrogance funciona melhor quando obedecer a ordem cria outro problema.

### Caitiff

**Peculiaridade:** Caitiff sao sem cla, sem pedigree e sem protecao. Sua forca vem da flexibilidade, mas a sociedade vampirica os trata como erro, ameaça ou vergonha.

**Bonus de criacao:** escolha flexivel de disciplinas conforme campanha. Disciplinas Caitiff custam novo nivel x 6 XP.

**Bane:** sem Bane comum. Comeca com Suspect 1 e nao pode comprar Status positivo na criacao.

**Surto da Besta:** sem compulsao de cla padrao. Usar compulsao geral ou uma compulsao customizada definida pelo Narrador.

**Pool de dados sugerido:** depende do conceito e das disciplinas escolhidas.

**Dicas para Narrador - componente habilitavel:**

- Faça o preconceito contra Caitiff aparecer socialmente, nao como bloqueio constante de jogo.
- A liberdade de disciplinas deve vir com custo: falta mentor, falta tradicao, falta protecao.
- Ofereça escolhas entre esconder origem ou assumir marginalidade.
- Um Caitiff funciona bem como ponte entre neonatos, thin-bloods e excluidos.

### Thin-blood

**Peculiaridade:** Thin-bloods vivem entre mortalidade e vampirismo. Sao rejeitados pelos Kindred, mas mantem conexoes humanas e uma plasticidade que vampiros tradicionais temem.

**Bonus de criacao:** usa Thin-Blood Alchemy, meritos e falhas proprios. Pode manifestar disciplinas temporarias pela Resonance do sangue consumido.

**Bane:** nao possui Bane de cla. Tem Blood Potency 0 e limitacoes para Blood Bond, Embrace e criacao de ghouls.

**Surto da Besta:** nao possui compulsao de cla. Normalmente nao entra em frenzy sem provocacao sobrenatural.

**Pool de dados sugerido:**

- `Intelligence + Science` para alquimia experimental;
- `Intelligence + Occult` para formulae e simbolismo;
- pools temporarios conforme disciplina obtida por Resonance.

**Dicas para Narrador - componente habilitavel:**

- Use o thin-blood como personagem de fronteira: humano demais para Kindred, morto demais para humanos.
- Explore necessidades praticas: sol, emprego, familia, medo de marcação e caca.
- A alquimia deve parecer improvisada, perigosa e pessoal.
- Evite tratar thin-blood apenas como "fraco"; eles sao adaptaveis e socialmente imprevisiveis.

## Componente Opcional do Narrador

### Nome sugerido

`StorytellerClanGuidance`

### Objetivo

Exibir orientacoes expandidas para o Narrador lidar com personagens de cada cla sem expor essas dicas ao jogador.

### Configuracao

```json
{
  "feature": "storyteller_clan_guidance",
  "enabled": true,
  "scope": "campaign",
  "visible_to_roles": ["STORYTELLER"],
  "hide_from_players": true
}
```

### Conteudo exibido

Para cada cla, o componente pode exibir:

- temas fortes do cla;
- formas de pressionar o Bane;
- formas de acionar a Compulsao sem retirar agencia;
- ganchos de NPCs;
- conflitos sociais provaveis;
- alertas de seguranca narrativa;
- sugestoes de cenas e consequencias.

### Eventos que podem abrir o componente

| Evento | Comportamento |
| --- | --- |
| Jogador escolhe cla | Mostra dicas de criacao e conflitos futuros. |
| Bestial Failure | Mostra Compulsao de Cla e sugestoes de cena. |
| Frenzy | Mostra Bane, marcas e consequencias. |
| Uso de disciplina de cla | Mostra riscos narrativos e possiveis complicacoes. |
| Cena social importante | Mostra alavancas de status, preconceito e politica vampirica. |

## Regras de Implementacao

### Validacao

- Um personagem nao pode ter mais de um cla.
- Caitiff e Thin-blood devem bloquear selecao de Bane/Compulsao de cla tradicional.
- Thin-blood deve bloquear disciplinas iniciais comuns salvo regra especifica de Resonance ou Thin-Blood Alchemy.
- O sistema deve aplicar Bane automaticamente apos selecao de cla.
- O sistema deve registrar Compulsao de Cla em `character_compulsions`.

### Campos sugeridos

```sql
clan_presets
clan_disciplines
clan_banes
clan_compulsions
character_clan_state
storyteller_clan_guidance
```

### APIs sugeridas

```http
GET /api/rules/vtm-v5/clans
GET /api/rules/vtm-v5/clans/{clanCode}
GET /api/rules/vtm-v5/clans/{clanCode}/storyteller-guidance
POST /api/characters/{characterId}/clan
POST /api/characters/{characterId}/compulsions/trigger
```

### Criterios de aceite

- Ao selecionar Brujah, a ficha recebe Celerity, Potence e Presence como disciplinas de cla.
- Ao selecionar Nosferatu, a ficha registra Repulsive 2 e bloqueia aumento de Looks.
- Ao selecionar Ventrue, a ficha exige uma preferencia alimentar.
- Ao selecionar Caitiff, o sistema bloqueia compra de Status positivo na criacao.
- Ao selecionar Thin-blood, o sistema aplica Blood Potency 0 e remove Bane de cla.
- Ao ocorrer Bestial Failure, o sistema sugere a Compulsao do cla correspondente.
- O jogador nao ve dicas expandidas do Narrador.
- O Narrador ve o componente expandido quando `storyteller_clan_guidance.enabled = true`.

