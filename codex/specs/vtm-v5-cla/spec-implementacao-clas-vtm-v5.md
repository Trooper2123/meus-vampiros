# Spec - Implementacao de Clas VtM V5

## 1. Objetivo

Implementar o modulo de clas no app Meus Vampiros, usando como base o arquivo `referencia-clas-vtm-v5.md`.

O modulo deve permitir:

- listar clas disponiveis por campanha;
- selecionar cla durante criacao de ficha;
- aplicar disciplinas iniciais de cla;
- registrar Bane/defeito de cla;
- registrar Compulsao de Cla, tambem chamada nesta spec de surto da Besta;
- sugerir pools de dados recorrentes;
- suportar Caitiff e Thin-blood como casos especiais;
- expor dicas expandidas apenas ao Narrador por componente habilitavel.

## 2. Escopo

### 2.1 Dentro do escopo

- Seed inicial dos clas do Corebook presentes na referencia.
- Entidades de dominio para cla, disciplinas, Bane, Compulsao e dicas do Narrador.
- Selecao de cla na criacao de ficha.
- Validacoes de criacao.
- Aplicacao automatica de regras do cla.
- APIs de consulta e atribuicao de cla.
- Componente opcional `StorytellerClanGuidance`.
- Regras de visibilidade entre Jogador e Narrador.

### 2.2 Fora do escopo inicial

- Implementacao completa de todas as disciplinas e poderes.
- Automacao completa de cada Bane em combate/sessao.
- Clãs citados sem bloco completo na referencia, como Lasombra, Banu Haqim, Ministry, Ravnos, Hecata, Tzimisce e Salubri.
- Balanceamento customizado por mesa alem de flags de campanha.

## 3. Premissas

- O app ja possui entidades de personagem e campanha.
- A ficha de personagem ja possui ou passara a possuir `character_type`, atributos, habilidades, disciplinas, vantagens/falhas e status.
- O banco esta em fase de desenvolvimento/teste, entao a implementacao pode priorizar schema limpo e seeds diretos.
- O Narrador e a autoridade final para habilitar conteudos opcionais, sobrescrever regras e liberar clãs incompletos/customizados.

## 4. Requisitos Funcionais

### RF-01 - Listar clas disponiveis

O sistema deve listar os clas disponiveis para selecao na campanha.

Cada item deve retornar:

- codigo;
- nome;
- resumo;
- tipo: `CLAN`, `CLANLESS`, `THIN_BLOOD`;
- fonte;
- disciplinas de cla;
- Bane resumido;
- Compulsao resumida;
- status de selecao.

### RF-02 - Selecionar cla na ficha

Durante criacao ou edicao autorizada, o usuario deve poder selecionar um cla.

Regras:

- personagem vampiro comum pode selecionar um cla disponivel;
- Caitiff e Thin-blood sao opcoes exclusivas;
- nao pode haver mais de um cla ativo por personagem;
- alteracao de cla em ficha aprovada exige permissao do Narrador.

### RF-03 - Aplicar disciplinas de cla

Ao selecionar um cla comum:

- o sistema registra as 3 disciplinas de cla;
- a tela de criacao permite escolher 2;
- uma disciplina recebe 2 pontos;
- outra recebe 1 ponto;
- o jogador deve escolher poderes validos para cada ponto.

### RF-04 - Aplicar Bane/defeito de cla

Ao selecionar cla:

- o sistema cria um registro em `character_clan_state`;
- o Bane deve aparecer na ficha;
- se o Bane exigir configuracao, a ficha deve bloquear finalizacao ate preencher.

Exemplo:

- Ventrue deve informar preferencia alimentar.
- Malkavian deve informar categoria/natureza da aflicao.
- Gangrel deve permitir registrar marcas animais quando ocorrerem.

### RF-05 - Registrar Compulsao de Cla

Ao selecionar cla:

- o sistema registra a compulsao padrao;
- a compulsao deve poder ser acionada por evento de jogo;
- deve haver historico de ocorrencias.

### RF-06 - Suportar Caitiff

