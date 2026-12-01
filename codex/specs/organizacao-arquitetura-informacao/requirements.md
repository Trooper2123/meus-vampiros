# Requisitos: Organização da arquitetura de informação

> Rascunho histórico desta proposta. Fonte atual e status: [SPEC canônica](../../../.codex/specs/arquitetura-informacao/requirements.md) e [tasks](../../../.codex/specs/arquitetura-informacao/tasks.md).

## 1. Contexto

`codex/ARQUITETURA-INFORMACAO-DEVELOP.md` descreve fluxos distribuídos entre arquivo pessoal, portal do jogador, gestão do Narrador, sessão, catálogos, anotações e mídia. `/campaigns/:id` concentra muitos módulos, enquanto áreas transversais aparecem em contextos diferentes. Esta SPEC propõe organizar a navegação das páginas existentes, sem reorganizar APIs ou dados.

## 2. Objetivos

- Explicitar os contextos de arquivo pessoal, jogador, Narrador, campanha e sessão.
- Agrupar os módulos existentes por tarefa e facilitar sua localização.
- Mapear responsabilidades de front-end e back-end por domínio e indicar os limites de acesso de cada visão.
- Reduzir dependências cruzadas sem expor lógica de autorização ou persistência ao front-end.
- Distinguir NPCs de catálogo, campanha e sessão; referências globais de pesquisa contextual.
- Preservar URLs, deep links, dados, regras e autorização server-side.

## 3. Fora do escopo

- Criar configurações globais, notificações, locais ou organizações.
- Alterar URLs ou contratos de endpoints e schema/dados do banco.
- Mover adaptadores `app/api/**/route.ts` para fora do local exigido pelo App Router.
- Alterar autenticação, permissões, regras de jogo ou conteúdo retornado pelas APIs.
- Implementar funcionalidades ausentes apenas mencionadas conceitualmente no mapa.

## 4. Histórias de usuário

### US-001 — Encontrar meu espaço pessoal

**Como** usuário, **quero** distinguir perfil, fichas, criação de personagem e mesas, **para** chegar ao arquivo pessoal pelos rótulos do produto.

**Critérios de aceitação:**

1. Navegação identifica perfil, fichas, criação de ficha e mesas, usando destinos existentes.
2. Mesas como jogador e como Narrador são entradas distintas quando aplicável.
3. Links e estados vazios permanecem válidos e em português brasileiro.

### US-002 — Localizar funções da mesa

**Como** Narrador, **quero** módulos agrupados por tarefa, **para** localizar pessoas, planejamento, registros, pesquisa e configurações.

**Critérios de aceitação:**

1. A navegação do hub agrupa os módulos que já existem.
2. Estado ativo e destinos correspondem aos valores `view` existentes.
3. Sessão é apresentada como contexto distinto da gestão permanente.
4. A autorização de cada módulo continua validada no servidor.

### US-003 — Navegar pelo portal como jogador

**Como** jogador, **quero** distinguir minha ficha dos conteúdos compartilhados da mesa, **para** encontrar o que preciso fora da sessão.

**Critérios de aceitação:**

1. Abas do portal deixam claros conteúdo pessoal e da mesa sem duplicar dados.
2. Deep links `?tab=` continuam selecionando o conteúdo correspondente.
3. A reorganização não expõe conteúdo privado do Narrador.

### US-004 — Entender catálogos e arquivos

**Como** usuário, **quero** distinguir catálogos reutilizáveis, conteúdo contextual, referências, anotações e mídia, **para** saber onde consultar ou guardar cada item.

**Critérios de aceitação:**

1. NPC reutilizável é distinguido de instâncias de campanha/sessão.
2. Destinos de notas e arquivos indicam escopos existentes e respeitam seus acessos.
3. Nenhuma página inexistente é apresentada como funcionalidade disponível.

### US-005 — Manter limites claros entre interface e servidor

**Como** pessoa desenvolvedora, **quero** saber quais arquivos pertencem à interface, aos adaptadores HTTP e aos serviços de servidor, **para** reorganizar módulos sem misturar acesso a dados ou permissões no cliente.

**Critérios de aceitação:**

1. O mapa relaciona páginas/componentes de interface, rotas API e serviços de domínio correspondentes.
2. Cada fluxo identifica o contexto de acesso e quem pode ler ou alterar seus dados.
3. Decisões de acesso permanecem no servidor; componentes recebem apenas dados necessários à visão autorizada.
4. Qualquer movimentação mantém imports/callers, testes, contratos e convenções do Next.js.

## 5. Regras de negócio

- RB-001: Confirmar destinos e parâmetros no código antes de alterar cada grupo.
- RB-002: Navegação não substitui autorização server-side.
- RB-003: Preservar `/campaigns`, `/campaigns/player`, `?view=…`, `?tab=…`, `/characters/:id/*` e `/campaigns/:id/session`.
- RB-004: Não criar links para destinos ainda não implementados.
- RB-005: Não confundir NPC de catálogo com instância contextual.
- RB-006: O código de interface não acessa diretamente banco, segredos ou APIs privadas de infraestrutura.
- RB-007: Rotas `app/api/**/route.ts` atuam como adaptadores; regras de domínio e persistência permanecem em módulos server-side reutilizáveis.
- RB-008: Acesso decorre de identidade e vínculo com o recurso; “jogador” e “Narrador” descrevem o contexto da campanha, não roles globais do Auth0.

## 6. Requisitos não funcionais

- Segurança: manter autenticação, autorização e isolamento; testar acessos negativos nos fluxos tocados.
- Acessibilidade: teclado, foco visível, semântica e estado ativo anunciado; buscar WCAG 2.1 AA.
- Responsividade: destinos essenciais acessíveis também em celular.
- Interface: seguir `UI-GUIDE.md`, tokens e português do Brasil.
- Performance: não adicionar consultas/carregamentos desnecessários.
- Arquitetura: preservar a convenção do Next.js para páginas e adaptadores HTTP; separar responsabilidades por fronteira de módulo, não por cópia de lógica.

## 7. Dúvidas em aberto

- [ ] Confirmar nomes e ordem dos grupos antes da implementação visual.
- [ ] Definir se a navegação global enfatiza o contexto atual ou mostra jogador e Narrador simultaneamente.
- [ ] Avaliar lacunas conceituais em SPECs independentes apenas após essa reorganização.
- [ ] Confirmar o inventário de dependências e a matriz de autorização por fluxo antes de mover arquivos de back-end.
