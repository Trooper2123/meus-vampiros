# Requisitos: Tipos de Predação VtM V5

## 1. Contexto

A ficha atual armazena o tipo de predador como texto livre e valida apenas restrições pontuais. A referência `referencia-tipos-predacao-vtm-v5.md` descreve 10 tipos básicos e 18 tipos expandidos, seus dados públicos, ajustes mecânicos e informações narrativas que não devem ser expostas integralmente aos jogadores.

A funcionalidade será entregue em dois pacotes de visão sobre um catálogo e motor compartilhados:

- **Pacote Jogador:** seleção orientada, resumo público, rolagem, avisos aplicáveis e confirmação dos efeitos visíveis na própria ficha.
- **Pacote Mestre:** catálogo completo, detalhes mecânicos e narrativos, configuração por campanha, análise de riscos e aplicação/override auditável.

## 2. Objetivos

- Substituir texto livre por códigos estáveis de tipos de predação.
- Disponibilizar os 10 tipos básicos e os 18 tipos expandidos descritos na referência.
- Separar DTOs e interfaces de jogador e Mestre para impedir vazamento de informações restritas.
- Aplicar e validar restrições, especialidades, disciplinas, vantagens, falhas e modificadores de forma rastreável.
- Permitir que cada campanha habilite ou desabilite fontes opcionais.
- Preservar fichas legadas que possuam nomes de predador em formatos diferentes.

## 3. Fora do escopo

- Reproduzir textos integrais de livros ou conteúdo proprietário além dos dados mecânicos necessários.
- Automatizar cenas de caça, rolagens ou consequências narrativas completas.
- Criar tipos de predador customizados nesta primeira entrega.
- Comprar automaticamente poderes, vantagens ou especialidades quando houver mais de uma opção sem confirmação do usuário.
- Implementar mapa de relacionamento completo; a entrega apenas produzirá pendências estruturadas para integração futura.

## 4. Histórias de usuário

### Pacote Jogador

#### US-001 — Consultar tipos disponíveis

**Como** jogador, **quero** consultar os tipos permitidos pela campanha, **para** escolher um estilo de caça compatível com meu personagem.

**Critérios de aceitação:**

1. A lista exibe nome, explicação curta, estilo de caça, fonte e resumo da rolagem.
2. Conteúdo expandido desabilitado pela campanha não aparece como opção selecionável.
3. Riscos narrativos, ajustes completos e notas exclusivas do Mestre não são retornados pela API do jogador.
4. Estados de carregamento, vazio e erro são comunicados em português do Brasil.

#### US-002 — Selecionar e revisar um tipo de predação

**Como** jogador, **quero** selecionar um tipo e visualizar suas consequências públicas, **para** confirmar a escolha conscientemente.

**Critérios de aceitação:**

1. A seleção exibe rolagem, especialidades e disciplinas elegíveis sem escolher automaticamente entre alternativas.
2. Restrições bloqueantes por clã, Potência de Sangue ou perfil de criação impedem a confirmação.
3. Avisos narrativos públicos não impedem salvar a ficha como rascunho.
4. A escolha confirmada permanece visível na ficha e no resumo do personagem.

#### US-003 — Aplicar escolhas mecânicas

**Como** jogador, **quero** escolher entre as opções concedidas pelo tipo de predação, **para** aplicar os benefícios e custos corretos na ficha.

**Critérios de aceitação:**

1. Especialidade, disciplina e opções alternativas exigem uma escolha explícita.
2. Humanidade, Potência de Sangue, vantagens e falhas são recalculadas sem duplicação.
3. Efeitos já aplicados são idempotentes ao salvar ou validar novamente.
4. Cada ajuste gera evento no ledger com origem, timestamp e código do tipo de predação.

### Pacote Mestre

#### US-004 — Configurar catálogo da campanha

**Como** Mestre, **quero** habilitar fontes de tipos de predação por campanha, **para** controlar o conteúdo permitido na crônica.

**Critérios de aceitação:**

1. Tipos básicos ficam habilitados por padrão.
2. Tipos do Players Guide ficam desabilitados por padrão e podem ser habilitados pelo Mestre.
3. Apenas o Mestre da campanha altera a configuração.
4. Desabilitar uma fonte não apaga escolhas existentes; elas ficam sinalizadas para revisão.

#### US-005 — Consultar detalhes completos