Caitiff deve:

- nao receber disciplinas de cla;
- escolher 3 disciplinas iniciais permitidas pela campanha;
- aplicar pontos iniciais em 2 dessas disciplinas;
- receber Suspect 1;
- bloquear Status positivo na criacao;
- usar custo de disciplina Caitiff em progressao futura.

### RF-07 - Suportar Thin-blood

Thin-blood deve:

- ser considerado sem cla;
- usar Blood Potency 0;
- nao receber Bane de cla;
- nao receber Compulsao de cla;
- usar Thin-Blood Alchemy;
- seguir meritos/falhas proprios;
- bloquear pacote normal de disciplinas iniciais, salvo regra de Resonance ou override do Narrador.

### RF-08 - Exibir pools sugeridos

Cada cla deve possuir pools de dados sugeridos.

Uso:

- tooltips na ficha;
- ajuda de criacao;
- sugestoes para Modo Sessao;
- apoio ao Narrador.

### RF-09 - Dicas expandidas para Narrador

O componente `StorytellerClanGuidance` deve exibir dicas expandidas apenas ao Narrador.

Deve ser habilitavel por campanha.

Eventos que podem abrir o componente:

- jogador escolhe cla;
- Bestial Failure;
- Compulsao acionada;
- Frenzy;
- uso de disciplina de cla;
- cena social importante.

## 5. Requisitos Nao Funcionais

- Seeds devem ser idempotentes.
- Regras devem ser versionadas por fonte.
- A ficha deve manter historico de mudancas de cla.
- O modulo deve permitir novos clas no futuro sem alteracao estrutural.
- Regras ocultas ao jogador nao devem trafegar em respostas de APIs de jogador.
- APIs do Narrador podem retornar conteudo completo.

## 6. Modelo de Dados

### 6.1 `clan_presets`

Tabela principal dos clas.

```sql
create table clan_presets (
  id uuid primary key,
  code varchar(64) not null unique,
  name varchar(120) not null,
  source varchar(80) not null,
  clan_type varchar(40) not null,
  summary text not null,
  peculiarity text,
  selectable boolean not null default true,
  official boolean not null default true,
  requires_storyteller_approval boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamp not null default now(),
  updated_at timestamp not null default now()
);
```

Valores de `clan_type`:

```text
CLAN
CLANLESS
THIN_BLOOD
CUSTOM
INCOMPLETE_REFERENCE
```

### 6.2 `clan_disciplines`

```sql
create table clan_disciplines (
  id uuid primary key,
  clan_preset_id uuid not null references clan_presets(id),
  discipline_code varchar(64) not null,
  is_primary boolean not null default false,
  sort_order integer not null default 0
);
```

### 6.3 `clan_banes`

```sql
create table clan_banes (
  id uuid primary key,
  clan_preset_id uuid not null references clan_presets(id),
  name varchar(120) not null,
  summary text not null,
  implementation_notes text,
  uses_bane_severity boolean not null default true,
  requires_character_configuration boolean not null default false,
  configuration_schema jsonb,
  player_visible boolean not null default true
);
```

Exemplo de `configuration_schema` para Ventrue:

```json
{
  "fields": [
    {
      "key": "feeding_preference",
      "label": "Preferencia alimentar",
      "type": "text",
      "required": true
    }
  ]
}
```

### 6.4 `clan_compulsions`

```sql
create table clan_compulsions (
  id uuid primary key,
  clan_preset_id uuid not null references clan_presets(id),
  name varchar(120) not null,
  trigger varchar(120) not null,
  summary text not null,
  mechanical_effect text,
  default_duration varchar(80),
  player_visible boolean not null default true
);
```

### 6.5 `clan_suggested_pools`

```sql
create table clan_suggested_pools (
  id uuid primary key,
  clan_preset_id uuid not null references clan_presets(id),
  label varchar(120) not null,
  pool_formula varchar(120) not null,
  usage_notes text,
  player_visible boolean not null default true,
  sort_order integer not null default 0
);
```

### 6.6 `storyteller_clan_guidance`

