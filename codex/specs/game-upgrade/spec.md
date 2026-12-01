
# SPEC — Evolução das Regras de Jogo VtM V5

**Projeto:** Meus Vampiros  
**Versão:** 2.0 — Integração com `@dice-roller/rpg-dice-roller`  
**Status:** Em implementação parcial; base de rolagens existente, persistência de teste e combate ainda pendentes
**SPEC base:** `spec-evolucao-regras-jogo-vtm-v5.md`  
**Dependência:** `spec-regras-criacao-fichas-vtm-v5.md`

## 1. Objetivo

Evoluir o sistema de gerenciamento de personagens de Vampiro: A Máscara V5 para oferecer rolagens automatizadas, conflitos, combate, progressão e efeitos de jogo.

A implementação utilizará a biblioteca `@dice-roller/rpg-dice-roller` para simplificar a geração de dados, preservando um motor de regras próprio para interpretação das mecânicas V5.

### 1.1 Escopo preservado

- Montagem de pools de dados.
- Dados normais e Hunger Dice.
- Sucessos, falhas, críticos, Messy Critical e Bestial Failure.
- Reroll utilizando Força de Vontade.
- Rouse Check.
- Testes simples, resistidos e prolongados.
- Combate físico e social.
- Dano superficial e agravado.
- Impairment, cura e recuperação.
- Progressão por XP.
- Blood Bond, incluindo preparação para automações temporais futuras.
- Auditoria e permissões específicas do Narrador.

### 1.2 Alteração arquitetural

A geração aleatória dos dados será delegada a um adaptador da biblioteca.

As regras específicas de V5 continuarão implementadas no domínio da aplicação.

A biblioteca não poderá:

- Alterar diretamente fichas.
- Aplicar dano ou recuperar recursos.
- Determinar permissões.
- Decidir consequências narrativas.
- Persistir resultados diretamente.
- Substituir as regras de críticos, Fome ou Força de Vontade.

## 2. Requisitos funcionais

### RF-001 — Motor único de rolagens

Implementar `DiceRollService` como ponto de entrada para rolagens realizadas por fichas, disciplinas, predação, combate, Blood Bond e testes personalizados.

O serviço deve receber:

- Identificador do personagem.
- Tipo de rolagem.
- Atributos e habilidades envolvidos.
- Modificadores aplicáveis.
- Dificuldade, quando houver.
- Quantidade de dados de Fome.
- Identificador da sessão, quando aplicável.
- Visibilidade do resultado.

O backend deve consultar os valores autorizados da ficha e não confiar em atributos ou modificadores enviados diretamente pelo cliente.

### RF-002 — Biblioteca de geração de dados

Utilizar `@dice-roller/rpg-dice-roller` por meio de `DiceProvider`.

Interface proposta:

```ts
interface DiceProvider {
  rollD10(count: number): Promise<number[]>;
}
```

Implementação inicial:

```ts
import { DiceRoll } from "@dice-roller/rpg-dice-roller";

class RpgDiceRollerProvider implements DiceProvider {
  async rollD10(count: number): Promise<number[]> {
    if (!Number.isInteger(count) || count < 0 || count > 100) {
      throw new Error("Invalid dice pool");
    }

    return Array.from(
      { length: count },
      () => new DiceRoll("1d10").total
    );
  }
}
```

O exemplo representa a integração proposta e deverá ser validado contra a versão efetivamente instalada da biblioteca.

**Requisito de segurança:** antes de aprovar o provider para produção, verificar o mecanismo de geração aleatória usado pela versão instalada. Caso não atenda ao requisito de imprevisibilidade definido pelo projeto, utilizar geração criptograficamente segura no servidor, preservando o mesmo contrato.

A biblioteca deve ficar isolada para permitir sua substituição.

### RF-003 — Separação de dados normais e dados de Fome

O serviço deverá:

