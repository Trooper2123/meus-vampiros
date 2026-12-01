# SPEC-SESSION-010 — Hub do Narrador, Handouts e Chat de Sessão

**Projeto:** Meus Vampiros  
**Módulo:** Campanhas / Modo Sessão  
**Status:** Implementação e validações concluídas  
**Branch:** `feat/session-master-hub-ui`  
**Público principal:** Narrador  
**Stack:** Next.js, React, TypeScript, PostgreSQL/Drizzle, Vercel Blob, LiveKit

---

## 1. Objetivo

Evoluir o Modo Sessão para funcionar como a central de condução da mesa de *Vampiro: A Máscara V5*, reunindo comunicação, vídeo, rolagens, recursos narrativos, pesquisas, anotações e arquivos compartilhados sem retirar o Narrador do contexto da sessão.

A interface deve seguir a identidade visual **Arquivos da Noite** e o layout aprovado.

---

## 2. Estrutura da interface

O Modo Sessão do Narrador possui três áreas persistentes:

### 2.1 Esquerda — Chat da Mesa

- permanece visível durante a sessão;
- permite envio e leitura de mensagens;
- existe somente enquanto a sessão estiver ativa;
- não constitui histórico permanente da campanha;
- deve ser limpo ao encerrar a sessão.

### 2.2 Centro — Conteúdo da Sessão

O conteúdo central é controlado por abas internas intercambiáveis, sem navegação para outra página.

Abas iniciais:

- Hub
- Mesa Visual
- Handouts
- Pesquisas
- Anotações
- NPCs
- Revelações
- XP e Pertences

A troca de aba altera somente o conteúdo central.

### 2.3 Direita — Participantes e Câmeras

Área persistente destinada ao LiveKit.

Deve conter:

- câmeras dos participantes;
- nome do participante;
- controles de áudio/vídeo permitidos;
- identificação do Narrador;
- acesso rápido ao resumo da ficha do personagem associado.

O compartilhamento tradicional de tela deve permanecer desabilitado.

---

## 3. Hub da Sessão

O Hub é a seção inicial do Narrador.

Deve conter:

- espaço visual compartilhado;
- rolagem rápida;
- indicador de visibilidade da rolagem;
- atalhos configuráveis.

### 3.1 Espaço visual compartilhado

Área destinada a:

- mapas;
- imagens;
- pistas;
- handouts visuais;
- materiais narrativos.

Não corresponde a compartilhamento de tela.

O Narrador controla o conteúdo ativo e os jogadores autorizados visualizam o mesmo material.

### 3.2 Rolagem rápida

Deve reutilizar a infraestrutura existente de rolagens V5.

O servidor permanece responsável por:

- pool;
- dados normais;
- dados de Fome;
- dificuldade;
- sucessos;
- críticos;
- Messy Critical;
- Bestial Failure;
- modificadores.

O Narrador deve controlar a visibilidade:

```text
PUBLIC
SECRET
```

A interface deve indicar claramente quando uma rolagem está aberta aos jogadores.

### 3.3 Acesso rápido

Configuração inicial:

- NPCs
- Objetivos
- Calendário

Os atalhos devem ser configuráveis pelo Narrador.

A arquitetura deve permitir futuramente adicionar:

- XP;
- Revelações;
- Pertences;
- Anotações;
- Handouts;
- Início da Noite.

---

## 4. Pesquisas

As pesquisas já implementadas devem ser integradas ao conteúdo central:

- Disciplinas e habilidades;
- Vantagens e defeitos.

Não devem abrir nova aba ou página do navegador.

Os componentes existentes devem ser reutilizados sempre que possível.

---

## 5. Handouts

### 5.1 Objetivo

Criar um drive da campanha gerenciado pelo Narrador.

O armazenamento físico deve utilizar **Vercel Blob**.

A aplicação deve aceitar todos os tipos de arquivo suportados pelo serviço e permitidos pelas políticas da aplicação, incluindo imagens, PDFs, documentos, áudio, vídeo, texto, mapas e planilhas.

### 5.2 Estrutura lógica de pastas

O drive possui:

```text
Mestre
Mesa
Jogador A
Jogador B
Jogador C
...
```

Essas são pastas lógicas da aplicação e não precisam corresponder à estrutura física do Blob.

### 5.3 Pasta do Mestre

Contém **todos os arquivos da campanha**, independentemente da forma de compartilhamento.

Cada arquivo deve identificar seus destinatários.

Exemplos:

```text
Mapa do Elysium.jpg
Compartilhado: Mesa inteira

Relatório policial.pdf
Compartilhado: Marcus

Carta de Helena.pdf
Compartilhado: Iara, Dante

Anotações privadas.txt
Privado do Narrador
```

### 5.4 Pasta da Mesa

Contém exclusivamente arquivos compartilhados com todos:

