# Requisitos: Sistema de anotações — P2

## 1. Contexto

Fonte: `../../backlog/backlog-mestre.md`, item 002/P2: notas privadas de jogadores, exclusivas do Narrador, compartilhamento autorizado e vínculos bidirecionais com personagens, NPCs, eventos e sessões. MVP em memória implementado/validado em 13/10/2026; evidências em tasks.md/review.md. SQL/produção não entregues; SESSION atual é noite registrada, sessão real futura pertence ao P1.

Existe `data.notas` em personagens, mas não foi localizado módulo dedicado com ACL/backlinks. Não converter, remover ou republicar automaticamente esse campo. Dev opera em memória; PostgreSQL operacional e QA manual visual são entregas posteriores. Esta etapa documental não executa reset.

## 2. Objetivos

- CRUD de notas de texto com autorização no servidor e privacidade por padrão.
- Compartilhamento explícito e revogável, apenas leitura, entre participantes de uma mesa.
- Nota → entidades e entidade → notas com relação única, sem vazamento de metadados.

## 3. Fora do escopo

- Editor rico/HTML/Markdown, anexos, tags, busca avançada, links públicos, exportação e edição colaborativa/realtime.
- Implementação integral do Modo Sessão/P3, novas entidades sem necessidade demonstrada, migrações/backfill de notas existentes e implantação SQL.

## 4. Histórias de usuário

### US-001 — Notas pessoais
Como jogador, quero notas privadas inclusive sem mesa.

1. Criar sem visibilidade explícita produz `PRIVATE`; apenas autor lê/edita/exclui, mesmo após sair da mesa.
2. Narrador não herda acesso a notas pessoais. Terceiro, proprietário de entidade vinculada ou portador do UUID não recebe conteúdo, título, autor, vínculo ou contagem.
3. CRUD exige sessão; erros/estados vazios/confirmações em PT-BR.

### US-002 — Notas exclusivas do Narrador
Como Narrador atual da mesa, quero registrar segredos da crônica.

1. `NARRATOR_ONLY` exige mesa válida e gestão atual dessa mesa; claim global de role não basta.
2. Somente o Narrador atual tem CRUD. Autoria histórica não dá acesso a ex-Narrador; jogadores nunca recebem dados.
3. Não aceita destinatários nem conversão para compartilhada. Publicar conteúdo exige criação deliberada de outra nota, sem cópia automática.

### US-003 — Compartilhamento autorizado
Como autor, quero conceder e revogar leitura para usuários escolhidos.

1. `SHARED` exige mesa, autor participante atual e 1–20 destinatários atuais da mesma mesa, distintos do autor. Nenhum destinatário implícito, inclusive Narrador.
2. Destinatário só lê: não edita/exclui/recompartilha pelo aplicativo. Apenas autor gerencia grants.
3. Remover último destinatário retorna `PRIVATE`; tornar privada elimina grants atomicamente.
4. Perda de participação de autor/destinatário revoga acesso efetivo imediatamente, mesmo com grant armazenado. Autor conserva CRUD pessoal, sem compartilhar fora da mesa.
5. Nota independente pode receber uma mesa por escolha explícita antes de compartilhar. Mesa já atribuída é imutável; vínculo de personagem nunca compartilha notas automaticamente.

### US-004 — Vínculos bidirecionais
Como usuário autorizado, quero relacionar notas a personagens/NPCs/eventos/sessões e consultá-las em ambos os sentidos.

1. Criar/remover vínculo exige edição da nota e leitura atual do alvo; não exige nem concede edição do alvo.
2. Fichas/NPCs e eventos reutilizam IDs existentes. Sessão usa contexto de jogo registrado, nunca ID de sala de videochamada. Confirmar resolver em task-001.
3. Nota contextualizada só vincula entidades da mesma mesa. Independente só vincula ficha própria independente.
4. Ler nota não concede acesso ao alvo; ler alvo não concede acesso à nota. Ambas as direções verificam as duas permissões atuais.
5. Destinatário sem leitura do alvo pode ler texto compartilhado, mas não recebe ID/nome/tipo/URL/contagem/indicação do vínculo oculto.
6. Vínculo repetido não duplica backlinks. Excluir nota remove grants/links, não entidades; excluir/ocultar alvo não apaga texto nem revela metadados.