```sql
create table storyteller_clan_guidance (
  id uuid primary key,
  clan_preset_id uuid not null references clan_presets(id),
  guidance_type varchar(80) not null,
  title varchar(160) not null,
  content text not null,
  trigger_event varchar(80),
  enabled_by_default boolean not null default true,
  sort_order integer not null default 0
);
```

Valores sugeridos para `guidance_type`:

```text
CREATION_TIP
BANE_PRESSURE
COMPULSION_TIP
NPC_HOOK
SOCIAL_CONFLICT
SAFETY_NOTE
SCENE_IDEA
```

### 6.7 `campaign_clan_settings`

Controla habilitacao por campanha.

```sql
create table campaign_clan_settings (
  id uuid primary key,
  campaign_id uuid not null,
  clan_preset_id uuid not null references clan_presets(id),
  enabled boolean not null default true,
  storyteller_guidance_enabled boolean not null default false,
  requires_approval boolean not null default false,
  custom_notes text,
  unique (campaign_id, clan_preset_id)
);
```

### 6.8 `character_clan_state`

Estado do cla na ficha.

```sql
create table character_clan_state (
  id uuid primary key,
  character_id uuid not null,
  clan_preset_id uuid not null references clan_presets(id),
  selected_at timestamp not null default now(),
  selected_by_user_id uuid not null,
  approved_by_user_id uuid,
  status varchar(40) not null default 'ACTIVE',
  bane_configuration jsonb,
  notes text
);
```

Valores de `status`:

```text
ACTIVE
PENDING_APPROVAL
REPLACED
REMOVED
```

### 6.9 `character_compulsion_events`

Historico de surtos da Besta/Compulsoes.

```sql
create table character_compulsion_events (
  id uuid primary key,
  character_id uuid not null,
  clan_compulsion_id uuid references clan_compulsions(id),
  source_roll_id uuid,
  trigger varchar(120) not null,
  started_at timestamp not null default now(),
  ended_at timestamp,
  status varchar(40) not null default 'ACTIVE',
  storyteller_notes text,
  player_notes text
);
```

## 7. Seed Inicial

### 7.1 Clas selecionaveis

| Code | Nome | Tipo | Selecionavel |
| --- | --- | --- | --- |
| `BRUJAH` | Brujah | `CLAN` | Sim |
| `GANGREL` | Gangrel | `CLAN` | Sim |
| `MALKAVIAN` | Malkavian | `CLAN` | Sim |
| `NOSFERATU` | Nosferatu | `CLAN` | Sim |
| `TOREADOR` | Toreador | `CLAN` | Sim |
| `TREMERE` | Tremere | `CLAN` | Sim |
| `VENTRUE` | Ventrue | `CLAN` | Sim |
| `CAITIFF` | Caitiff | `CLANLESS` | Sim |
| `THIN_BLOOD` | Thin-blood | `THIN_BLOOD` | Sim |

### 7.2 Referencias incompletas

Devem existir como `INCOMPLETE_REFERENCE`, desabilitadas por padrao:

- `BANU_HAQIM`;
- `LASOMBRA`;
- `MINISTRY`;
- `RAVNOS`;
- `HECATA`;
- `TZIMISCE`;
- `SALUBRI`.

Essas entradas servem para expansao futura e nao aparecem para jogador sem habilitacao manual do Narrador.

## 8. Regras de Validacao

### 8.1 Validacoes gerais

- `character_id` deve possuir no maximo um `character_clan_state` com status `ACTIVE`.
- Se personagem for `PLAYER_VAMPIRE`, cla e obrigatorio antes de submissao para aprovacao.
- Alterar cla apos ficha aprovada exige permissao do Narrador.
- Cla desabilitado na campanha nao pode ser selecionado.
- Cla `INCOMPLETE_REFERENCE` nao pode ser selecionado por jogador.

### 8.2 Validacoes para cla comum

