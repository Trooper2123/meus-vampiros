# SPEC — Criação e Gerenciamento de NPCs

**Projeto:** Meus Vampiros  
**Sistema:** Vampire: The Masquerade V5  
**Versão:** 1.1  
**Status:** Proposta para implementação

## 1. Objetivo

Implementar um módulo de **criação, gerenciamento e utilização de NPCs (Personagens Não Jogadores)** integrado aos módulos existentes de Personagens, Mesas/Campanhas e Modo Sessão. O narrador poderá criar desde figurantes até antagonistas complexos, usando fichas simples, intermediárias ou completas.

**Diretrizes:** rapidez de criação; fidelidade às mecânicas V5; catálogo reutilizável; personalização; rolagens e combate integrados; controle de visibilidade pelo narrador; integração com personagens, carniçais e campanhas.

## 2. Referências e distinção entre regras

| Referência | Localização | Uso |
|---|---|---|
| Vampire: The Masquerade V5 — Corebook | pp. 370–372 | Antagonistas simples e blocos de NPCs |
| Vampire: The Masquerade V5 — Corebook | p. 185 | Modelos de mortais |
| Sabbat: The Black Hand | *The Killing Time: Antagonists*, a partir da p. 81 | Antagonistas Sabbat e traços relevantes |
| Gehenna War | Cap. 5, p. 116 | Antagonistas com Disciplinas e Potência de Sangue |
| Let the Streets Run Red | p. 102 | Caçadores e pools simplificados |
| V5 Companion | pp. 46 e 53–55 | Mortais e carniçais |
| In Memoriam | p. 9 | Modelo rápido de ancilla NPC |

**Regra personalizada do projeto:** a escala de ameaça 1–7, sua relação com a média de sucessos e a classificação do nível 7 como Matusalém não são regras oficiais da V5. O motor oficial continua responsável por dados, críticos, Fome, dano e modificadores.

## 3. Modalidades de ficha

### RF-001 — Seleção da modalidade

- **SIMPLE:** nome, conceito, criatura, papel, ameaça, dificuldade geral, descrição e notas. Para figurantes e encontros rápidos.
- **INTERMEDIATE:** todos os campos básicos, pools padrão, pools excepcionais, Vitalidade, Força de Vontade, poderes especiais, equipamentos e notas. Para NPCs recorrentes e conflitos.
- **FULL:** reutiliza a ficha completa do módulo Personagens, incluindo atributos, habilidades, Disciplinas, vantagens, defeitos e recursos aplicáveis.

A modalidade determina os campos obrigatórios, a resolução de testes e a interface de acompanhamento. Fichas completas utilizam atributos reais, não o nível de ameaça como substituto.

### RF-002 — Conversão de modalidades

- Simples → Intermediária: preservar dados básicos e sugerir pools.
- Intermediária → Completa: preservar dados narrativos e solicitar distribuição de atributos e habilidades.
- Completa → Intermediária: criar representação resumida sem destruir a ficha original.

Conversões devem apresentar prévia e confirmação quando houver risco de perda de informações; valores inferidos não serão gravados como definitivos sem revisão.

## 4. Nível de ameaça

### RF-003 — Escala obrigatória de 1 a 7

Obrigatória para fichas simples e intermediárias. **O nível de ameaça representa, antes de tudo, o grau de dificuldade que os personagens jogadores terão para lidar com esse NPC e superar a oposição que ele oferece na crônica.** Não é uma medida exclusiva de poder físico, combate, geração, idade ou quantidade de dados.

"Lidar com o NPC" inclui, conforme seu papel na história: enfrentá-lo, sobreviver a seus ataques, negociar, convencê-lo, enganá-lo, investigá-lo, escapar de sua influência, contornar seus recursos, frustrar seus planos ou vencê-lo em um conflito social, mental ou físico.

A **média de sucessos** é o **parâmetro matemático de calibração** desse grau de dificuldade: indica quantos sucessos o NPC pode produzir, em média, **quando atua em sua principal área de competência**, e não em todos os testes. Sua influência, aliados, informações, posição política e recursos narrativos também podem tornar o NPC mais difícil de superar, sem elevar artificialmente todos os seus pools.