1. Calcular o pool final.
2. Identificar a Fome atual.
3. Limitar Hunger Dice ao tamanho do pool.
4. Gerar os dados normais.
5. Gerar os Hunger Dice separadamente.
6. Preservar os resultados individuais.
7. Encaminhar ambos ao interpretador V5.

```ts
interface DicePoolResult {
  regularDice: number[];
  hungerDice: number[];
}
```

A interface não deverá tratar os dois tipos de dados como intercambiáveis.

### RF-004 — Interpretação V5

Criar `V5RollEvaluator`, responsável por:

- Contar sucessos.
- Identificar pares de resultados 10.
- Aplicar sucessos adicionais dos críticos.
- Comparar sucessos à dificuldade.
- Classificar falha ou sucesso.
- Identificar Messy Critical quando aplicável.
- Identificar Bestial Failure quando aplicável.

A avaliação deverá seguir a precedência correta das regras V5.

```ts
type RollOutcome =
  | "FAILURE"
  | "SUCCESS"
  | "CRITICAL_SUCCESS"
  | "MESSY_CRITICAL"
  | "BESTIAL_FAILURE";
```

Critérios mecânicos principais:

- Resultados 6–10 contam como sucessos nos testes padrão V5.
- Cada par de resultados 10 acrescenta dois sucessos além dos sucessos individuais já contados.
- Um crítico com participação de dado de Fome mostrando 10 pode ser Messy Critical.
- Uma falha com dado de Fome mostrando 1 pode produzir Bestial Failure.
- Uma falha comum não deve ser transformada em Bestial Failure sem a condição correspondente.

Os casos especiais deverão ter testes próprios.

### RF-005 — Reroll de Força de Vontade

Permitir reroll conforme as restrições V5.

Requisitos:

- Somente dados elegíveis poderão ser rerrolados.
- Dados de Fome não poderão ser selecionados para esse reroll.
- O sistema deve validar disponibilidade de Força de Vontade.
- O custo deverá ser aplicado apenas após confirmação válida.
- Resultados originais e novos resultados deverão ser preservados.
- A operação deverá ser idempotente.

O backend deverá impedir repetição indevida de uma mesma solicitação.

### RF-006 — Rouse Check

Implementar rolagem específica para Rouse Check.

Requisitos:

- Utilizar a mecânica própria de um D10.
- Aplicar o efeito sobre a Fome conforme as regras.
- Validar limites e condições especiais.
- Registrar motivo e resultado.
- Integrar com disciplinas e ações que exigem Rouse Check.

### RF-007 — Rolagens resistidas e prolongadas

Permitir:

- Rolagem contra dificuldade fixa.
- Rolagem contra outro personagem.
- Testes prolongados com acompanhamento de progresso.
- Resolução de empates conforme o contexto mecânico.
- Modificadores aprovados pelo Narrador.

Cada participante deverá possuir um resultado auditável.

### RF-008 — Resumo da rolagem

Antes de confirmar uma rolagem, apresentar:

- Atributo e habilidade.
- Pool base.
- Modificadores aplicados.
- Quantidade de dados normais.
- Quantidade de Hunger Dice.
- Dificuldade, quando conhecida e visível.
- Custos mecânicos conhecidos.

Depois da rolagem, apresentar os dados e a classificação do resultado.

**Informações exclusivas do Narrador:** dificuldades ocultas, riscos narrativos, modificadores secretos e consequências ainda não reveladas.

O backend deverá produzir respostas distintas para jogador e Narrador. Ocultar elementos apenas na interface não é suficiente.

## 3. Arquitetura técnica

### 3.1 Componentes

**DiceRollService**

Orquestra o processo, valida acesso, consulta ficha, aplica modificadores e registra eventos.

**DicePoolBuilder**

Calcula o pool a partir de atributos, habilidades, disciplinas e efeitos.

**DiceProvider**

Abstrai a biblioteca externa e gera os D10.

**V5RollEvaluator**

Interpreta resultados e classifica sucessos, críticos e falhas.

**RollPersistenceService**