```text
share_mode = ALL
```

### 5.5 Pasta de cada jogador

Cada jogador possui uma pasta lógica contendo os arquivos enviados especificamente para ele.

O arquivo pertence à pasta do jogador quando:

```text
share_mode = SELECTED
```

e o jogador está entre os destinatários.

Arquivos `ALL` permanecem na pasta Mesa e não precisam ser duplicados nas pastas individuais.

---

## 6. Estrutura no Vercel Blob

Estrutura recomendada:

```text
campaigns/
  {campaignId}/
    handouts/
      {handoutId}/
        {filename}
```

Para arquivos associados diretamente a uma sessão:

```text
campaigns/
  {campaignId}/
    sessions/
      {sessionId}/
        handouts/
          {handoutId}/
            {filename}
```

As permissões e pastas lógicas são controladas pelo PostgreSQL, não pelo pathname.

---

## 7. Modelo de dados dos Handouts

### 7.1 `campaign_handouts`

```text
id
campaign_id
session_id nullable
title
file_name
blob_url
blob_pathname
content_type
size_bytes
uploaded_by_actor_id
share_mode
created_at
updated_at
deleted_at nullable
```

Valores de `share_mode`:

```text
PRIVATE
ALL
SELECTED
```

Significados:

- `PRIVATE`: somente Narrador;
- `ALL`: todos os participantes autorizados;
- `SELECTED`: participantes explicitamente selecionados.

### 7.2 `campaign_handout_recipients`

```text
id
handout_id
actor_id
created_at
```

Restrição:

```text
unique(handout_id, actor_id)
```

---

## 8. Fluxo de upload

1. Narrador abre Handouts.
2. Seleciona **Adicionar arquivo**.
3. Seleciona o arquivo local.
4. Backend valida Narrador e campanha.
5. Arquivo é enviado ao Vercel Blob.
6. Metadados são persistidos no PostgreSQL.
7. Arquivo inicia como:

```text
share_mode = PRIVATE
```

8. Arquivo aparece na pasta Mestre.
9. O popup de compartilhamento é aberto.

---

## 9. Popup de compartilhamento

O popup deve ser mantido tanto após upload quanto ao selecionar um arquivo existente.

Opções:

### Apenas Narrador

```text
share_mode = PRIVATE
```

Remove destinatários existentes.

### Todos os jogadores

```text
share_mode = ALL
```

Remove destinatários individuais existentes.

### Selecionar jogadores

Exemplo:

```text
☑ Marcus
☐ Iara
☑ Dante
```

Resultado:

```text
share_mode = SELECTED
```

Os destinatários são persistidos em `campaign_handout_recipients`.

O Narrador pode alterar ou revogar o compartilhamento posteriormente.

---

## 10. Segurança dos Handouts

A interface não é uma barreira de autorização.

Toda solicitação de arquivo deve validar a permissão no servidor.

Um jogador pode acessar quando:

```text
share_mode = ALL
```

ou:

```text
share_mode = SELECTED
AND actor_id IN campaign_handout_recipients
```

O Narrador autorizado pode acessar todos os arquivos da campanha.

A URL do Blob não deve substituir o controle de autorização.

Uploads devem:

- possuir limite máximo configurável;
- não confiar apenas na extensão;
- armazenar `content_type`;
- escapar nomes exibidos;
- impedir path traversal;
- utilizar UUID como identificação interna.

---

## 11. API de Handouts

### Listagem

```http
GET /api/campaigns/{campaignId}/handouts
```

O Narrador recebe a visão administrativa completa.

Jogadores recebem apenas arquivos autorizados.

### Upload

```http
POST /api/campaigns/{campaignId}/handouts
```

Resposta mínima:

```json
{
  "id": "uuid",
  "fileName": "mapa.jpg",
  "shareMode": "PRIVATE"
}
```

### Compartilhamento

```http
PATCH /api/handouts/{handoutId}/share
```

Mesa inteira:

```json
{
  "shareMode": "ALL",
  "recipientActorIds": []
}
```

Selecionados:

```json
{
  "shareMode": "SELECTED",
  "recipientActorIds": ["actor-a", "actor-b"]
}
```

Privado:

```json
{
  "shareMode": "PRIVATE",
  "recipientActorIds": []
}
```

### Exclusão

```http
DELETE /api/handouts/{handoutId}
```

Somente Narrador.

A exclusão deve remover/revogar:

1. registro;
2. destinatários;
3. objeto no Vercel Blob.

A operação deve ser idempotente.

---

## 12. Chat da Mesa

### 12.1 Objetivo

Disponibilizar comunicação textual apenas durante a sessão ativa.

O chat não deve constituir histórico permanente da campanha.

### 12.2 Ciclo de vida

Disponível quando:

```text
session.status = ACTIVE
```

Ao encerrar:

```text
session.status = CLOSED
```