**Regra de interpretação obrigatória para UI, documentação e APIs:** apresentar o campo como `Nível de ameaça — dificuldade de lidar com o NPC`, com explicação de que a classificação abrange oposição física, social, mental e narrativa. Não rotular o campo apenas como "poder de combate" ou "média de acertos".

| Nível | Classificação | Pool de referência | Sucessos médios |
|---|---|---:|---:|
| 1 | Figurante | 2 | 1 |
| 2 | Fraco | 4 | 2 |
| 3 | Moderado | 6 | 3 |
| 4 | Significativo | 8 | 4 |
| 5 | Grande | 10 | 5 |
| 6 | Severo | 12 | 6 |
| 7 | Matusalém | 14 | 7 |

Os rótulos são referências narrativas personalizáveis; o nível 7 não exige que o NPC seja vampiro. **"Matusalém" designa o patamar extremo de dificuldade**, não uma exigência literal de idade ou natureza vampírica.

**Exemplos de interpretação:**
- Um investigador mortal pode ser difícil de enfrentar por sua investigação, rede de contatos e provas, mesmo sem grande capacidade de combate.
- Um Ventrue influente pode ser ameaça 6 pela combinação de poder político, recursos, aliados e competência social, embora tenha pools físicos modestos.
- Um combatente com pool de ataque elevado pode ser menos ameaçador fora de um confronto direto. O narrador define o nível pela dificuldade global de lidar com ele na crônica.

**Importante:** o nível de ameaça não é automaticamente a Dificuldade numérica de toda rolagem contra o NPC. Em testes concretos, usar a dificuldade contextual, os pools registrados e as regras de resolução V5; a escala expressa o desafio global oferecido pelo personagem.

### RF-004 — Referência matemática para calibrar a dificuldade de lidar com o NPC

Para dados comuns de dez faces, resultados 6–10 contam como sucesso, com probabilidade de 50% por dado:

```text
poolReferencia = nivelAmeaca * 2
sucessosMedios = poolReferencia / 2
```

**Exemplo:** vampiro recém-criado com Atributo 4 + Habilidade 4 + Surto de Sangue 2 = **10 dados**, média teórica de **5 sucessos**, referência de ameaça **5**. A média não incorpora efeitos de críticos, Fome, rerrolagens ou outros modificadores.

### RF-005 — Aplicação do nível de ameaça como desafio global

- **Simples:** o nível expressa o desafio geral que o NPC impõe e sugere pool de referência para sua competência principal; a dificuldade de cada ação é definida separadamente. Permitir pool e dificuldade personalizados.
- **Intermediária:** o nível representa a dificuldade global de superar o NPC; a média de sucessos é apenas parâmetro de calibração. Pools explícitos prevalecem. Pools excepcionais podem superar os padrões e a referência de ameaça.
- **Completa:** não usar ameaça para substituir a ficha mecânica. Uma eventual classificação narrativa de perigo não altera os pools reais.
- Discrepâncias entre ameaça e pools geram **alerta não bloqueante**. O narrador pode justificar a diferença por influência, recursos, informações, aliados ou outras formas de oposição que tornem o NPC difícil de lidar.

## 5. Ficha intermediária

### RF-006 — Modelo Police Detective

**Police Detective** — policial que pode investigar crimes praticados por vampiros mesmo sem conhecer sua natureza sobrenatural.

| Standard Dice Pools | Dados |
|---|---:|
| Physical | 4 |
| Social | 3 |
| Mental | 4 |

| Secondary Attributes | Valor |
|---|---:|
| Health | 6 |
| Willpower | 5 |

| Exceptional Dice Pools | Dados |
|---|---:|
| Athletics | 5 |
| Firearms | 5 |
| Investigation | 6 |
| Streetwise | 5 |

O bloco não fornece nível de ameaça oficial; o app poderá **sugerir 3**, tomando o maior pool excepcional (6 dados) como referência, mas deverá perguntar ao narrador.

### RF-007 — Pools padrão

```typescript
type StandardDicePools = {
  physical: number
  social: number
  mental: number
}
```

### RF-008 — Pools excepcionais

```typescript
type ExceptionalDicePool = {
  id: string
  skillCode: string | null
  customName: string | null
  dicePool: number
  description?: string
}
```

Permitir habilidades catalogadas ou personalizadas, edição e exclusão. Impedir duplicações indistinguíveis. O pool excepcional **substitui** o padrão, não é somado a ele. Modificadores situacionais são aplicados na rolagem.