Persiste entradas, resultados individuais, eventos, modificadores e histórico.

**RollVisibilityService**

Produz projeções autorizadas para jogador e Narrador.

**CombatService**

Utiliza o motor de rolagem para resolver conflitos, dano e consequências mecânicas.

### 3.2 Fluxo de execução

1. Cliente solicita uma rolagem.
2. Backend autentica o usuário.
3. Backend valida autorização sobre personagem e sessão.
4. `DicePoolBuilder` calcula o pool.
5. `DiceProvider` gera os resultados.
6. `V5RollEvaluator` interpreta os dados.
7. Serviço de domínio aplica efeitos autorizados.
8. Persistência registra a operação.
9. A API retorna uma projeção conforme a visibilidade.

### 3.3 Estrutura sugerida

```text
src/
  domain/
    dice/
      DiceProvider.ts
      DicePoolBuilder.ts
      V5RollEvaluator.ts
      DiceRollService.ts
  infrastructure/
    dice/
      RpgDiceRollerProvider.ts
  application/
    dice/
      ExecuteDiceRoll.ts
      ExecuteWillpowerReroll.ts
  repositories/
    DiceRollRepository.ts
  tests/
    dice/
```

Adaptar a estrutura às convenções existentes do repositório.

## 4. Persistência

Preservar as entidades da SPEC original:

- `dice_rolls`
- `dice_roll_results`
- `roll_modifiers`
- `game_sessions`
- `scenes`
- `conflicts`
- `conflict_participants`
- `conflict_turns`
- `conflict_actions`
- `damage_events`

### 4.1 Metadados adicionais recomendados

Adicionar ao resultado da rolagem:

```text
dice_provider
dice_provider_version
ruleset_version
roll_request_id
regular_results
hunger_results
successes
margin
outcome
created_at
```

O sistema deve preservar os resultados individuais para permitir reavaliar a interpretação mecânica posteriormente.

Não prometer reprodução da mesma sequência aleatória sem registrar e controlar explicitamente o estado do gerador. O histórico de dados registrados será a fonte de auditoria.

### 4.2 Personagens independentes de campanhas

Respeitar DEC-001.

- Personagens podem existir sem campanha.
- Rolagens avulsas de personagens independentes devem ser permitidas quando autorizadas.
- `campaign_id` poderá ser nulo nos registros aplicáveis.
- Rolagens associadas a uma sessão deverão respeitar a campanha dessa sessão.
- Não permitir vincular resultados a campanhas ou personagens de outros usuários sem autorização.

## 5. Combate e conflitos

Preservar as regras da SPEC original para:

- Combate físico.
- Combate social.
- Conflitos resistidos.
- Dano superficial.
- Dano agravado.
- Impairment.
- Cura e recuperação.
- Modificadores de armas e cobertura.

### RF-009 — Integração do combate com a biblioteca

O combate não deverá gerar dados diretamente.

Todas as rolagens deverão passar por `DiceRollService`, garantindo comportamento uniforme e histórico auditável.

### RF-010 — Aplicação de dano

O serviço de combate deverá utilizar a margem, modificadores e regras de dano da SPEC original.

O resultado do dado não deverá modificar automaticamente a Vitalidade ou Força de Vontade sem passar pelo serviço responsável pela aplicação de dano.

Eventos de dano deverão registrar origem, valor bruto, valor aplicado e tipo.

## 6. Progressão após criação

Preservar o módulo de progressão da SPEC original.

### RF-011 — Ledger de XP

Utilizar `xp_ledger` para registrar:

- Concessão.
- Gasto.
- Reembolso.
- Ajuste autorizado.

### RF-012 — Compra de características

Preservar os custos e restrições definidos na seção 8 da SPEC original.