as mensagens devem ser removidas.

Uma nova sessão começa com chat vazio.

---

## 13. Modelo de dados do Chat

### `session_chat_messages`

```text
id
session_id
actor_id
author_name
message
created_at
```

O servidor determina identidade, sessão e horário.

O cliente nunca deve poder escolher arbitrariamente `actor_id`.

---

## 14. API do Chat

### Consultar

```http
GET /api/sessions/{sessionId}/chat
```

Disponível somente para participantes autorizados.

### Enviar

```http
POST /api/sessions/{sessionId}/chat
```

Payload:

```json
{
  "message": "Vou investigar o prédio."
}
```

### Limpeza

Ao encerrar:

```sql
DELETE FROM session_chat_messages
WHERE session_id = :sessionId;
```

Falha na limpeza não deve reabrir a sessão, mas deve ser registrada para nova tentativa.

### Atualização

A primeira versão pode usar polling/SWR:

```text
refreshInterval = 2000–5000 ms
```

Realtime/WebSocket pode ser evolução posterior.

---

## 15. Mensagens de sistema

A arquitetura deve permitir futuramente mensagens:

```text
USER
SYSTEM
ROLL
HANDOUT
```

Exemplos:

```text
Marcus realizou Percepção.
Resultado: 4 sucessos.

O Narrador compartilhou "Relatório policial.pdf".

A sessão foi iniciada.
```

Não são obrigatórias na primeira entrega.

---

## 16. Anotações

A aba Anotações deve reutilizar o sistema existente.

O Narrador deve poder organizar subdivisões próprias.

Exemplos:

```text
Crônica
Segredos
Ganchos
NPCs
Próxima sessão
```

Os nomes não devem ser fixos.

A primeira entrega pode reutilizar o domínio atual de Notes, deixando criação, renomeação e ordenação avançada de categorias para evolução posterior.

---

## 17. NPCs

A aba NPCs deve reutilizar:

```text
NpcSessionPanel
```

Sem navegação para outra página.

---

## 18. Revelações

A aba Revelações deve reutilizar:

```text
SessionReveals
```

O Narrador controla quando informações são liberadas.

---

## 19. Calendário

O acesso rápido Calendário deve reutilizar os componentes existentes:

```text
CampaignTools
DateAvailabilityCalendar
CampaignEventCalendar
```

A abertura ocorre dentro do conteúdo central.

---

## 20. Objetivos

O Hub prevê **Objetivos da Campanha** como atalho.

Como ainda não há domínio específico identificado, nesta entrega:

- não criar dados fictícios;
- não reutilizar Anotações silenciosamente;
- manter o ponto de extensão preparado.

---

## 21. Fichas próximas às câmeras

Cada câmera/jogador associado a personagem deve possuir acesso rápido ao resumo da ficha.

Exemplo:

```text
┌─────────────────┐
│     CÂMERA      │
│                 │
└─────────────────┘
Marcus       📖
```

O acesso utiliza:

```text
/characters/{characterId}/summary
```

e respeita as permissões existentes.

---

## 22. LiveKit

A coluna direita reutiliza a integração existente.

Compartilhamento de tela:

```text
screenShare = false
```

Conteúdo visual deve utilizar:

- Mesa Visual;
- Handouts;
- Revelações.

---

## 23. Layout responsivo

### Desktop

```text
┌──────────────┬─────────────────────────┬───────────────┐
│ Chat         │ Hub / Conteúdo          │ Câmeras       │
│              │                         │               │
│              │ Abas                    │ Participantes │
│              │ Mesa Visual             │               │
│              │ Rolagem / Atalhos       │               │
└──────────────┴─────────────────────────┴───────────────┘
```

### Tablet

```text
Chat | Conteúdo
Câmeras abaixo
```

### Mobile

```text
Abas
Conteúdo
Chat
Câmeras
```

Prioridade mobile:

1. conteúdo;
2. ferramentas;
3. comunicação.

---

## 24. Permissões

### Narrador

Pode:

- iniciar/encerrar sessão;
- utilizar chat;
- acessar todas as mensagens;
- enviar Handouts;
- excluir Handouts;
- compartilhar globalmente;
- compartilhar individualmente;
- revogar acesso;
- acessar fichas autorizadas;
- utilizar pesquisas;
- gerenciar NPCs;
- criar revelações;
- controlar Mesa Visual;
- realizar rolagens públicas ou secretas.

### Jogador

Pode:

- participar do vídeo;
- utilizar chat;
- acessar própria ficha;
- realizar rolagens autorizadas;
- acessar Handouts liberados;
- visualizar Mesa Visual;
- receber revelações.

Não pode:

- acessar pasta Mestre;
- alterar destinatários;
- excluir Handouts;
- visualizar arquivo privado de outro jogador;
- visualizar rolagem secreta;
- controlar ferramentas exclusivas do Narrador.

