[spec-evolucao-fichas-notas-relacionamentos-midias.md](spec-evolucao-fichas-notas-relacionamentos-midias.md)# SPEC — Evolução das Fichas: Notas, Relacionamentos e Mídias

**Projeto:** Meus Vampiros  
**Versão:** 1.0  
**Status:** Proposta para implementação  
**Dependências:** Módulos existentes de Personagens, NPCs, Mesa/Campanha, Modo Sessão, autenticação e armazenamento de arquivos.

## 1. Objetivo

Adicionar às fichas de **personagens e NPCs vinculados a uma mesa** um conjunto de abas de informações narrativas, com notas organizadas, relações, organizações, habilidades, inventário, mídias, propriedades e lembretes. Permitir também o **upload de retrato principal** e uma galeria de imagens. A solução complementa as fichas mecânicas atuais, sem recriá-las.

## 2. Princípios

1. **Contexto da mesa:** notas, vínculos e demais informações devem ter `campaignId` e referência à ficha; uma mesma ficha pode ter dados narrativos diferentes em mesas distintas.
2. **Dados globais versus dados da mesa:** nome, atributos e outros dados globais permanecem na ficha de origem; anotações e relacionamentos contextuais pertencem à mesa. O retrato pode ser global, com opção de sobrescrita por mesa.
3. **Permissões reais:** o backend deve filtrar o conteúdo por autor, dono da ficha, narrador e visibilidade; esconder elementos no frontend não basta.
4. **Reuso:** utilizar os serviços de upload, entidades de personagem, NPC, campanha e permissões existentes.
5. **Escopo incremental:** as abas Inventory, Abilities, Organizations e Properties inicialmente funcionam como registros narrativos; não precisam alterar automaticamente as mecânicas de jogo.

## 3. Navegação da ficha

| Aba | Finalidade | Campos principais |
|---|---|---|
| Overview | Visão geral da ficha | Retrato, nome, resumo, conceito, papel, informações visíveis |
| Relations | Vínculos com pessoas e entidades | Alvo, tipo de vínculo, descrição, intensidade opcional, visibilidade |
| Profile | Perfil narrativo | Biografia, aparência, personalidade, objetivos, segredos |
| Organizations | Grupos e afiliações | Nome, tipo, cargo, período, status, notas |
| Abilities | Notas sobre capacidades | Referência opcional a habilidade/disciplina/poder, descrição, observações |
| Inventory | Itens e equipamentos | Nome, quantidade opcional, descrição, localização, condição |
| Media | Galeria e documentos visuais | Arquivo, título, descrição, tipo, visibilidade |
| Properties | Bens e locais | Tipo, nome, descrição, localização narrativa, status |
| Reminders | Pendências e acontecimentos | Título, descrição, data opcional, status, responsável |

A interface deve exibir apenas abas aplicáveis, com indicação de registros e controles de edição conforme permissões. Os nomes das abas podem permanecer em inglês com tradução PT-BR no catálogo de i18n.

## 4. Requisitos funcionais

### RF-001 — Notas relacionadas à ficha

- Criar, listar, editar, arquivar e excluir notas vinculadas a `campaignId` e a um `subject` (`CHARACTER` ou `NPC`).
- Campos: `id`, `campaignId`, `subjectType`, `subjectId`, `section`, `title`, `body`, `authorId`, `visibility`, `createdAt`, `updatedAt`.
- Permitir textos livres, marcação simples, busca e ordenação por data.
- Registrar histórico de alterações relevantes ou, no mínimo, autoria e datas.

### RF-002 — Níveis de visibilidade

- `GM_ONLY`: somente narradores autorizados da mesa.
- `OWNER_ONLY`: autor/dono autorizado da ficha e narrador, respeitando segredos específicos do narrador.
- `SHARED_WITH_OWNER`: narrador e dono da ficha.
- `CAMPAIGN_VISIBLE`: participantes autorizados da mesa.
- O narrador poderá revelar uma nota ou mídia específica, sem expor a seção inteira.
- Notas privadas de um jogador não serão automaticamente acessíveis por outros jogadores; políticas sobre acesso do narrador devem ser explicitadas na interface.