### RF-009 — Recursos

Obrigatórios: Vitalidade máxima/atual e Força de Vontade máxima/atual. Distinguir dano superficial e agravado quando aplicável. Opcionais conforme criatura: Fome, Potência de Sangue, Humanidade, Disciplinas, equipamentos e condições especiais.

### RF-010 — Prioridade para resolver testes

1. Pool excepcional correspondente.
2. Pool padrão da categoria.
3. Pool de referência do nível de ameaça como fallback quando não houver pool aplicável.
4. Modificadores situacionais.
5. Motor V5 de rolagem.

Exemplo: Police Detective testa Investigation com **6 dados**; outro teste Mental sem especialização usa **4 dados**. Mostrar a origem do pool e permitir revisão antes da rolagem.

## 6. Ficha simples

### RF-011 — Criação rápida

Obrigatórios: nome/identificação, tipo de criatura, papel narrativo e nível de ameaça. Demais campos opcionais.

### RF-012 — Resolução simplificada

- **Teste contra dificuldade:** jogador enfrenta dificuldade definida para a ação.
- **Rolagem ativa:** NPC utiliza o pool sugerido pelo nível.
- **Teste resistido:** comparar rolagens conforme V5.

Não equiparar automaticamente nível de ameaça à dificuldade de todos os testes.

## 7. Ficha completa

### RF-013 — Reutilização do módulo Personagens

Reutilizar os nove atributos, habilidades, especializações, clã, geração, senhor, Disciplinas e poderes, Vantagens/Defeitos, Potência de Sangue, Fome, Humanidade, Vitalidade, Força de Vontade, convicções, histórico, recursos e relacionamentos aplicáveis. O narrador pode configurar NPCs excepcionais sem ser obrigado à distribuição inicial ou aos custos de XP dos jogadores; manter validações necessárias ao motor mecânico.

### RF-014 — Progressão

Permitir ajustes manuais, evolução opcional por XP, mudanças narrativas e aquisição de poderes. Registrar histórico de alterações.

## 8. Criaturas, papéis e carniçais

### RF-015 — Classificações independentes

**Tipos iniciais:** Mortal, Vampiro, Carniçal, Lupino, Aparição, Múmia, Outro e Personalizado. Tipos sem motor próprio poderão utilizar regras personalizadas sem implicar suporte mecânico completo.

**Papéis:** Aliado, Neutro, Rival, Antagonista, Figurante e Personalizado. Mudanças de papel não recriam a ficha.

### RF-016 — Carniçais vinculados

Permitir associar NPC Carniçal a um vampiro existente, consultar o domitor e o estado do vínculo de sangue, vincular à campanha e usar em sessões. Reutilizar o domínio e as regras de carniçais já previstas, sem duplicá-los.

## 9. Catálogo de modelos

### RF-017 — Modelos oficiais e referências

Categorias: mortais (civil, segurança, criminoso, detetive); caçadores (independente, emboscador); carniçais (servo, guarda-costas, agente); vampiros (neófito, ancilla, ancião); Sabbat (combatente, infiltrador, líder); sobrenaturais (modelo genérico).

Preservar nomes originais em inglês, oferecer tradução e descrição PT-BR, e registrar livro, edição, página e origem dos dados. Só identificar como **modelo oficial** os blocos efetivamente presentes nas fontes; modelos derivados ou inventados devem ser rotulados como personalizados.

### RF-018 — Personalização

Criar, duplicar, salvar NPC como modelo, reutilizar entre campanhas e restaurar valores originais. Modelos oficiais são imutáveis; modificações criam cópias independentes.

## 10. Gerenciamento e relacionamentos

### RF-019 — Listagem e CRUD

Área NPCs para narradores: pesquisa, filtros por campanha/criatura/papel/modalidade/ameaça, ordenação, indicadores de ativo/arquivado/em sessão e ações de criar, visualizar, editar, duplicar, arquivar e excluir.

### RF-020 — Separação de escopos

- **Definição:** identidade, atributos e estatísticas reutilizáveis.
- **Instância de campanha:** papel, localização, relacionamentos e estado persistente.
- **Instância de sessão:** recursos atuais, condições e participação no encontro.