- Deve ter exatamente 3 disciplinas de cla no preset.
- Jogador deve escolher exatamente 2 disciplinas iniciais.
- Uma disciplina inicial deve receber 2 pontos.
- Outra disciplina inicial deve receber 1 ponto.
- Cada ponto deve ter poder associado quando o modulo de poderes estiver ativo.
- Bane e Compulsao devem ser copiados/relacionados a ficha.

### 8.3 Validacoes para Caitiff

- Nao deve receber disciplinas de cla.
- Deve escolher 3 disciplinas iniciais permitidas.
- Deve aplicar pontos iniciais em 2 disciplinas.
- Deve receber falha `Suspect` 1.
- Deve bloquear compra de Status positivo durante criacao.
- Progressao futura de disciplinas deve usar custo Caitiff.

### 8.4 Validacoes para Thin-blood

- Deve aplicar Blood Potency 0.
- Deve remover Bane e Compulsao de cla tradicional.
- Deve habilitar Thin-Blood Alchemy.
- Deve bloquear pacote comum de disciplinas iniciais.
- Deve habilitar configuracao de meritos/falhas Thin-blood.

### 8.5 Validacoes especificas por cla

| Cla | Validacao especifica |
| --- | --- |
| `MALKAVIAN` | Exigir configuracao da aflicao/categoria afetada pelo Bane. |
| `VENTRUE` | Exigir preferencia alimentar. |
| `NOSFERATU` | Aplicar Repulsive 2 e bloquear Looks positivo. |
| `TREMERE` | Marcar restricao de Blood Bond em Kindred. |
| `GANGREL` | Permitir registro futuro de marcas animais. |

## 9. Servicos de Dominio

### 9.1 `ClanRulesService`

Responsabilidades:

- listar clas disponiveis;
- validar selecao de cla;
- aplicar cla na ficha;
- aplicar disciplinas iniciais;
- aplicar Bane;
- aplicar Compulsao;
- resolver casos Caitiff e Thin-blood.

Metodos sugeridos:

```typescript
listAvailableClans(campaignId, viewerRole)
getClanDetails(clanCode, viewerRole)
selectClan(characterId, clanCode, selectedByUserId)
validateClanSelection(characterId, clanCode)
applyClanDefaults(characterId, clanCode)
```

### 9.2 `ClanCompulsionService`

Responsabilidades:

- acionar compulsao por Bestial Failure;
- registrar inicio e fim;
- retornar efeito mecanico;
- avisar Narrador quando houver dica expandida.

Metodos sugeridos:

```typescript
triggerCompulsion(characterId, trigger, sourceRollId)
resolveCompulsion(eventId, storytellerNotes)
listActiveCompulsions(characterId)
```

### 9.3 `StorytellerClanGuidanceService`

Responsabilidades:

- verificar se componente esta habilitado na campanha;
- retornar dicas expandidas conforme cla e evento;
- filtrar conteudo por permissao.

Metodos sugeridos:

```typescript
getGuidance(campaignId, clanCode, triggerEvent, viewerRole)
isGuidanceEnabled(campaignId, clanCode)
```

## 10. APIs

### 10.1 Consultar clas

```http
GET /api/rules/vtm-v5/clans
```

Query params:

```text
campaignId=<uuid>
includeDisabled=false
includeIncomplete=false
```

Resposta para jogador:

```json
[
  {
    "code": "BRUJAH",
    "name": "Brujah",
    "clanType": "CLAN",
    "summary": "Rebeldes, contestadores, violentos ou idealistas.",
    "disciplines": ["Celerity", "Potence", "Presence"],
    "baneSummary": "Penalidade para resistir a fury frenzy.",
    "compulsionSummary": "Precisa desafiar autoridade, ordem ou expectativa.",
    "suggestedPools": ["Strength + Brawl", "Charisma + Intimidation"]
  }
]
```

### 10.2 Consultar detalhe de cla

```http
GET /api/rules/vtm-v5/clans/{clanCode}
```

Regras:

- jogador recebe apenas conteudo visivel;
- Narrador recebe conteudo completo se autorizado.

### 10.3 Selecionar cla

```http
POST /api/characters/{characterId}/clan
```

