# Design: Tipos de Predação VtM V5

## 1. Visão geral

A solução adiciona um catálogo tipado de tipos de predação e um motor puro de normalização, projeção por perfil, validação e aplicação idempotente. O servidor expõe contratos distintos para jogador e Mestre. O formulário de personagem consome apenas a projeção pública; o painel da campanha consome a projeção completa após autorização.

```text
Catálogo versionado
       │
       ├── Motor compartilhado ── normalização, validação, aplicação e ledger
       │
       ├── Pacote Jogador ─────── DTO público + seletor + resumo da ficha
       │
       └── Pacote Mestre ──────── DTO completo + configuração + override
```

## 2. Estado atual

- `app/characters/character-form-client.tsx` usa `predador` como campo textual.
- `lib/vtm-v5/normalize.ts` normaliza o valor para uma string simples.
- `lib/vtm-v5/validation.ts` contém apenas as restrições de Bagger e Farmer.
- `lib/vtm-v5/presets.ts` ainda não representa os 28 tipos da referência.
- O ledger de fichas já registra ajustes iniciais, validações e transições.
- A autorização de campanha já distingue dono da ficha e Mestre.

## 3. Arquitetura proposta

### 3.1 Núcleo compartilhado

| Componente/arquivo | Responsabilidade | Entradas e saídas |
|---|---|---|
| `lib/vtm-v5/predator-types/catalog.ts` | Catálogo imutável dos 28 tipos | `PredatorTypeDefinition[]` |
| `lib/vtm-v5/predator-types/types.ts` | Contratos, códigos, fontes e projeções | tipos compartilhados |
| `lib/vtm-v5/predator-types/normalize.ts` | Compatibilidade de nomes legados | texto legado → código ou `null` |
| `lib/vtm-v5/predator-types/validation.ts` | Restrições e pendências estruturadas | ficha + definição + campanha → relatório |
| `lib/vtm-v5/predator-types/apply.ts` | Aplicação idempotente das escolhas | seleção confirmada → patch + eventos |
| `lib/vtm-v5/predator-types/projections.ts` | Remove dados exclusivos por perfil | definição → DTO jogador/Mestre |

### 3.2 Pacote de visão do jogador

| Componente/arquivo | Responsabilidade | Entradas e saídas |
|---|---|---|
| `GET /api/predator-types` | Listar opções públicas habilitadas | campanha/ficha → `PlayerPredatorTypeDto[]` |
| `POST /api/characters/[id]/predator-type` | Validar e confirmar seleção própria | código + escolhas → ficha/relatório |
| `components/predator-types/player-predator-selector.tsx` | Busca, comparação e seleção acessível | catálogo público + estado da ficha |
| `components/predator-types/player-predator-summary.tsx` | Exibir nome, rolagem e efeitos públicos | seleção aplicada |

O DTO do jogador contém somente:

```ts
type PlayerPredatorTypeDto = {
  code: PredatorTypeCode
  name: string
  summary: string
  feedingStyle: string
  predatorRoll: string
  source: PredatorTypeSource
  specialtyOptions: string[]
  disciplineOptions: string[]
  publicWarnings: ValidationIssue[]
  selectable: boolean
}
```

### 3.3 Pacote de visão do Mestre

| Componente/arquivo | Responsabilidade | Entradas e saídas |
|---|---|---|
| `GET /api/campaigns/[id]/predator-types` | Catálogo completo e configuração | campanha → `MasterPredatorTypeDto[]` |
| `PATCH /api/campaigns/[id]/predator-types/settings` | Habilitar fontes/tipos | configuração validada |
| `POST /api/characters/[id]/predator-type/override` | Criar ou revogar override | regra + justificativa → evento/relatório |
| `components/predator-types/master-catalog.tsx` | Filtros e detalhes completos | catálogo do Mestre |
| `components/predator-types/master-settings.tsx` | Configuração por fonte/tipo | configuração da campanha |
| `components/predator-types/master-review-panel.tsx` | Riscos, pendências e overrides | ficha + relatório completo |

O DTO do Mestre estende a projeção pública com `commonRisks`, `bonusOptions`, `flawsOrCosts`, `validationNotes`, `relationshipRequirements`, estado de habilitação e compatibilidade com a ficha.

### 3.4 Fluxo de dados

#### Jogador