**Como** Mestre, **quero** visualizar ajustes, riscos e ganchos completos, **para** avaliar a escolha e preparar consequências narrativas.

**Critérios de aceitação:**

1. A visão do Mestre inclui riscos narrativos, custos, vantagens, falhas, notas de validação e pendências de relacionamento.
2. A interface diferencia informação pública, mecânica e exclusiva do Mestre.
3. O Mestre pode filtrar por fonte, disponibilidade, disciplina, risco e status de compatibilidade.

#### US-006 — Aplicar override narrativo

**Como** Mestre, **quero** aprovar uma escolha excepcional com justificativa, **para** permitir variações da crônica sem perder auditoria.

**Critérios de aceitação:**

1. Override exige justificativa não vazia e identificação do Mestre.
2. O override não elimina o aviso original; registra a decisão e seu escopo.
3. A alteração gera evento auditável e nova validação da ficha.
4. Apenas o Mestre da campanha pode criar ou revogar overrides.

## 5. Regras de negócio

- RB-001: cada tipo possui `code` imutável, nome, fonte, visibilidade, rolagem, opções mecânicas, custos, riscos e notas de validação.
- RB-002: códigos do catálogo usam `UPPER_SNAKE_CASE`; nomes legados são normalizados para esses códigos.
- RB-003: `COREBOOK` é fonte obrigatória e habilitada por padrão; `PLAYERS_GUIDE` é opcional e desabilitada por padrão.
- RB-004: thin-blood recém-criado pode não escolher tipo de predação; a exigência depende do perfil e configuração da campanha.
- RB-005: Bagger é inválido para Ventrue.
- RB-006: Farmer é inválido para Ventrue ou Potência de Sangue igual ou superior a 3.
- RB-007: modificadores de Humanidade e Potência de Sangue são aplicados uma única vez por seleção confirmada.
- RB-008: opções alternativas de especialidade, disciplina, mérito ou falha nunca são selecionadas silenciosamente.
- RB-009: dados exclusivos do Mestre nunca integram o DTO do jogador, mesmo que a interface cliente os ignore.
- RB-010: escolhas desabilitadas posteriormente permanecem persistidas, mas geram `PREDATOR_TYPE_DISABLED_FOR_CAMPAIGN`.
- RB-011: overrides exigem Mestre autorizado, justificativa, timestamp e referência à regra sobrescrita.
- RB-012: tipos que exigem família, rebanho, inimigo, contato, culto ou outro vínculo geram pendências estruturadas.
- RB-013: validação e aplicação são idempotentes e usam códigos estáveis de erro e aviso.
- RB-014: uma ficha em revisão ou aprovada não pode trocar o tipo de predação sem retornar ao estado de rascunho ou receber ação explícita do Mestre.

## 6. Requisitos não funcionais

- Segurança: autenticação obrigatória, autorização no servidor, DTOs separados por perfil, enums e limites validados.
- Acessibilidade: WCAG 2.1 AA, labels, foco visível, teclado, `role="alert"`/`status` e conteúdo compreensível sem depender de cor.
- Performance: catálogo filtrado deve responder em até 300 ms no ambiente alvo e evitar consultas por item.
- Compatibilidade: valores legados como `Siren`, `Scene Queen` ou variações de caixa/espaço devem ser normalizados sem perda.
- Auditoria: seleção, aplicação, override, revogação e mudança de configuração devem gerar eventos.
- Internacionalização: interface em português do Brasil; códigos e nomes oficiais permanecem estáveis.

## 7. Dúvidas e decisões

- A primeira versão usará catálogo versionado em código para manter regras revisáveis; configurações e escolhas serão persistidas no banco.
- Tipos customizados ficam reservados para uma spec posterior.
- Pendências de relacionamento serão registradas como dados estruturados, sem criar automaticamente entidades no mapa.
- Ajustes potencialmente sensíveis aparecem ao jogador somente quando impactarem diretamente a ficha ou bloquearem validação.

## 2026-10-19 — pontuação não informada na fonte

Quando a fonte não indicar o valor de um defeito de predação, o jogador deve escolher entre 1 e 5 pontos (limite atual dos traços da ficha). Aplicar inicialmente à Exclusão de Presa: moradores locais de ROADSIDE_KILLER. Preservar habilitação de fontes pela mesa e demais bloqueios de regras incompletas.
