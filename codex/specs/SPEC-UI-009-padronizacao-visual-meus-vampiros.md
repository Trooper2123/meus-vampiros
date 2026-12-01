# SPEC-UI-009 — Padronização Visual do Meus Vampiros

**Versão:** 1.1  
**Data:** 2026-10-31  
**Status:** Pronta para planejamento técnico  
**Projeto:** `Trooper2123/meus-vampiros`  
**Stack conhecida:** Next.js App Router, React 19, TypeScript, Tailwind CSS v4, Drizzle ORM, PostgreSQL, Auth0.  
**Dependência funcional:** SPEC-CHAR-008 (Dossiê Unificado e Rolagens V5).

> Esta SPEC consolida a padronização visual proposta e a exigência posterior de preservar integralmente os dados e ações dos cards de personagens. Os caminhos e nomes de componentes são propostas: confirmar contra o repositório antes de alterar arquivos.

## 1. Objetivo

Aplicar a linguagem visual do dossiê (fundo escuro, superfícies grafite, acentos vinho/vermelho, tipografia hierárquica, navegação contextual) às demais páginas do aplicativo **sem apagar dados, remover ações existentes ou recriar módulos funcionais**. As telas devem compartilhar tokens e componentes, mas manter layouts apropriados à finalidade de cada módulo.

## 2. Princípios e restrições

1. **Preservação funcional:** não remover botões, dados, validações, fluxos ou permissões existentes.
2. **Preservação de conteúdo:** manter valores exatamente como persistidos; não corrigir automaticamente nomes de clãs, conceitos ou descrições durante a migração visual.
3. **Reutilização:** extrair componentes de apresentação; reutilizar os serviços e as regras de negócio atuais.
4. **Autorização no servidor:** controles ocultos não substituem verificação de permissões em APIs/server actions.
5. **Acessibilidade:** navegação por teclado, foco visível, contraste adequado, rótulos e feedback acessíveis.
6. **Responsividade:** desktop, tablet e mobile sem truncar dados essenciais ou gerar scroll horizontal da página.
7. **Evolução incremental:** evitar mudanças de schema exclusivamente para estética. O banco de testes pode ser recriado, mas a reformulação não deve apagar dados por padrão.

## 3. Design system

### 3.1 Tokens iniciais

| Token | Valor sugerido | Uso |
|---|---|---|
| `--app-bg` | `#151316` | Fundo da aplicação |
| `--surface` | `#262228` | Cards e painéis |
| `--surface-hover` | `#302a31` | Hover de superfícies |
| `--accent` | `#63313d` | Seleção e ações principais |
| `--accent-strong` | `#a94b5b` | Destaques pontuais |
| `--text-primary` | `#e9e2e5` | Texto principal |
| `--text-muted` | `#b7aeb4` | Texto secundário |
| `--border-subtle` | `#40343c` | Divisórias e bordas |

Validar contraste dos tokens em textos e botões antes da aprovação final. Usar variáveis semânticas em vez de cores hexadecimais dispersas em componentes. Manter o Tailwind CSS v4 e evitar seletores/combinadores inválidos.

### 3.2 Componentes compartilhados propostos

- `AppShell`, `AppSidebar`, `PageHeader`, `Breadcrumbs`, `ContextNavigation`.
- `SurfaceCard`, `StatusBadge`, `SearchToolbar`, `EmptyState`, `ConfirmDialog`, `ResponsiveDrawer`.
- `CharacterCard`, `CharacterList`, `CharacterDossier`, `CharacterSheet`, `CharacterEditor`.
- `CampaignCard`, `CampaignOverview`, `CampaignNavigation`.
- `SessionWorkspace`, `DicePanel`, `ResourceTracker`.
- `CatalogBrowser`, `CatalogFilters`, `CatalogDetail`.

Usar os nomes atuais quando já existirem equivalentes, evitando duplicação.

## 4. Mapeamento das páginas

| Área | Mudança de interface | Preservação obrigatória |
|---|---|---|
| Dashboard | Cards de resumo, convites, acesso rápido a fichas e sessões | Navegação e estados atuais |
| Listagem de personagens | Grid/tabela, pesquisa, filtros, cards padronizados | **Todos os campos e quatro ações do card atual** |
| Dossiê / resumo | Retrato, cabeçalho, indicadores e menu lateral | Ficha, histórico, regras, recursos e permissões |
| Criar personagem | Formulário por etapas com progresso e revisão | Regras de criação e validações |
| Editar personagem | Seções com navegação contextual e salvamento claro | Rota e edição completa existentes |
| NPCs | Mesmos padrões de card/dossiê; filtros por tipo | Campos e regras de NPC completo/simplificado |
| Carniçais | Card/dossiê reutilizados, vínculo com regente | Relações existentes e regras específicas |
| Campanhas | Cabeçalho da crônica, participantes e abas | Convites, permissões e dados da campanha |
| Modo Sessão | Vídeo central e painéis recolhíveis de dados/recursos | Chamada integrada, rolagens e estados de sessão |
| Disciplinas | Busca, filtros, poderes por nível, detalhes | Nomes oficiais em inglês, tradução e fontes |
| Vantagens e defeitos | Catálogo + itens personalizados | Cadastro personalizado e regras de seleção |
| Predações | Catálogo e detalhes | Efeitos mecânicos e riscos reservados ao narrador |
| Inventário | Cards/tabela por categoria | Itens, equipamentos e propriedades existentes |
| Histórico/XP | Linha do tempo e saldo discriminado | XP total, gasto e regras de evolução |
| Configurações | Formulários e agrupamentos consistentes | Preferências e ações já disponíveis |

