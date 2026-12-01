# SPEC-CHAR-008 — Dossiê Unificado e Rolagens V5

Versão 1.0 — 2026-10-31
Projeto: Meus Vampiros
Status: Proposta de implementação

## Objetivo
Evoluir a página de personagem para um dossiê responsivo reutilizado por personagens jogadores, NPCs vampiros, NPCs humanos e carniçais. Integrar rolagens V5 aos atributos, habilidades, disciplinas, combate e Modo Sessão existente, sem duplicar motores nem alterar indevidamente permissões.

## Stack e premissas
Next.js App Router, React 19, TypeScript, Tailwind CSS v4, Drizzle ORM, PostgreSQL (Neon em produção), Auth0. O projeto está em testes: migrations destrutivas e reseed são aceitáveis em ambientes de teste, nunca automaticamente em produção. Preservar rotas e serviços existentes quando possível; conferir estrutura real do repositório antes de alterar arquivos.

## Layout
- Cabeçalho: retrato, nome, conceito, tipo, clã, seita, geração, campanha, status e ações permitidas.
- Resumo de recursos: Vitalidade, Força de Vontade, Fome (vampiros), Humanidade e Potência de Sangue quando aplicável; estados atual/máximo e dano.
- Menu lateral desktop, menu recolhível tablet, abas/drawer mobile.
- Seções: Visão geral, Perfil, História, Atributos, Habilidades, Disciplinas, Vantagens e Defeitos, Relações, Organizações, Inventário, Propriedades, Evolução, Rolagens, Combate, Notas e área exclusiva do Narrador.
- Edição inline por seção com autorização server-side, feedback, validação e rollback em falha; manter editor completo /characters/[id]/edit.
- Acessibilidade: navegação por teclado, foco visível, aria-labels, contraste adequado, reduced motion.

## Domínio
`CharacterKind = PLAYER_VAMPIRE | NPC_VAMPIRE | NPC_HUMAN | GHOUL`.
`SheetMode = FULL | SIMPLIFIED` independente de tipo.
NPCs simplificados podem ter pools predefinidos por ação; testes devem indicar origem do pool. NPCs completos usam atributos e habilidades.
Carniçais devem ser vinculados a personagem vampiro existente por FK (regnant_character_id); não possuem Fome ou Potência de Sangue como vampiros. Características sobrenaturais dependem de regras aplicáveis e catálogo.
Relações: SIRE, CHILDE, REGNANT, GHOUL, ALLY, ENEMY, TOUCHSTONE, CONTACT, MENTOR, CUSTOM; origem/destino, descrição, visibilidade, status. Não criar relações inversas sem regra explícita.

## Rolagens V5 — núcleo
- Dados d10; sucessos em 6–10; cada 10 conta um sucesso, e cada par de 10 na mesma rolagem concede mais dois sucessos (total 4 por par), incluindo pares mistos de dados normais e Fome.
- Dados de Fome substituem dados normais até min(Fome, tamanho da parada); não são adicionados à parada. Fome aplicável apenas a vampiros.
- Crítico bagunçado: rolagem bem-sucedida com crítico e ao menos um 10 em dado de Fome participante do crítico; sinalizar decisão/efeito narrativo ao narrador, sem inventar consequência automática.
- Falha bestial: teste falho com pelo menos um 1 em dado de Fome; sinalizar consequências narrativas sob controle do narrador.
- Sucesso vs dificuldade; margem = sucessos - dificuldade; dificuldade 0 e testes sem dificuldade devem ter tratamento explícito.
- Rerrolagem por Força de Vontade: até três dados normais elegíveis, nunca dados de Fome, respeitando custo, estado do personagem e regras aplicáveis; manter trilha de dados originais e rerrolados.
- Rouse Check: um d10, sucesso em 6+, falha aumenta Fome em 1 até limite; ao atingir Fome 5, aplicar tratamento específico conforme regra e contexto, não incremento acima do limite.
- Testes resistidos, disputas e combate: separar cálculo de pool, rolagem, comparação e aplicação de consequências; testes de combate devem seguir as regras específicas, não apenas `sucessos >= dificuldade`.
- Dados de NPCs humanos e carniçais são normais por padrão; poderes especiais podem definir regras próprias.
- Modificadores: especializações, equipamentos, poderes, ferimentos, penalidades e ajustes explícitos; registrar cada fonte e sua aplicação.
- Segredos: rolagens PUBLIC, PARTICIPANTS ou STORYTELLER_ONLY; backend filtra tanto evento em tempo real quanto histórico.
- Rolagem não deve alterar recursos automaticamente, exceto comandos explícitos autorizados com transação/idempotência.