Body:

```json
{
  "clanCode": "VENTRUE",
  "baneConfiguration": {
    "feedingPreference": "Pessoas com cargo formal de liderança"
  },
  "initialDisciplines": [
    {"disciplineCode": "Dominate", "dots": 2},
    {"disciplineCode": "Presence", "dots": 1}
  ]
}
```

### 10.4 Acionar compulsao

```http
POST /api/characters/{characterId}/compulsions/trigger
```

Body:

```json
{
  "trigger": "BESTIAL_FAILURE",
  "sourceRollId": "uuid-opcional"
}
```

### 10.5 Dicas do Narrador

```http
GET /api/rules/vtm-v5/clans/{clanCode}/storyteller-guidance
```

Query params:

```text
campaignId=<uuid>
triggerEvent=BESTIAL_FAILURE
```

Resposta deve retornar `403` para jogador.

## 11. Frontend

### 11.1 Tela de criacao de personagem

Adicionar etapa "Cla".

Campos:

- seletor de cla;
- resumo do cla;
- disciplinas de cla;
- Bane;
- Compulsao;
- pools sugeridos;
- campos condicionais de Bane;
- escolha de disciplinas iniciais.

Estados:

- loading de presets;
- cla indisponivel;
- cla exige aprovacao;
- erro de validacao;
- resumo final aplicado.

### 11.2 Ficha do personagem

Exibir:

- cla;
- disciplinas de cla;
- Bane;
- Compulsao;
- pools sugeridos;
- configuracoes especificas, como preferencia alimentar Ventrue.

### 11.3 Painel do Narrador

Exibir componente opcional:

```text
StorytellerClanGuidance
```

Entradas:

- `campaignId`;
- `characterId`;
- `clanCode`;
- `triggerEvent`.

Conteudo:

- dicas de interpretacao;
- formas de pressionar Bane;
- formas de acionar Compulsao;
- ganchos de NPC;
- alertas narrativos.

## 12. Permissoes

| Acao | Jogador | Narrador |
| --- | --- | --- |
| Ver clas habilitados | Sim | Sim |
| Ver clas incompletos | Nao | Sim |
| Selecionar cla em ficha propria draft | Sim | Sim |
| Alterar cla em ficha aprovada | Nao | Sim |
| Ver Bane e Compulsao | Sim | Sim |
| Ver dicas expandidas do Narrador | Nao | Sim |
| Habilitar/desabilitar cla por campanha | Nao | Sim |
| Habilitar `StorytellerClanGuidance` | Nao | Sim |
| Acionar compulsao manualmente | Nao | Sim |

## 13. Eventos de Dominio

### 13.1 `CLAN_SELECTED`

Disparado ao selecionar cla.

Payload:

```json
{
  "characterId": "uuid",
  "clanCode": "BRUJAH",
  "selectedByUserId": "uuid"
}
```

### 13.2 `CLAN_BANE_CONFIGURED`

Disparado ao preencher configuracao exigida.

### 13.3 `CLAN_COMPULSION_TRIGGERED`

Disparado ao ocorrer Bestial Failure ou acionamento manual.

### 13.4 `STORYTELLER_GUIDANCE_VIEWED`

Opcional, para auditoria leve de uso do componente.

## 14. Seeds Minimos

### 14.1 Brujah

```json
{
  "code": "BRUJAH",
  "name": "Brujah",
  "clanType": "CLAN",
  "disciplines": ["Celerity", "Potence", "Presence"],
  "bane": "Subtrai Bane Severity de rolagens para resistir a fury frenzy.",
  "compulsion": "Rebellion",
  "suggestedPools": ["Strength + Brawl", "Charisma + Intimidation", "Manipulation + Persuasion"]
}
```

### 14.2 Ventrue

```json
{
  "code": "VENTRUE",
  "name": "Ventrue",
  "clanType": "CLAN",
  "disciplines": ["Dominate", "Fortitude", "Presence"],
  "bane": "Exige preferencia alimentar especifica.",
  "requiresBaneConfiguration": true,
  "compulsion": "Arrogance",
  "suggestedPools": ["Charisma + Leadership", "Manipulation + Dominate", "Resolve + Awareness"]
}
```