### RF-003 — Relacionamentos

- Criar vínculos entre personagens, NPCs, organizações e locais da mesma campanha.
- Campos: origem, destino, tipo (`ALLY`, `ENEMY`, `CONTACT`, `SIRE`, `CHILDE`, `DOMITOR`, `GHOUL`, `SUBORDINATE`, `OTHER`), descrição, intensidade opcional, visibilidade.
- Permitir relação direcional e relação recíproca quando apropriado; não duplicar dados divergentes.
- Mostrar o vínculo em ambas as fichas apenas quando autorizado.

### RF-004 — Organizações

- Registrar afiliação a seitas, cultos, facções e grupos personalizados.
- Possibilitar vincular entidade de organização existente ou criar registro textual simples.
- Afiliação deve poder variar por campanha.

### RF-005 — Abilities

- Adicionar notas relacionadas a habilidades, disciplinas, poderes ou capacidades especiais.
- Permitir referência ao catálogo existente ou entrada personalizada.
- Notas não alteram valores mecânicos sem ação explícita no módulo de ficha.

### RF-006 — Inventory e Properties

- Registrar itens, armas, documentos, veículos, refúgios, imóveis e demais propriedades.
- Permitir registros livres, tags e observações privadas.
- Não automatizar bônus, recursos ou gastos nesta entrega.

### RF-007 — Reminders

- Criar lembretes com título, descrição, prazo opcional, status (`OPEN`, `DONE`, `CANCELLED`) e responsável.
- Exibir lembretes pendentes na ficha e opcionalmente na visão do narrador da campanha.
- Notificações agendadas ficam fora do escopo inicial.

### RF-008 — Retrato principal

- Permitir upload de foto/retrato para personagens e NPCs.
- Aceitar JPEG, PNG e WebP; limite inicial configurável sugerido de 5 MB.
- Validar MIME real, tamanho e dimensões no servidor; não confiar apenas na extensão.
- Exibir prévia, recorte/repositionamento, substituição, remoção e imagem padrão.
- Guardar metadados e chave de objeto, não imagem binária no banco.
- Reutilizar storage existente; servir conteúdo privado por autorização e URL assinada de curta duração quando aplicável.
- Definir retrato global e, opcionalmente, retrato específico da campanha; a versão da campanha prevalece apenas naquela mesa.

### RF-009 — Galeria Media

- Múltiplas imagens por ficha e mesa, com título, descrição, categoria e visibilidade individual.
- Upload, visualização, edição de metadados, exclusão e seleção de imagem de capa.
- Impedir vazamento de imagens privadas por URLs permanentes públicas.
- Documentos não visuais e vídeo são extensões futuras, salvo suporte já existente.

### RF-010 — Modo Sessão

- Narrador pode abrir perfil, relações e mídias de um NPC sem sair da sessão.
- Narrador pode revelar imagem ou nota específica aos jogadores presentes.
- A revelação não concede acesso à ficha mecânica, pools ou notas ocultas.
- Registrar autoria, data e sessão do evento de revelação, se houver auditoria disponível.

## 5. Modelo de dados sugerido

```typescript
type SheetSubject = { type: 'CHARACTER' | 'NPC'; id: string };
type Visibility = 'GM_ONLY' | 'OWNER_ONLY' | 'SHARED_WITH_OWNER' | 'CAMPAIGN_VISIBLE';
type Section = 'PROFILE' | 'ABILITIES' | 'INVENTORY' | 'PROPERTIES' | 'REMINDERS' | 'GENERAL';

type SheetNote = {
  id: string;
  campaignId: string;
  subjectType: SheetSubject['type'];
  subjectId: string;
  section: Section;
  title: string;
  body: string;
  authorId: string;
  visibility: Visibility;
  createdAt: string;
  updatedAt: string;
};

type SheetMedia = {
  id: string;
  campaignId: string | null;
  subjectType: SheetSubject['type'];
  subjectId: string;
  storageKey: string;
  mimeType: string;
  sizeBytes: number;
  title?: string;
  description?: string;
  isPortrait: boolean;
  visibility: Visibility;
  uploadedBy: string;
};

type SheetRelation = {
  id: string;
  campaignId: string;
  sourceType: 'CHARACTER' | 'NPC' | 'ORGANIZATION' | 'PLACE';
  sourceId: string;
  targetType: 'CHARACTER' | 'NPC' | 'ORGANIZATION' | 'PLACE';
  targetId: string;
  relationType: string;
  description?: string;
  visibility: Visibility;
};
```