## UX de rolagem
- Botão de dados ao lado de Atributos, Habilidades, Disciplinas, armas e ações.
- Abrir painel pré-preenchido com fórmula, pool, dados de Fome, dificuldade, modificadores, visibilidade e prévia dos efeitos.
- Permitir rolagem livre, rolagem com pool de NPC simplificado e rolagem resistida vinculada a outra rolagem.
- Resultado: faces individuais com distinção acessível entre normais e Fome; sucessos, margem, crítico, crítico bagunçado, falha bestial, fontes e ID de auditoria.
- Enviar resultado ao Modo Sessão existente; narrador pode rolar NPC sem sair da chamada.

## Segurança e autorização
- Autorização em cada leitura, edição, rolagem, rerrolagem, acesso a notas e assinatura de eventos.
- Jogador: editar apenas ficha própria conforme regras da campanha; visualizar somente dados liberados de outros personagens.
- Narrador: gerenciar NPCs da campanha, notas reservadas e rolagens secretas; visualizar fichas conforme vínculo e permissões existentes.
- Administrador de campanha não implica acesso global a personagens de outras campanhas.
- IDs e campaign_id validados no servidor; não confiar em campos de actorId/role enviados pelo cliente.
- Rastrear mudanças e evitar vazamento de segredos por caches, logs, responses, websockets e contadores.

## Modelo de dados sugerido
- `characters`: `kind`, `sheet_mode`, `portrait_url`, `status` e campos existentes (sem duplicação).
- `character_relationships`: `id`, `source_character_id`, `target_character_id`, `kind`, `custom_label`, `description`, `visibility`, `created_at`.
- `character_ghoul_details`: `character_id`, `regnant_character_id`, detalhes de vínculo aplicáveis.
- `dice_rolls`: `id`, `campaign_id`, `session_id` nullable, `character_id`, `actor_user_id`, `roll_type`, `visibility`, `pool_formula`, `difficulty`, `normal_dice_count`, `hunger_dice_count`, `result_json`, `created_at`, `idempotency_key`.
- `dice_roll_events`: `id`, `roll_id`, `event_type`, `payload_json`, `created_at` (rerrolagens e resolução).
- `character_resource_events`: auditoria de alterações em Fome, Vitalidade e Força de Vontade, incluindo origem da ação.
- Preferir JSONB versionado para detalhes de rolagem, com índices por campanha/personagem/sessão/data e visibilidade aplicada na query.
- Catálogos de poderes, vantagens e defeitos: nomes originais EN, tradução PT-BR, source_id, edição e página quando verificada; aceitar itens personalizados claramente marcados.

## Contratos TypeScript
```ts
type CharacterKind = 'PLAYER_VAMPIRE' | 'NPC_VAMPIRE' | 'NPC_HUMAN' | 'GHOUL';
type SheetMode = 'FULL' | 'SIMPLIFIED';
type RollVisibility = 'PUBLIC' | 'PARTICIPANTS' | 'STORYTELLER_ONLY';
type Die = { id: string; value: number; kind: 'NORMAL' | 'HUNGER'; rerolledFrom?: string };
type RollRequest = {
  characterId: string;
  campaignId: string;
  sessionId?: string;
  rollType: 'STANDARD' | 'CONTESTED' | 'ROUSE' | 'COMBAT' | 'FRENZY';
  attributeCode?: string;
  skillCode?: string;
  actionCode?: string;
  basePool?: number;
  difficulty?: number;
  visibility: RollVisibility;
  modifiers?: { code: string; value: number; reason: string }[];
  idempotencyKey: string;
};
type RollResult = {
  id: string;
  dice: Die[];
  successes: number;
  margin?: number;
  critical: boolean;
  messyCritical: boolean;
  bestialFailure: boolean;
  success?: boolean;
  visibility: RollVisibility;
};
```

