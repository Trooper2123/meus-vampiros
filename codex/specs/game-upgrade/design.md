# Design: Evolução das Regras de Jogo VtM V5

## Estado atual

- `lib/vtm-v5/dice-provider.ts` encapsula `@dice-roller/rpg-dice-roller` e usa bytes criptográficos do Node.
- `lib/vtm-v5/dice-evaluator.ts` implementa contagem V5, Hunger Dice, críticos, falhas bestiais, Taking Half, vitória automática e disputa básica.
- `lib/character-rolls.ts` autoriza, calcula pool e grava rolagens via comandos de ficha.
- `lib/character-roll-history.ts` guarda histórico, projeções, rerrolagens e adjudicações dentro de `game_state`.
- `lib/chronicle-nights.ts` executa Rouse Checks durante Awake e persiste as noites em PostgreSQL.
- Não há `DiceRollService` comum para validar a saída do provider. Combate, dano transacional e Blood Bond não foram encontrados.
- `lib/db.ts` não declara `dice_rolls`, `conflicts`, `damage_events` ou `xp_ledger`; rolagens estão no agregado JSONB existente.

## Mudança desta fatia

Criar helper de domínio sem estado que gera D10 através de `DiceProvider`, valida quantidade, tamanho e faces, e monta uma pool V5 separada. Usá-lo em rolagens de ficha, rerrolagem e Rouse Checks. Manter o contrato síncrono atual para evitar conversão de todos os callers sem benefício funcional demonstrado.

## Segurança e dados

- Não aceitar valores de dados enviados pelo cliente; somente provider servidor ou provider falso injetado em testes.
- Falha de provider encerra a operação antes de persistir resultado ou cobrar recursos.
- A rota Awake mantém transação, autorização e idempotência atuais.
- Nenhuma migração/reset/seed é necessário para a extração do domínio.

## Validação

- Testar limite, quantidade retornada e valores 1–10.
- Rodar testes puros de geração/avaliação isolados.
- Executar TypeScript e lint dos arquivos alterados.
- Suítes que dependem do provider em memória ficam registradas como bloqueio até adaptação segura à persistência PostgreSQL.