## 5. Requisito crítico: card de personagem

### 5.1 Dados que **devem continuar visíveis**

| Campo atual | Exibição no card novo | Regras |
|---|---|---|
| Nome | Título em destaque | Não truncar silenciosamente; permitir quebra de linha |
| Status | Badge, por exemplo `Rascunho` | Respeitar status persistido |
| Conceito | Bloco `CONCEITO` | Preservar texto integral ou permitir expansão acessível |
| Clã | Bloco `CLÃ` | Exibir valor cadastrado sem substituições automáticas |
| Geração | Bloco `GERAÇÃO` | Preservar número/valor informado |
| Mesa | Bloco `MESA` | Exibir nome da campanha vinculada |
| Descrição da mesa | Subtítulo sob a mesa | Não omitir quando houver conteúdo |
| XP gasto/total | Bloco `XP (GASTO/TOTAL)` | Exibir ambos, sem substituir por saldo disponível |

Exemplo de referência visual fornecido: **Amado Soares**, status **Rascunho**, conceito **“lider de culto não intencional”**, clã **“Mawkavian”**, geração **12**, mesa **“Fim do Mundo é logo ali”**, descrição **“Comédia e horror”**, XP **0 / 0**. Esses dados são **exemplos de exibição**, não seeds ou valores a inserir no banco.

### 5.2 Ações obrigatórias

| Ação | Comportamento |
|---|---|
| **Resumo** | Abre o dossiê/resumo do personagem existente |
| **Duplicar** | Reutiliza fluxo atual de duplicação, com tratamento de loading e erro |
| **Editar** | Abre editor completo existente |
| **Excluir ficha** | Reutiliza fluxo de exclusão com confirmação explícita |

As quatro ações devem estar disponíveis no card quando o usuário tiver autorização. Não substituí-las por controles decorativos ou menus que escondam ações essenciais sem justificativa de responsividade. Em telas pequenas, os botões podem reorganizar-se em duas colunas ou uma coluna.

### 5.3 Layout recomendado do card

1. Cabeçalho: nome à esquerda, status à direita.
2. Retrato opcional (se existir) sem comprometer espaço dos campos obrigatórios; placeholder temático quando ausente.
3. Conceito em largura total.
4. Clã e geração em duas colunas quando aplicáveis.
5. Mesa e sua descrição, com tratamento de ausência de vínculo.
6. XP gasto/total.
7. Rodapé com quatro ações: Resumo, Duplicar, Editar, Excluir ficha.

**Estados:** loading, erro de ação, ausência de foto, ausência de campanha, descrição longa, título longo e permissão insuficiente. Não exibir texto `undefined`, `null` ou valores fictícios em produção.

### 5.4 Reutilização para NPC e carniçal

Utilizar `CharacterCard` com propriedades discriminadas por tipo (`PLAYER_VAMPIRE`, `NPC_VAMPIRE`, `NPC_HUMAN`, `GHOUL`). Para NPC humano, não inventar clã/geração; exibir campos próprios relevantes. Para carniçal, mostrar regente/vínculo quando disponível. XP deve aparecer quando o modelo o suportar. O card deve manter todas as ações **já existentes** para cada tipo, sujeitas à autorização; novas ações devem ser especificadas separadamente.

## 6. Navegação global e contextual

A navegação global cobre Dashboard, Personagens, NPCs, Campanhas, Sessões e Catálogos. A navegação contextual cobre seções internas do dossiê ou da campanha. Não misturar as duas hierarquias.

O estado de navegação deve ser refletido em rota ou parâmetros de URL quando necessário para suportar refresh, histórico e links compartilháveis. Preservar rotas existentes, incluindo `/characters`, `/characters/[id]/resume`, `/characters/[id]/edit` e `/characters/archive`, salvo decisão de migração explícita.

## 7. Requisitos de UX

- Buscar, filtrar e ordenar sem apagar filtros ao retornar de um dossiê, quando viável.
- Estados de vazio com CTA funcional; feedback de erro com mensagem legível.
- Botões com alvos de toque adequados e foco visível.
- Cards com alturas flexíveis para conceitos e descrições longas.
- Preferir carregamento progressivo/skeleton em vez de mudanças bruscas de layout.
- Mensagens de confirmação para ações destrutivas.
- Não usar ícones sem rótulo acessível para ações importantes.
- Componentes de rolagem devem usar o motor V5 centralizado da SPEC-CHAR-008, não simulações locais.