## API sugerida
- `GET /api/characters/:id/dossier` — visão autorizada e adaptada ao papel.
- `PATCH /api/characters/:id/sections/:section` — edição contextual.
- `GET/POST /api/characters/:id/relationships` — relações autorizadas.
- `POST /api/rolls` — rolagem validada e calculada no servidor.
- `POST /api/rolls/:id/reroll` — rerrolagem autorizada.
- `GET /api/characters/:id/rolls` — histórico paginado e filtrado.
- `GET /api/campaigns/:id/sessions/:sessionId/rolls` — feed da sessão com controle de visibilidade.
- `POST /api/rolls/:id/apply-effects` — aplicação explícita e transacional de consequências.
Adaptar aos padrões reais de roteamento e comandos já existentes.

## Componentes sugeridos
`CharacterDossierLayout`, `CharacterHeader`, `CharacterSidebar`, `CharacterOverview`, `CharacterProfile`, `CharacterStats`, `CharacterRelationships`, `CharacterDisciplines`, `CharacterInventory`, `CharacterHistory`, `CharacterNarratorPanel`, `RollTrigger`, `DicePoolBuilder`, `DiceRoller`, `DiceResult`, `RollHistory`, `SessionRollFeed`.
Separar componentes visuais de domínio e serviços de autorização.

## Plano de entrega
1. Inspecionar repositório, rotas, schema, permissões, motor de rolagens e Modo Sessão atuais; registrar lacunas.
2. Implementar modelo de domínio unificado e seeds de testes; garantir vínculos de carniçais.
3. Construir layout e seções de dossiê; adaptar fichas completas e simplificadas.
4. Implementar motor de rolagens puro, determinístico sob RNG injetado para testes, com persistência segura.
5. Integrar gatilhos de rolagem aos componentes mecânicos e ao feed do Modo Sessão.
6. Implementar controles de visibilidade, histórico, auditoria e alterações de recursos.
7. Cobrir testes unitários, integração, autorização, e2e e responsividade; revisar acessibilidade.

## Critérios de aceite
- Todos os quatro tipos abrem o mesmo layout sem campos vampíricos indevidos.
- NPC simplificado consegue rolar por pool configurado; NPC completo por atributos e habilidades.
- Carniçal referencia regente existente e não recebe Fome de vampiro.
- Rolagens de vampiros substituem dados por Fome sem aumentar o pool.
- Pares de 10, críticos bagunçados e falhas bestiais são calculados corretamente.
- Rerrolagens de Força de Vontade não rerrolam dados de Fome e mantêm auditoria.
- Rolagens secretas não aparecem para jogadores em API, eventos nem histórico.
- Sessão recebe rolagens sem recriar módulo de chamada.
- Alterações de recursos são validadas, idempotentes e auditáveis.
- Componentes são utilizáveis em mobile e teclado.
- Testes passam e cobertura atende às políticas existentes do projeto.

## Cenários mínimos de teste
1. Pool 7, Fome 2: 5 dados normais e 2 de Fome.
2. Pool 1, Fome 5: 1 dado de Fome.
3. Dois 10 normais: crítico com 4 sucessos totais.
4. Um 10 normal e um 10 de Fome em sucesso: crítico bagunçado.
5. Um 1 de Fome em falha: falha bestial.
6. Um 1 de Fome em sucesso: sem falha bestial.
7. Humano e carniçal: zero dados de Fome.
8. Rerrolagem: rejeitar dado de Fome e registrar faces anteriores.
9. Usuário não autorizado: 403/404 sem vazamento de conteúdo.
10. Repetição de idempotencyKey: não cria segunda rolagem nem segundo efeito.
11. Dois clientes da mesma sessão: resultados públicos sincronizados; secretos filtrados.
12. Fome máxima: nunca ultrapassar 5.

## Fontes e verificação
Referências principais disponibilizadas no projeto: `VtM V5 - Vampire the Masquerade.pdf` (livro básico), `VtM V5-Ficha PTBR-Editável.pdf` (campos da ficha, páginas 1–2), `VtM - vampire-players-guide.pdf` e `VtM V5 - Companion.pdf`. Antes de implementar detalhes mecânicos adicionais, validar edição, páginas e exceções específicas nos livros; não tratar decisões de UX, persistência e autorização como regras oficiais do RPG.

## Definição de pronto
Feature funcional em ambiente de testes, seeds reexecutáveis, endpoints autorizados, testes automatizados e documentação técnica atualizada; sem regressão no editor de fichas, catálogos e Modo Sessão.