Uma definição poderá ser associada a várias campanhas sem compartilhar automaticamente estados temporários.

### RF-021 — Relacionamentos

Permitir relações com NPCs e personagens: aliado, inimigo, contato, senhor, cria, domitor, carniçal, subordinado, superior e personalizado. Reutilizar o modelo de relacionamentos existente.

## 11. Modo Sessão

### RF-022 — Inclusão de NPCs

Adicionar NPCs da campanha à sessão sem navegar para outra página; exibir painel compacto com identificação, modalidade, ameaça, recursos e ações.

### RF-023 — Rolagens

Permitir pools padrão/excepcionais, dificuldade simplificada, testes resistidos, modificadores, rolagens ocultas/reveladas. Utilizar o motor V5 existente com críticos, dados de Fome e demais efeitos quando aplicáveis.

### RF-024 — Combate

Selecionar NPC, atacar/defender, registrar dano superficial e agravado, atualizar Vitalidade e Força de Vontade, aplicar condições, usar poderes e encerrar participação. Não inventar estatísticas ausentes: utilizar mecanismo simplificado ou pedir valores ao narrador.

### RF-025 — Privacidade

NPCs privados por padrão. Narrador pode revelar seletivamente nome, retrato, descrição, identidade, rolagens e estado de combate. Nunca revelar automaticamente ameaça, pools, fraquezas, poderes ocultos ou notas privadas. Impor autorização e filtragem **no backend**, não apenas na interface.

## 12. Interface

### RF-026 — Fluxo de criação

1. Identificação e campanha.
2. Modalidade da ficha.
3. Nível de ameaça (Simples/Intermediária).
4. Estatísticas, recursos e poderes.
5. Narrativa, motivações e relacionamentos.
6. Revisão, alertas e salvamento.

Exibir somente os campos relevantes à modalidade.

### RF-027 — Seletor de ameaça

Controle 1–7 com classificação, pool de referência e média de sucessos em tempo real; informar que se trata de estimativa, não resultado garantido.

### RF-028 — Visualização rápida

Painel lateral na sessão. Fichas intermediárias mostram pools e recursos; simples mostram ameaça e ações rápidas; completas oferecem acesso à ficha e aos controles de combate.

## 13. Modelo lógico de dados

Ajustar nomes finais ao esquema PostgreSQL do repositório.

```typescript
type NpcSheetType = 'SIMPLE' | 'INTERMEDIATE' | 'FULL'
type NpcRole = 'ALLY' | 'NEUTRAL' | 'RIVAL' | 'ANTAGONIST' | 'EXTRA' | 'CUSTOM'

type Npc = {
  id: string
  ownerId: string
  name: string
  concept?: string
  description?: string
  creatureType: string
  role: NpcRole
  sheetType: NpcSheetType
  threatLevel?: number
  templateId?: string
  characterId?: string
  appearance?: string
  motivations?: string
  privateNotes?: string
  status: 'ACTIVE' | 'ARCHIVED'
  createdAt: string
  updatedAt: string
}

type NpcSpecialAbility = {
  id: string
  name: string
  description: string
  disciplineCode?: string
  powerCode?: string
  mechanics?: Record<string, unknown>
}

type NpcIntermediateStats = {
  npcId: string
  physicalPool: number
  socialPool: number
  mentalPool: number
  healthMax: number
  willpowerMax: number
  exceptionalPools: ExceptionalDicePool[]
  specialAbilities: NpcSpecialAbility[]
}

type CampaignNpc = {
  id: string
  campaignId: string
  npcId: string
  roleOverride?: NpcRole
  location?: string
  relationshipNotes?: string
  campaignNotes?: string
}

type NpcSessionState = {
  id: string
  sessionId: string
  campaignNpcId: string
  instanceKey: string
  healthCurrent?: number
  willpowerCurrent?: number
  conditions: string[]
  isActive: boolean
}
```

**Restrições:** ameaça obrigatória de 1 a 7 para Simple/Intermediate; `characterId` referencia ficha completa quando aplicável; associação N:N com campanhas; estado independente por instância. `instanceKey` permite múltiplos guardas iguais com recursos separados. Reconciliação explícita entre sessão e campanha no encerramento.

## 14. API sugerida