## 5. Regras de negócio

- RB-001: servidor define UUID, autor, datas, revisão e permissões; payload não forja esses campos.
- RB-001a: IDs de nota/alvo/mesa são UUIDs; IDs de usuários são os identificadores Auth0 existentes, strings não vazias de até 200 caracteres, não UUIDs presumidos.
- RB-002: título obrigatório de 1–120 caracteres após trim; corpo texto até 20.000 caracteres, inclusive vazio; request máximo 100 KB; até 20 links e 20 destinatários. Limites são propostas do MVP, não números expressos no backlog.
- RB-003: listagem paginada (padrão 20, máximo 50) por atualização/ID; autorização antes de paginação/contagem. Sem contagens de notas ocultas.
- RB-004: alterações exigem `expectedRevision`; conflito `409` não sobrescreve conteúdo/grants/links. Criação usa chave UUID de idempotência por autor; retry não duplica.
- RB-005: duplicação de ficha não copia notas/grants/links do novo módulo. `data.notas` legado conserva seu contrato atual, sem receber garantias do módulo novo.
- RB-005a: atribuir mesa/revisar compartilhamento revalida os vínculos existentes; associação independente incompatível deve ser removida na mesma operação ou retornar erro, sem mudar parcialmente o contexto. Remoção automática de vínculo oculto/inexistente não exige revelar ou recuperar sua leitura; usuários não podem criar vínculos ocultos.
- RB-006: quando exclusão de mesa existir, manter notas pessoais, tornar compartilhadas privadas, eliminar grants/links da mesa e excluir notas exclusivas do Narrador mediante confirmação explícita. Não implementar P3 para atender P2.

## 6. Requisitos não funcionais

- Segurança obrigatória: 401, BOLA/IDOR, escalada de papel, cross-campaign, entradas maliciosas, revogação e vazamento em listagens/backlinks. Checar direitos dentro da escrita atômica; logs/ledger sem texto/títulos privados.
- Texto escapado, nunca HTML bruto; proteção CSRF conforme Auth0/Next instalados. Respostas autenticadas privadas/no-store; limpar cache da UI no logout/troca de usuário/perda de acesso, sem armazenamento local de notas.
- UI PT-BR/tokens, labels, foco/teclado e estados de erro/conflito. QA manual visual/responsividade desejável e posterior, não gate obrigatório; testes automatizados pertinentes obrigatórios.
- Provider em memória, clones nas fronteiras e integridade. Reset único somente no início da implementação em dev/test identificado, com seeds e registro; nunca limpar SQL externo. Memória perde dados após reinício.
- Validação obrigatória falhou: task `blocked`, salvo exceção documentada permitida. Vulnerabilidade crítica/alta não pode ser dispensada.

## 7. Decisões e pontos a confirmar

- MVP: texto simples, grants por usuário e backlinks por relação única; sem dependências novas.
- `isUserInCampaign` atualmente retorna `true` em dev. Isso não pode autorizar notas: corrigir o caminho compartilhado em memória com membership real e testar os callers afetados antes do módulo.
- Sessão: proposta inicial usa noite registrada em `chronicle-nights` como contexto disponível, expondo somente metadados autorizados. Noite narrativa não é necessariamente sessão de partida; task-001 confirma o contrato/ID, reutilizando outra entidade caso já exista. Sem presumir que sala LiveKit representa sessão.
- Task-001 confirma leitura de NPC/evento/sessão e impacto de vínculo/desvínculo/exclusão ainda parciais. Se faltar decisão essencial, registrar e bloquear tarefa dependente antes de implementar.
