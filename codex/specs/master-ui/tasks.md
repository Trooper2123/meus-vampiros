# Tasks — SPEC-SESSION-010 Hub, Handouts e Chat

Status geral: `in_progress`. Documento local; não incluir no commit.

## Persistência e segurança

- **Destino de teste:** schema PostgreSQL isolado `meus_vampiros_test`, somente após confirmar por conexão somente leitura o database/schema de destino. Não usar `.env` nem banco de produção/homologação.
- **Migração:** aditiva, criando `session_chat_messages`, `campaign_handouts`, `campaign_handout_recipients` e `session_shared_visuals`, com chaves estrangeiras, limites e índices; nenhuma tabela ou dado existente será alterado.
- **Rollback:** desligar as novas rotas/abas e manter as tabelas/dados intactos. Remover as tabelas somente após exportação e autorização específica; não executar rollback destrutivo automaticamente.
- **Blob:** handouts privados exigem Vercel Blob store com acesso privado. A aplicação falha fechada se o store/token não aceitar a operação; nenhuma URL pública será usada para autorização.

## Fases

- [x] **010-1 — Hub e projeção de participantes:** hub, abas internas, câmeras, acesso a fichas e operações do Narrador já existem; placeholders de chat/handouts/mesa visual ficam nas tarefas seguintes.
- [x] **010-2 — Chat efêmero:** mensagens autenticadas em sessões ativas, autoria definida no servidor, polling, idempotência e limpeza repetível ao encerrar.
- [ ] **010-3 — Handouts privados:** integrar o fluxo de upload na UI, usar o pathname autorizado, modelar as pastas e abrir o popup após upload.
- [ ] **010-4 — Mesa visual:** integrar a seleção/exibição de handouts compartilhados com toda a mesa na UI atual.
- [ ] **010-5 — Segurança e validação:** repetir testes PostgreSQL, TypeScript, lint, auditoria e revisão de autorização após concluir a integração.

## Estado após implementação

- O modo sessão já possui PostgreSQL para sessões, painéis de NPC/revelações/notas, rolagens e LiveKit; o hub e abas existem.
- A migração foi aplicada automaticamente pelo setup somente ao PostgreSQL local com `search_path=meus_vampiros_test`; nenhuma migração foi aplicada a produção ou homologação.
- Validações anteriores cobrem o backend, mas não exercitam o componente de upload com pathname/diálogo nem a UI atual do Hub; repetir após os ajustes.
- O upload Blob ainda precisa de teste de integração após corrigir o pathname enviado pelo cliente.
- QA visual manual/responsivo ainda não executado; registrado em `codex/backlog/qa-visual-responsividade.md`.
- Rollback: desabilitar as abas/rotas; preservar tabelas e dados. Não remover tabelas automaticamente.