1. O formulário solicita tipos habilitados informando campanha e ficha.
2. O servidor autentica, confirma propriedade e carrega configuração da campanha.
3. O catálogo é filtrado e projetado para o DTO público.
4. O jogador seleciona opções mecânicas e envia a confirmação.
5. O servidor revalida, aplica patch idempotente, persiste seleção e gera ledger.
6. A interface apresenta relatório público e resumo da rolagem.

#### Mestre

1. O painel confirma que o usuário é Mestre da campanha.
2. O servidor retorna catálogo completo, configuração e compatibilidade por ficha.
3. Mudanças de configuração são persistidas e auditadas.
4. Overrides exigem justificativa e produzem nova validação e ledger.

## 4. Modelo de dados e migração

### 4.1 Catálogo

O catálogo fica em código versionado. Cada definição segue:

```ts
type PredatorTypeDefinition = {
  code: PredatorTypeCode
  name: string
  source: 'COREBOOK' | 'PLAYERS_GUIDE'
  optional: boolean
  enabledByDefault: boolean
  summary: string
  feedingStyle: string
  predatorRoll: string
  specialtyOptions: string[]
  disciplineOptions: string[]
  bonusOptions: MechanicalOption[]
  flawsOrCosts: MechanicalOption[]
  commonRisks: string[]
  validationNotes: string
  relationshipRequirements: RelationshipRequirement[]
}
```

### 4.2 Configuração de campanha

Tabela `campaign_predator_type_settings`:

- `campaign_id UUID PRIMARY KEY REFERENCES campaigns(id) ON DELETE CASCADE`.
- `enabled_sources JSONB NOT NULL DEFAULT '["COREBOOK"]'`.
- `enabled_codes JSONB` para exceções explícitas.
- `disabled_codes JSONB NOT NULL DEFAULT '[]'`.
- `updated_by_user_id TEXT NOT NULL`.
- `created_at` e `updated_at TIMESTAMPTZ`.

### 4.3 Seleção e override

Os detalhes continuam no JSON da ficha para compatibilidade:

```json
{
  "predatorTypeCode": "SIREN",
  "predatorTypeSelection": {
    "specialty": "Persuasion (Seduction)",
    "discipline": "Presence",
    "optionCodes": ["LOOKS_BEAUTIFUL", "ENEMY_REJECTED_LOVER"],
    "appliedVersion": 1
  },
  "predatorTypeOverrides": []
}
```

O campo legado `predador` permanece legível durante a migração. Ao salvar, o sistema grava código e nome canônico. Eventos detalhados são armazenados em `character_ledger_events`.

### 4.4 Migração e rollback

- Backfill resolve nomes legados por tabela de aliases; valores desconhecidos permanecem intactos e geram aviso.
- Migração é idempotente e não remove `predador`.
- Rollback desabilita novas rotas e componentes sem apagar escolhas ou eventos.

## 5. Contratos de API

### `GET /api/predator-types?campaignId=<uuid>&characterId=<uuid>`

- Autenticação: obrigatória.
- Autorização: dono da ficha ou participante autorizado da campanha.
- Saída: `{ predatorTypes: PlayerPredatorTypeDto[], selectedCode, validation }`.
- Segurança: nunca serializa riscos, custos completos ou notas do Mestre.
- Erros: `400`, `401`, `403`, `404`, `500`.

### `POST /api/characters/[id]/predator-type`

- Autenticação: obrigatória.
- Autorização: dono da ficha em `DRAFT`; Mestre pode agir via override separado.
- Entrada: `{ code, specialty, discipline, optionCodes }` com limites e enums.
- Saída: `{ selection, publicReport, derived }`.
- Erros: `400`, `401`, `403`, `404`, `409`, `422`, `500`.

### `GET /api/campaigns/[id]/predator-types`

- Autenticação: obrigatória.
- Autorização: somente Mestre da campanha.
- Saída: catálogo completo, configuração e contadores de uso/incompatibilidade.

### `PATCH /api/campaigns/[id]/predator-types/settings`

- Autenticação: obrigatória.
- Autorização: somente Mestre da campanha.
- Entrada: fontes e códigos conhecidos; payload limitado.
- Saída: configuração persistida e quantidade de fichas sinalizadas.

### `POST /api/characters/[id]/predator-type/override`

- Autenticação: obrigatória.
- Autorização: somente Mestre da campanha da ficha.
- Entrada: `{ ruleCode, action: "CREATE" | "REVOKE", justification }`.
- Saída: override, relatório completo e evento de ledger.