| Característica | Custo |
|---|---|
| Atributo | Novo nível × 5 |
| Habilidade | Novo nível × 3 |
| Especialidade | 3 |
| Disciplina de clã | Novo nível × 5 |
| Disciplina fora de clã | Novo nível × 7 |
| Disciplina Caitiff | Novo nível × 6 |
| Ritual de Blood Sorcery | Nível × 3 |
| Fórmula Thin-Blood | Nível × 3 |
| Vantagem | 3 por ponto |
| Blood Potency | Novo nível × 10 |

Aplicar validações de pré-requisitos, saldo e aprovação.

O módulo de XP não dependerá diretamente da biblioteca de dados.

## 7. Blood Bond

Preservar o domínio e os requisitos da SPEC original.

### RF-013 — Resistência e eventos

As rolagens de resistência relacionadas ao Blood Bond deverão utilizar `DiceRollService`.

A implementação inicial deverá registrar os eventos e manter o domínio preparado para automações temporais posteriores.

O processamento de tempo de jogo deverá ser independente da geração de dados.

## 8. Segurança

### SEC-001 — Autoridade do servidor

Toda rolagem com consequência mecânica deverá ser executada e validada no servidor.

O cliente não poderá definir:

- Resultado dos dados.
- Quantidade de sucessos.
- Resultado crítico.
- Fome efetiva.
- Modificadores secretos.
- Resultado final de combate.

### SEC-002 — Autorização

Validar acesso a personagens, campanhas, sessões e resultados.

Prevenir IDOR/BOLA e vazamento de dados exclusivos do Narrador.

### SEC-003 — Integridade

- Validar limites dos pools.
- Validar dificuldade e modificadores.
- Evitar execução duplicada.
- Proteger transações de gasto de recursos.
- Garantir consistência entre resultado e efeitos aplicados.

### SEC-004 — Dependências

Antes de instalar a biblioteca:

- Verificar versão e manutenção.
- Verificar licença.
- Auditar dependências.
- Validar compatibilidade com Node.js e Next.js utilizados.
- Verificar o mecanismo de aleatoriedade.
- Fixar a versão resolvida no lockfile.
- Executar testes de integração.

## 9. Testes obrigatórios

### 9.1 Testes unitários

Testar:

- Geração de D10 no intervalo 1–10.
- Pool vazio e limites.
- Separação de Hunger Dice.
- Contagem de sucessos.
- Críticos comuns.
- Messy Critical.
- Bestial Failure.
- Reroll de Willpower.
- Rouse Check.
- Dificuldade e margem.

Utilizar `FakeDiceProvider` com resultados predeterminados para garantir testes reproduzíveis.

### 9.2 Testes de integração

- Biblioteca real integrada ao adaptador.
- Persistência dos dados individuais.
- Execução de rolagens em combate.
- Aplicação transacional de dano.
- Gasto de Força de Vontade.
- Recuperação e auditoria.
- Separação de visibilidade.

### 9.3 Testes de segurança

- Jogador tentando rolar por personagem não autorizado.
- Manipulação de pool pelo cliente.
- Alteração de resultado enviado.
- Acesso a resultados privados do Narrador.
- Repetição da mesma solicitação.
- Requisições concorrentes de gasto de recursos.

## 10. Plano de implementação

### Fase 0 — Preparação

- [ ] TASK-001 — Consultar as instruções do repositório e documentação Next.js instalada.
- [ ] TASK-002 — Validar que o banco conectado é exclusivamente descartável de desenvolvimento/teste.
- [ ] TASK-003 — Reinicializar o banco autorizado, aplicar schema/seeds e verificar integridade.
- [ ] TASK-004 — Verificar compatibilidade e segurança de `@dice-roller/rpg-dice-roller`.

### Fase 1 — Infraestrutura de dados

- [ ] TASK-005 — Instalar a biblioteca e fixar a versão.
- [ ] TASK-006 — Criar `DiceProvider`.
- [ ] TASK-007 — Criar `RpgDiceRollerProvider`.
- [ ] TASK-008 — Criar `FakeDiceProvider` para testes.
- [ ] TASK-009 — Validar geração aleatória e limites.