### 14.3 Caitiff

```json
{
  "code": "CAITIFF",
  "name": "Caitiff",
  "clanType": "CLANLESS",
  "disciplines": [],
  "specialRules": ["FREE_DISCIPLINE_SELECTION", "SUSPECT_FLAW", "NO_POSITIVE_STATUS_AT_CREATION"]
}
```

### 14.4 Thin-blood

```json
{
  "code": "THIN_BLOOD",
  "name": "Thin-blood",
  "clanType": "THIN_BLOOD",
  "disciplines": ["Thin-Blood Alchemy"],
  "specialRules": ["BLOOD_POTENCY_ZERO", "NO_CLAN_BANE", "NO_CLAN_COMPULSION"]
}
```

## 15. Criterios de Aceite

- Dado uma campanha com clãs padrao habilitados, quando o jogador abrir criacao de personagem, entao deve ver Brujah, Gangrel, Malkavian, Nosferatu, Toreador, Tremere, Ventrue, Caitiff e Thin-blood.
- Dado que o jogador seleciona Brujah, quando confirmar, entao a ficha deve registrar Celerity, Potence e Presence como disciplinas de cla.
- Dado que o jogador seleciona Ventrue, quando tentar finalizar sem preferencia alimentar, entao o sistema deve bloquear a submissao.
- Dado que o jogador seleciona Nosferatu, entao o sistema deve aplicar Repulsive 2 e bloquear Looks positivo.
- Dado que o jogador seleciona Caitiff, entao o sistema deve aplicar Suspect 1 e impedir Status positivo na criacao.
- Dado que o jogador seleciona Thin-blood, entao o sistema deve aplicar Blood Potency 0 e nao registrar Bane de cla.
- Dado uma Bestial Failure em personagem Toreador, entao o sistema deve sugerir Compulsao `Obsession`.
- Dado usuario com perfil Jogador, quando chamar endpoint de dicas do Narrador, entao deve receber 403.
- Dado Narrador com componente habilitado, quando consultar dicas de Gangrel, entao deve receber orientacoes expandidas.
- Dado cla marcado como `INCOMPLETE_REFERENCE`, entao ele nao deve aparecer para jogador por padrao.

## 16. Roadmap de Implementacao

### Fase 1 - Seeds e consulta

- Criar tabelas de presets.
- Criar seed dos 9 tipos selecionaveis.
- Criar referencias incompletas desabilitadas.
- Implementar `GET /api/rules/vtm-v5/clans`.

### Fase 2 - Selecao na ficha

- Criar `character_clan_state`.
- Implementar `POST /api/characters/{characterId}/clan`.
- Aplicar disciplinas iniciais.
- Aplicar Bane e Compulsao.
- Validar Caitiff, Thin-blood e Ventrue.

### Fase 3 - Interface

- Criar etapa de cla na criacao.
- Exibir resumo mecanico.
- Exibir campos condicionais.
- Exibir pools sugeridos.

### Fase 4 - Componente do Narrador

- Criar `storyteller_clan_guidance`.
- Implementar endpoint exclusivo do Narrador.
- Criar componente visual habilitavel por campanha.

### Fase 5 - Integracao com Modo Sessao

- Acionar Compulsao por Bestial Failure.
- Mostrar dica do Narrador no evento.
- Integrar pools sugeridos a rolagens.

## 17. Testes Automatizados

- Seed cria todos os clãs esperados.
- Clãs incompletos ficam desabilitados.
- Jogador nao recebe dicas do Narrador.
- Narrador recebe dicas quando componente esta habilitado.
- Ventrue exige preferencia alimentar.
- Caitiff bloqueia Status positivo.
- Thin-blood aplica Blood Potency 0.
- Cla comum exige escolha de 2 disciplinas iniciais.
- Cla comum aplica distribuicao 2/1 em disciplinas.
- Compulsao correta e sugerida por cla.