## 6. Interface e acessibilidade

### Pacote Jogador

- Seletor com busca textual, filtro por fonte e cards comparáveis.
- Card exibe nome, resumo, estilo, rolagem e selo de fonte.
- Detalhe usa disclosure acessível para especialidades e disciplinas.
- Restrição bloqueante usa `role="alert"`; avisos usam `role="status"`.
- Confirmação informa quais campos serão alterados antes de aplicar.
- Resumo persistente aparece na ficha e na página de resumo.

### Pacote Mestre

- Catálogo em lista/tabela responsiva com filtros por fonte, risco, disciplina e estado.
- Painel de detalhes separa “Visível ao jogador”, “Ajustes mecânicos” e “Notas do Mestre”.
- Configurações deixam explícito que Players Guide é opcional.
- Override exige textarea com label, confirmação e foco no resultado.
- Nenhum estado depende somente de cor; ícones decorativos usam `aria-hidden`.

Ambos os pacotes seguem `UI-GUIDE.md`, usam tokens de `globals.css`, textos em português do Brasil e funcionam em 390 px, 768 px e 1280 px.

## 7. Segurança

| Ação | Jogador dono | Mestre da campanha | Outro usuário |
|---|---:|---:|---:|
| Ver catálogo público habilitado | Sim | Sim | Não |
| Ver detalhes mecânicos completos | Não | Sim | Não |
| Selecionar em ficha `DRAFT` própria | Sim | Não, salvo fluxo administrativo | Não |
| Configurar fontes da campanha | Não | Sim | Não |
| Criar/revogar override | Não | Sim | Não |

- Projeção segura ocorre no servidor, não por ocultação no React.
- Códigos, fontes, escolhas e justificativas são validados por allowlist.
- Justificativas possuem limite de tamanho e são tratadas como texto.
- Queries são parametrizadas e alterações críticas são auditadas.
- Respostas do jogador não incluem `commonRisks`, custos ocultos ou `validationNotes`.

## 8. Estratégia de testes

- Unitários: catálogo único, aliases, projeções sem vazamento, Bagger/Ventrue, Farmer/Ventrue/BP 3+, thin-blood, aplicação idempotente e pendências.
- Integração jogador: `401`, `403`, catálogo filtrado, confirmação válida, escolha incompleta e ficha fora de `DRAFT`.
- Integração Mestre: configuração de fontes, detalhes completos, override/revogação e ledger.
- Contrato: snapshot explícito das chaves permitidas no DTO do jogador.
- UI: teclado, foco, labels, alerts, estados vazios, 390/768/1280 px e conteúdo público/privado.
- Validação final: `npm test`, `npx tsc --noEmit`, `npm run lint`, `npm run build`.

## 9. Riscos e mitigação

| Risco | Impacto | Mitigação |
|---|---|---|
| Vazamento de notas do Mestre | Alto | DTO e projeção separados no servidor com teste de contrato |
| Aplicação duplicada de bônus/custos | Alto | `appliedVersion`, operações idempotentes e ledger |
| Catálogo divergente dos livros | Médio | referência versionada, códigos estáveis e testes de completude |
| Ficha legada com nome desconhecido | Médio | aliases, aviso não bloqueante e revisão manual |
| Desabilitar fonte com escolhas existentes | Médio | preservar seleção e sinalizar incompatibilidade |
| Formulário excessivamente denso | Médio | cards progressivos, comparação e detalhes recolhíveis |

## 10. Decisões e desvios

- Catálogo mecânico será versionado em código; o banco guarda somente configuração, seleção e auditoria.
- Os pacotes compartilham motor e catálogo, mas nunca o mesmo DTO de resposta.
- Tipos expandidos serão entregues atrás de configuração da campanha.
- Customização de tipos e mapa de relacionamento completo ficam para specs futuras.

## Pontuação definida pelo jogador

Reutilizar choiceGroups/optionCodes, com modo PLAYER_DEFINED e totalDots como limite superior; validar escolha única, inteiro positivo até 5 e opção conhecida em resolvePredatorChoices. O pipeline existente de efeitos registra o defeito escolhido e suas origens; não alterar API, schema, XP, permissões ou executar escrita/seed/reset no PostgreSQL. Testes puros de validação/efeitos e teste de UI.
