# Tasks: Evolução das Regras de Jogo VtM V5

## Preparação

- [x] TASK-001 — Instruções locais e documentação Next.js consultadas.
- [x] TASK-002 — Destino informado anteriormente como PostgreSQL isolado; consulta somente leitura já confirmou `postgres`/`postgres`.
- [!] TASK-003 — Reset/schema/seeds bloqueados: apagariam dados e a URL atual usa o banco `postgres`; nenhum reset ou DDL foi executado nesta tarefa.
- [x] TASK-004 — Biblioteca 5.5.0 compatível com Node instalado; provider usa bytes criptográficos do Node e o `random-js` faz amostragem inteira com rejeição.

## Rolagens V5

- [x] TASK-005 — Dependência já instalada e fixada no manifesto.
- [x] TASK-006/007 — `DiceProvider` e provider servidor já existem.
- [x] TASK-008 — Testes usam providers falsos injetados.
- [x] TASK-009 — Testes puros de provider/avaliador aprovados; extração de validação comum nesta alteração.
- [~] TASK-010/015 — Avaliador, Fome, críticos, rerrolagem e Awake existem; validação de integração permanece bloqueada pelos testes legados que pressupõem memória.

## Persistência, integrações e entrega

- [~] TASK-016/020 — APIs e histórico existem, mas ficam embutidos em `game_state`; schema dedicado e validação PostgreSQL de teste pendentes.
- [~] TASK-021/023/027/033 — Ficha, resumo, XP e chamada têm integrações parciais; verificar requisitos restantes após recuperar testes.
- [ ] TASK-024/026 — Combate e Blood Bond não encontrados; detalhes da SPEC base referenciada estão ausentes.
- [ ] TASK-025/028/032/034/035/037/038 — Dano, interface completa, integração, segurança e revisão final pendentes.
- [x] TASK-036 — Changelog desta fatia registrado após validação.

## Execução atual

- [x] **task-009a** — Centralizar geração e validação de dados usada por teste, rerrolagem e Rouse Check.
  - Resultado: `dice-roll-service.ts` valida quantidade, número de faces e comprimento do retorno; rolagem da ficha, rerrolagem e Awake usam o helper comum.
  - Validação: `tests/dice-roll-service.test.ts` 8/8; ESLint nos cinco arquivos alterados aprovado. Testes puros do avaliador/provider 23/23 e 12/12 aprovados.
  - Limite: as suítes de rolagem/API continuam falhando por fixtures antigas de memória e `DATABASE_URL` ausente; `npx tsc --noEmit` também falha por erros preexistentes em testes após a migração PostgreSQL. Nenhuma alteração no banco.