### Fase 2 — Regras V5

- [ ] TASK-010 — Implementar `DicePoolBuilder`.
- [ ] TASK-011 — Implementar `V5RollEvaluator`.
- [ ] TASK-012 — Implementar Hunger Dice.
- [ ] TASK-013 — Implementar críticos e falhas bestiais.
- [ ] TASK-014 — Implementar reroll de Willpower.
- [ ] TASK-015 — Implementar Rouse Check.

### Fase 3 — Persistência e APIs

- [ ] TASK-016 — Implementar persistência de rolagens.
- [ ] TASK-017 — Criar endpoints autenticados.
- [ ] TASK-018 — Implementar idempotência.
- [ ] TASK-019 — Implementar visibilidade por papel.
- [ ] TASK-020 — Implementar histórico e auditoria.

### Fase 4 — Integrações de jogo

- [ ] TASK-021 — Integrar rolagens à ficha.
- [ ] TASK-022 — Integrar tipos de predação.
- [ ] TASK-023 — Integrar disciplinas.
- [ ] TASK-024 — Integrar combate físico e social.
- [ ] TASK-025 — Integrar dano e recuperação.
- [ ] TASK-026 — Integrar testes de Blood Bond.
- [ ] TASK-027 — Preservar e validar progressão por XP.

### Fase 5 — Interface

- [ ] TASK-028 — Criar resumo pré-rolagem.
- [ ] TASK-029 — Exibir dados normais e dados de Fome de forma distinta.
- [ ] TASK-030 — Exibir sucessos, críticos e falhas.
- [ ] TASK-031 — Implementar reroll visual de Willpower.
- [ ] TASK-032 — Implementar visão exclusiva do Narrador.
- [ ] TASK-033 — Integrar rolagens ao futuro Modo Sessão.

### Fase 6 — Qualidade e entrega

- [ ] TASK-034 — Executar testes unitários e de integração.
- [ ] TASK-035 — Executar validação de segurança.
- [ ] TASK-036 — Atualizar `CHANGELOG.md` com horário BRT e alterações reais.
- [ ] TASK-037 — Executar revisão pré-commit, incluindo comparação entre changelog e diff.
- [ ] TASK-038 — Validar critérios de aceite e concluir a SPEC.

Cada task deverá seguir o fluxo `pending → in_progress → completed`, sendo concluída somente após sua validação.

## 11. Critérios de aceite

A SPEC será considerada concluída quando:

1. Todas as rolagens utilizarem o serviço central.
2. A biblioteca estiver encapsulada em um adaptador.
3. Dados normais e Hunger Dice forem preservados separadamente.
4. O sistema identificar corretamente sucessos, críticos, Messy Critical e Bestial Failure.
5. O reroll de Willpower respeitar suas restrições.
6. Rouse Checks alterarem Fome conforme as regras.
7. Rolagens resistidas e de combate produzirem resultados auditáveis.
8. Dano e recuperação preservarem consistência.
9. Progressão por XP continuar funcional.
10. Blood Bond utilizar o motor central quando exigir rolagens.
11. Resultados privados não forem expostos a usuários sem autorização.
12. Testes de segurança e integração forem aprovados.
13. A biblioteca puder ser substituída sem alterar as regras V5.

## 12. Decisão arquitetural

**DEC-005 — Utilização de biblioteca externa para geração de dados**

**Decisão:** adotar `@dice-roller/rpg-dice-roller` como biblioteca candidata para geração de D10, encapsulada em `DiceProvider`, condicionada à validação de compatibilidade e segurança.

**Justificativa:** reduzir implementação de infraestrutura genérica, facilitar testes e preservar independência das regras específicas de Vampiro V5.

**Restrições:** a biblioteca não será responsável pela interpretação final das regras, autorização, persistência ou aplicação de efeitos.

**Resultado esperado:** um motor de rolagens centralizado, testável, auditável e reutilizável por todos os módulos do Meus Vampiros.
