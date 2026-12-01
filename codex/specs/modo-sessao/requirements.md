# Requisitos: P1 — Modo Sessão

## 1. Contexto

Fonte: `../../backlog/backlog-mestre.md`, DEC-002 e P1: interface central de partida, rolagens integradas à videochamada, atualização ao vivo de Fome/Vitalidade/Força de Vontade e ferramentas contextuais do Narrador. A implementação está em andamento; a validação global segue bloqueada conforme `tasks.md`.

Reutilizar LiveKit, comandos de rolagens/recursos/XP, Awake e painéis existentes. Evoluir sem duplicar requisitos de `../campaign-calendar-and-livekit/`, `../vtm-v5-fichas-e-inicio-de-noite/` e P2 `../sistema-anotacoes/`.

## 2. Objetivos

- Uma tela por sessão de partida reúne sala, fichas autorizadas, recursos, rolagens e controles do Narrador.
- Estado canônico calculado no servidor, com revisão/idempotência e atualização nos clientes autorizados.
- Separar sessão real de partida, noite narrativa e sala de videochamada; mudanças não revelam segredos.

## 3. Fora do escopo

Editor de notas novo, combate/cura/reroll avançados, novo SDK de vídeo, gravação, matchmaking e chat livre. QA manual de navegador é posterior/desejável; segurança e testes automatizados são obrigatórios.

## 4. Histórias e critérios de aceitação

### US-001 — Sessão central
Narrador atual inicia/encerra sessão de sua mesa; jogador participante atual entra e usa ficha própria APPROVED. Não associar fichas de outra mesa/usuário. Somente uma sessão ativa por mesa no MVP, start/close idempotentes. Sala opcional: falha/configuração ausente de vídeo não impede recursos/rolagens. Sessão tem UUID próprio e pode referenciar várias noites; noite não é automaticamente encerrada com desconexão de vídeo.

### US-002 — Rolagens na chamada
Jogador rola somente ficha autorizada e envia parâmetros, nunca dados/resultados finais. Servidor reutiliza motor V5, especialidade autorizada, dados de Fome e ledger. Painel junto da sala mostra resultados legíveis; rolagem secreta/modificadores ocultos só chegam aos destinatários autorizados. Retry não duplica registro; parâmetros maliciosos são rejeitados.

### US-003 — Recursos ao vivo
Alterações usam comandos existentes e revisão esperada, sem salvar toda a ficha. Servidor calcula máximos/danos e preserva recursos gastos. Humanidade/manchas e campos exclusivos continuam restritos ao Narrador. Clientes autorizados convergem para mesma revisão; conflito informa erro e relê estado, nunca sobrescreve silenciosamente.

### US-004 — Ferramentas contextuais
Narrador vê apenas ferramentas da mesa atual: Awake, recursos/NPCs permitidos, XP com motivo e notas P2 autorizadas. Jogador não recebe ficha/painel privado, segredos, riscos narrativos ou conteúdos de notas pessoais alheias. Iniciar noite reutiliza Awake e não exige reiniciar sessão de partida.

### US-005 — Entrada, saída e reconexão
Autenticação/participação/gestão são reavaliadas em APIs, tokens e canal de atualização. Usuário removido não recebe novos eventos nem tokens. Reconexão refaz snapshot autorizado e usa sequência/revisão para ignorar duplicatas; não confiar em evento emitido pelo cliente. Logout/troca de perfil descarta caches/sala/canal privados.

## 5. Regras de negócio

- Sessão pertence a uma mesa; vínculo de personagem/noite deve ser da mesma mesa e autorizado. Somente Narrador atual inicia/encerra.
- Comandos de sessão precisam de UUID/revisão/chave, limites de entrada e autoria de servidor. Nenhuma operação deriva privilégio de role global isolada.
- Atualização realtime usa invalidação/projeção autorizada e nunca transmite estado bruto de ficha, notas, segredos ou resultados exclusivos a canal público.
- Sessões devem sobreviver a reinícios e instâncias serverless por meio do PostgreSQL. Sem DATABASE_URL ou schema migrado, a aplicação deve falhar com erro controlado, sem fallback silencioso para memória.

## 6. Não funcionais e preparação

UI PT-BR/tokens e acessível (labels/teclado/foco/status/conflito); mobile mantém ações úteis sem exigir vídeo. Testes 401/403, IDOR, escalada, replay, revogação, isolamento de mesas/canais e vazamento. Auditoria/scan/tsc/lint/build e revisão pré-commit obrigatórios; vulnerabilidades críticas/altas bloqueiam entrega.

Não limpar dados persistentes. A migração aditiva foi aplicada apenas ao schema local isolado `meus_vampiros_test`; produção/Vercel não foi alterada. QA manual de navegador e sala LiveKit real seguem pendentes.

## 7. Decisões propostas

MVP com sala LiveKit existente e PostgreSQL como fonte canônica da sessão. Atualização da tela via consultas periódicas autenticadas, compatíveis com funções serverless da Vercel; LiveKit permanece somente como transporte de áudio/vídeo. Sessão real separada de `chronicle_nights`, permitindo vínculo explícito com noite.