Para organizações, inventário, propriedades e lembretes, preferir tabelas específicas caso os recursos existentes já sejam estruturados. Caso contrário, usar registros de seção tipados e evoluir gradualmente. Índices por `(campaign_id, subject_type, subject_id)` e por visibilidade/autoria. Garantir que o sujeito pertença à campanha ou esteja corretamente associado a ela.

## 6. APIs sugeridas

| Método | Rota | Finalidade |
|---|---|---|
| GET/POST | `/api/campaigns/:campaignId/sheets/:type/:id/notes` | Listar/criar notas |
| PATCH/DELETE | `/api/campaigns/:campaignId/notes/:noteId` | Editar/excluir nota |
| GET/POST | `/api/campaigns/:campaignId/sheets/:type/:id/relations` | Listar/criar vínculos |
| PATCH/DELETE | `/api/campaigns/:campaignId/relations/:relationId` | Editar/excluir vínculo |
| GET/POST | `/api/campaigns/:campaignId/sheets/:type/:id/media` | Listar/cadastrar mídia |
| POST | `/api/sheets/:type/:id/portrait/upload` | Iniciar upload de retrato autorizado |
| DELETE | `/api/sheets/:type/:id/portrait` | Remover retrato |
| POST | `/api/sessions/:sessionId/reveals` | Revelar nota ou mídia |

Adaptar a convenção de rotas à arquitetura existente. Upload pode usar URL pré-assinada com confirmação posterior; verificar ownership e tipo do arquivo em cada etapa.

## 7. Regras de autorização

- Narrador pode administrar dados de campanha conforme suas permissões.
- Jogador pode alterar informações próprias apenas quando a política da mesa permitir.
- Notas e mídias privadas nunca devem ser retornadas a usuários sem permissão.
- A visualização de relações bidirecionais respeita a visibilidade em ambas as fichas.
- Exclusão de ficha ou desvinculação da mesa deve tratar mídias, notas e referências órfãs.
- Não confiar em `ownerId`, `authorId` ou `campaignId` enviados pelo cliente sem verificação.

## 8. Critérios de aceitação

1. Um personagem em duas campanhas mantém notas diferentes em cada uma.
2. Um NPC pode receber retrato e galeria sem alterar sua modalidade de ficha.
3. O dono autorizado de um personagem consegue enviar e substituir a foto.
4. Jogadores não acessam mídia ou nota marcada `GM_ONLY`, inclusive por API e URL direta.
5. O narrador pode revelar uma imagem durante a sessão sem expor notas privadas.
6. Relações entre personagem e NPC aparecem nos dois lados quando permitidas.
7. A aba Abilities aceita observações sem alterar pools e poderes da ficha.
8. Inventário e propriedades aceitam itens personalizados.
9. Reminders permite marcar pendências como concluídas.
10. Upload inválido, excessivo ou não autorizado é rejeitado.
11. Imagens removidas deixam de ser acessíveis após invalidação apropriada.
12. A navegação funciona em desktop e dispositivos móveis.

## 9. Fases de entrega

**Fase 1:** navegação em abas, notas por campanha, permissões, retrato e galeria.  
**Fase 2:** relações, organizações, inventário, propriedades e notas de habilidades.  
**Fase 3:** lembretes e integração de revelação no Modo Sessão.  
**Fase 4:** busca avançada, filtros, histórico de alterações e melhorias de experiência.

## 10. Fora do escopo inicial

- Automatização econômica de inventário e propriedades.
- Efeitos mecânicos automáticos de anotações em Abilities.
- Notificações push e envio agendado de lembretes.
- Compartilhamento público de arquivos sem autenticação.
- Recriação dos módulos existentes de Personagens, NPCs, Mesa ou Modo Sessão.