| Método | Endpoint | Ação |
|---|---|---|
| GET | `/api/npcs` | Listar NPCs autorizados |
| POST | `/api/npcs` | Criar NPC |
| GET | `/api/npcs/:id` | Consultar ficha |
| PATCH | `/api/npcs/:id` | Atualizar |
| DELETE | `/api/npcs/:id` | Excluir/arquivar |
| POST | `/api/npcs/:id/duplicate` | Duplicar |
| POST | `/api/npcs/:id/convert` | Converter modalidade |
| GET | `/api/npc-templates` | Catálogo |
| POST | `/api/campaigns/:id/npcs` | Vincular à campanha |
| POST | `/api/sessions/:id/npcs` | Adicionar à sessão |
| POST | `/api/sessions/:id/npc-rolls` | Executar rolagem |

Validar autenticação, propriedade, papel de narrador, participação em campanha/sessão e visibilidade. Executar poderes somente por mecanismos validados; não executar código arbitrário em `mechanics`.

## 15. Validações

| ID | Cenário | Resultado |
|---|---|---|
| VAL-001 | Ameaça fora de 1–7 | Rejeitar |
| VAL-002 | Ficha simples sem ameaça | Rejeitar |
| VAL-003 | Intermediária sem pools padrão | Rejeitar |
| VAL-004 | Pool negativo/não inteiro | Rejeitar |
| VAL-005 | Recurso atual maior que máximo | Rejeitar |
| VAL-006 | Pool personalizado fora do catálogo | Permitir |
| VAL-007 | Campanha não autorizada | Rejeitar |
| VAL-008 | Jogador tenta editar NPC privado | Rejeitar |
| VAL-009 | Especialização supera ameaça | Alertar sem bloquear |
| VAL-010 | Edição de modelo oficial | Criar cópia |
| VAL-011 | Ficha completa sem dados para teste | Solicitar dados/ajuste |
| VAL-012 | Conversão com perda potencial | Exigir confirmação |

## 16. Testes de aceitação

- **CT-001:** Simples ameaça 4 usa pool ativo de 8 dados, média teórica 4.
- **CT-002:** Police Detective usa 6 dados em Investigation.
- **CT-003:** Police Detective usa 4 dados em teste Mental não excepcional.
- **CT-004:** NPC ameaça 3 com Firearms 9 exibe alerta e pode ser salvo.
- **CT-005:** jogador não recebe dados privados de NPC não revelado pela API.
- **CT-006:** três instâncias do mesmo guarda mantêm Vitalidade independente.
- **CT-007:** NPC completo rola pelos atributos/habilidades reais.
- **CT-008:** persistência de sessão não altera outras campanhas.

## 17. Requisitos não funcionais

- **RNF-001:** reutilizar componentes e serviços existentes.
- **RNF-002:** não duplicar o motor de rolagem.
- **RNF-003:** nomes originais em inglês e traduções PT-BR.
- **RNF-004:** rastrear livro, edição e página das referências.
- **RNF-005:** autorização e proteção de campos no servidor.
- **RNF-006:** interface responsiva para sessão.
- **RNF-007:** histórico/auditoria de alterações e rolagens.
- **RNF-008:** testes unitários e de integração para regras críticas.
- **RNF-009:** permitir recriar schema e seeds na fase experimental.
- **RNF-010:** não priorizar migração retrocompatível de dados experimentais.

## 18. Fases de implementação

1. **Domínio e persistência:** entidades, schema, validações, relações e CRUD.
2. **Fichas e catálogo:** modalidades, ameaça, pools, modelos e personalização.
3. **Modo Sessão:** seleção, rolagens, combate, condições, recursos e revelação.
4. **Evolução e relações:** conversão, vínculo de carniçais, histórico e progressão.

## 19. Critérios de conclusão

A entrega será concluída quando: três modalidades funcionarem; ameaça 1–7 estiver testada; ficha intermediária seguir o modelo V5; narrador puder gerenciar NPCs e vinculá-los a campanhas; NPCs participarem de rolagens e combate; recursos persistirem corretamente; dados privados forem protegidos; catálogo for reutilizável e personalizável; domínios existentes forem reaproveitados; testes críticos estiverem passando.

**Decisão arquitetural:** NPCs constituem domínio próprio, reutilizando motores de Personagens, Rolagens, Combate, Carniçais e Relacionamentos existentes.