## 8. Arquitetura e responsabilidades

- Componentes de UI recebem dados tipados e callbacks; não executam SQL diretamente.
- Camada de aplicação fornece view models, por exemplo `CharacterCardViewModel` com nome, status, conceito, clã, geração, campanha, descrição, XP e permissões.
- Serviços existentes continuam responsáveis por duplicação, edição, exclusão e autorização.
- Evitar múltiplas consultas por card; carregar os dados de campanha necessários na listagem.
- Tratar estados de erro e respostas não JSON adequadamente no cliente, evitando o problema de parse de HTML como JSON em rotas de edição.

Exemplo de contrato de apresentação:

```ts
export type CharacterCardViewModel = {
  id: string;
  kind: 'PLAYER_VAMPIRE' | 'NPC_VAMPIRE' | 'NPC_HUMAN' | 'GHOUL';
  name: string;
  status: string;
  concept: string | null;
  clan: string | null;
  generation: number | null;
  campaign: { id: string; name: string; description: string | null } | null;
  xp: { spent: number; total: number } | null;
  portraitUrl: string | null;
  permissions: {
    canView: boolean;
    canDuplicate: boolean;
    canEdit: boolean;
    canDelete: boolean;
  };
};
```

O contrato acima é proposto; mapear os nomes e tipos reais do schema atual antes de implementá-lo.

## 9. Plano de implementação

**Fase 0 — Auditoria:** mapear rotas, componentes, CSS, contratos e ações existentes. Registrar screenshots antes da mudança e criar inventário de campos por tela.

**Fase 1 — Fundação (P0):** tokens, `AppShell`, componentes básicos, navegação e estados de interação.

**Fase 2 — Listagens (P0):** atualizar `CharacterCard` e listagem, preservando todos os dados e as quatro ações. Adaptar para NPCs/car­niçais conforme o domínio existente.

**Fase 3 — Fichas (P0):** dossiê, criação e edição, integrados à SPEC-CHAR-008.

**Fase 4 — Campanhas e sessão (P1):** página de campanha e painéis do Modo Sessão sem substituir vídeo/rolagens existentes.

**Fase 5 — Catálogos e outras páginas (P1/P2):** disciplinas, vantagens/defeitos, predações, inventário, histórico, dashboard e configurações.

**Fase 6 — Qualidade (contínua):** testes visuais, responsividade, acessibilidade e regressão funcional.

## 10. Critérios de aceite

- [ ] O card atualizado exibe nome, status, conceito, clã, geração, nome e descrição da mesa e XP gasto/total, quando aplicáveis.
- [ ] Resumo, Duplicar, Editar e Excluir ficha mantêm o comportamento atual e verificações de permissão.
- [ ] Exclusão exige confirmação; ações assíncronas exibem loading e erro.
- [ ] Nenhum dado persistido é alterado pela migração visual.
- [ ] Cards sem retrato e com textos longos permanecem legíveis.
- [ ] NPCs e carniçais compartilham o design sem receber campos mecânicos inválidos.
- [ ] As páginas usam tokens e componentes compartilhados.
- [ ] A navegação global e a contextual são distinguíveis.
- [ ] O Modo Sessão mantém chamada de vídeo e integração de dados.
- [ ] Testes de regressão cobrem rotas, permissões, ações críticas e viewport mobile/tablet/desktop.
- [ ] Nenhum botão de produção é meramente decorativo.

## 11. Cenários mínimos de teste

1. Card de rascunho com todos os dados do exemplo visual.
2. Card com conceito e nome muito longos.
3. Personagem sem foto ou campanha.
4. XP gasto maior que zero, total maior que gasto.
5. Duplicação bem-sucedida e duplicação com erro de servidor.
6. Exclusão cancelada e exclusão confirmada.
7. Usuário sem permissão de editar/excluir.
8. NPC humano sem clã/geração.
9. NPC vampiro com ficha simplificada.
10. Carniçal com regente vinculado.
11. Navegação de volta da ficha para listagem.
12. Resolução mobile estreita e desktop amplo.

## 12. Entregáveis

- Componentes reutilizáveis e tokens documentados.
- Páginas migradas com preservação funcional.
- Testes automatizados e checklist de regressão.
- Registro de mudanças de rotas/contratos, se houver.
- Screenshots comparativos de antes/depois para revisão.

## 13. Relação com outras especificações

Esta SPEC trata da **interface e experiência visual**. As regras de criação, evolução, rolagens, NPCs e carniçais permanecem sob as especificações de domínio, especialmente **SPEC-CHAR-008**. Em caso de conflito, a interface não poderá alterar uma regra mecânica apenas para acomodar o layout.