---

## 25. Observabilidade

Eventos sugeridos:

```text
session.started
session.closed

chat.message.created
chat.cleanup.completed
chat.cleanup.failed

handout.uploaded
handout.shared
handout.access_revoked
handout.deleted
handout.access_denied
```

Não registrar conteúdo integral de mensagens ou arquivos em logs.

---

## 26. Idempotência

Operações críticas devem ser idempotentes quando aplicável:

- upload;
- alteração de compartilhamento;
- exclusão;
- envio de mensagem;
- encerramento da sessão.

Retries de rede não devem duplicar operações.

---

## 27. Critérios de aceite — Hub

- [ ] Narrador possui layout Chat / Centro / Câmeras.
- [ ] Hub é a seção inicial.
- [ ] Abas alteram apenas o conteúdo central.
- [ ] Abas não abrem novas páginas.
- [ ] Chat permanece visível durante troca de abas.
- [ ] Câmeras permanecem visíveis durante troca de abas.
- [ ] Mesa Visual possui espaço próprio.
- [ ] Rolagem rápida reutiliza regras existentes.
- [ ] Existe identificador de rolagem aberta aos jogadores.
- [ ] Acesso rápido possui inicialmente NPCs, Objetivos e Calendário.
- [ ] Cada personagem possui acesso rápido à ficha próximo à câmera.
- [ ] Screen sharing permanece desabilitado.

---

## 28. Critérios de aceite — Handouts

- [ ] Upload utiliza Vercel Blob.
- [ ] Aplicação não restringe artificialmente os tipos de arquivo além dos limites técnicos e de segurança.
- [ ] Arquivo novo inicia privado.
- [ ] Pasta Mestre mostra todos os arquivos.
- [ ] Cada arquivo na pasta Mestre identifica seus destinatários.
- [ ] Pasta Mesa contém arquivos `ALL`.
- [ ] Existe uma pasta lógica por jogador.
- [ ] Pasta do jogador contém arquivos `SELECTED` enviados especificamente a ele.
- [ ] Popup abre após upload.
- [ ] Popup pode ser aberto novamente para arquivo existente.
- [ ] Popup permite Apenas Narrador.
- [ ] Popup permite Todos.
- [ ] Popup permite selecionar jogadores.
- [ ] Compartilhamento pode ser alterado/revogado.
- [ ] Autorização é validada no servidor.
- [ ] Jogador não acessa arquivo privado por URL direta.
- [ ] Exclusão remove/revoga metadados, destinatários e Blob.

---

## 29. Critérios de aceite — Chat

- [ ] Chat funciona somente com sessão ativa.
- [ ] Apenas participantes autorizados acessam o chat.
- [ ] Usuário não pode falsificar remetente.
- [ ] Chat é atualizado durante a sessão.
- [ ] Mensagens são isoladas por sessão.
- [ ] Mensagens são isoladas por campanha.
- [ ] Encerrar sessão remove o histórico.
- [ ] Nova sessão começa com chat vazio.
- [ ] Falha de limpeza é registrada para nova tentativa.

---

## 30. Estratégia de implementação

### Fase 1 — Hub

- consolidar layout aprovado;
- chat / centro / câmeras;
- abas internas;
- rolagem rápida;
- pesquisas;
- NPCs;
- calendário;
- revelações.

### Fase 2 — Handouts

- schema;
- integração Vercel Blob;
- upload;
- autorização;
- estrutura de pastas;
- popup;
- compartilhamento individual;
- exclusão.

### Fase 3 — Chat

- schema temporário;
- APIs;
- feed;
- composer;
- polling;
- limpeza no encerramento.

### Fase 4 — Mesa Visual

- exibição de Handouts;
- sincronização do conteúdo ativo;
- mapas e imagens compartilhados.

### Fase 5 — Refinamentos

- atalhos configuráveis;
- domínio de Objetivos;
- categorias customizadas de notas;
- mensagens de sistema;
- realtime.

---

## 31. Fora do escopo inicial

Não fazem parte desta entrega:

- gravação de chamada;
- gravação de vídeo;
- histórico permanente do chat;
- compartilhamento tradicional de desktop;
- editor colaborativo avançado de mapas;
- armazenamento binário dos Handouts no PostgreSQL;
- chat privado entre jogadores;
- versionamento de Handouts;
- domínio completo de Objetivos.

---

## 32. Resultado esperado

O Modo Sessão deve funcionar como central de condução do Narrador:

```text
CHAT
     ↘
      HUB DA SESSÃO
     ↗
CÂMERAS
```

O conteúdo central alterna internamente entre:

```text
Hub
Mesa Visual
Handouts
Pesquisas
Anotações
NPCs
Revelações
XP
Calendário
```

sem retirar o Narrador do contexto da sessão.
