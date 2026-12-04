# Especificações e decisões

Este arquivo é o índice durável dos requisitos e decisões do projeto. Detalhes executáveis ficam nas SPECs locais em `.codex/specs/`; o plano e o status consolidados ficam em [plan.md](plan.md) e [tasks.md](tasks.md).

## Fonte atual

- Arquitetura de informação e separação front-end/back-end: SPEC detalhada de trabalho em `.codex/specs/arquitetura-informacao/` (cópia local); o escopo e as decisões duráveis ficam resumidos neste arquivo, no plano e nas tasks.
- Índice local de SPECs: `.codex/specs/README.md` (cópia local).
- Mapa de rotas/APIs existente: [documento legado](../codex/ARQUITETURA-INFORMACAO-DEVELOP.md), preservado para compatibilidade durante reconciliação.
- Confiabilidade da suíte de testes: iniciativa local em `.codex/specs/confiabilidade-testes/`; não adicionar fallback em memória ao runtime PostgreSQL para acomodar testes antigos.

## Decisões vigentes

- UI: páginas em `app/**/page.tsx` e componentes em `components/**`.
- Visible and accessible UI labels use Brazilian Portuguese. Keep canonical rule identifiers in request data.
- HTTP: adaptadores Next.js em `app/api/**/route.ts`; manter nesse local.
- Servidor: domínio, autorização e acesso a dados em módulos server-side de `lib/**`.
- Organizar por fatias pequenas e contextos: público, arquivo pessoal, jogador, Narrador, sessão, catálogos, conhecimento e mídia.
- Não mudar rotas, contratos, schema ou permissões em uma extração estrutural sem requisito e validação próprios.
- Jogador e Narrador são visões contextuais determinadas por identidade e vínculo com o recurso, não roles globais.
- Disponibilidade temporária da UI: somente `/create-characters` e fluxos públicos de autenticação permanecem liberados; demais páginas mostram “Em construção”. O gate de disponibilidade também deve bloquear APIs indisponíveis; não substitui autorização por recurso.
- Schema PostgreSQL deve ser preparado pelo fluxo administrativo de deploy, não automaticamente em requisições normais. Leituras de catálogos não sincronizam nem regravam dados de referência.

## Visões de acesso

| Visão | Escopo esperado |
|---|---|
| Público/autenticação | Entrada e fluxos de login |
| Arquivo pessoal | Perfil e personagens próprios ou explicitamente autorizados |
| Jogador | Dados próprios e conteúdo compartilhado; sem segredos do Narrador |
| Narrador | Gestão e dados privados das campanhas de sua propriedade/contexto autorizado |
| Sessão | Estado, comunicação, rolagens e mídia filtrados por participação e visibilidade |
| Catálogo/conhecimento/mídia | Regras, notas e arquivos conforme policy, propriedade e vínculo |

As verificações são server-side. Jogador e Narrador são contextos de acesso por vínculo, não roles globais. Confirmar cada endpoint durante o inventário antes de mover lógica.

Se a revalidação do snapshot de sessão falhar, descartar a projeção anterior e mostrar um alerta acessível para Narrador e jogador. Nunca manter fichas, sala ou ferramentas da sessão na tela após a falha.

O Hub do jogador permite escolher uma sessão da mesa para consultar suas notas autorizadas e revelações. O servidor continua responsável por filtrar sessões e conteúdo; a interface não concede acesso pelo ID selecionado.

## Arquivo histórico

O resumo do personagem leva atributos e habilidades ao painel de rolagem existente com o traço selecionado. O servidor calcula os dados e aplica as permissões.

`codex/specs/` contém documentos importados, rascunhos e registros de ciclos anteriores. Não iniciar SPEC nova nessa árvore. Reconciliar conteúdos em tarefas próprias e preservar o histórico.

## Security hardening (approved)
- Keep unavailable feature code. Deny access to unavailable API operations by default; allow only verified character creation and authentication dependencies.
- Keep campaign membership independent of character deletion. Only the campaign Narrator can revoke membership explicitly.
- Run schema migrations through administrative deployment, not a public HTTP endpoint.
- Permit local authentication bypass only with an explicitly isolated development database.
- Use explicit writable field and response field allowlists. Preserve server-owned progression and Narrator secrets.
- SEC-003 remains outside the approved scope.
