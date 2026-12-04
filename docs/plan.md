# Plano incremental

## Objetivo ativo

Organizar a arquitetura de informação e reduzir o acoplamento entre UI e back-end sem quebrar rotas, contratos ou autorização. A SPEC detalhada de trabalho fica localmente em `.codex/specs/arquitetura-informacao/design.md`; os objetivos e incrementos duráveis estão neste plano e em `docs/specs.md`.

## Incrementos

| Ordem | Incremento | Resultado verificável | Estado |
|---|---|---|---|
| 0 | Consolidar índices e localizar documentação duplicada | Uma fonte canônica; histórico preservado | completed |
| 1 | Gate temporário de disponibilidade da UI | Criação de ficha liberada; outras páginas mostram “Em construção”; APIs mantêm guards | in_progress |
| 2 | Inventariar um fluxo vertical e seus controles de acesso | Mapa UI → API → serviço → persistência revisado | pending |
| 3 | Definir fronteiras front/back para esse fluxo | Arquivos, callers, dependências e compatibilidade registrados | pending |
| 4 | Extrair uma fatia pequena sem mudar contratos | Testes focados e dependências por camada verificadas | pending |
| 5 | Repetir a extração por contexto de acesso | Próxima fatia inicia após validação da anterior | pending |
| 6 | Revisar segurança, tipos, lint, build e documentação | Evidências registradas antes da conclusão | pending |
| 7 | Corrigir achados da auditoria ponytail | Escritas atômicas, schema fora de requisições normais, leitura sem seed e checks gerais em PR | completed |

## Incremento de confiabilidade dos testes

| Ordem | Incremento | Resultado verificável | Estado |
|---|---|---|---|
| 1 | Agrupar falhas e registrar baseline | 139 falhas reproduzidas em 146 arquivos; causas isoladas por grupo | completed |
| 2 | Reconciliar o schema PostgreSQL de Coteries/Projects | Migração aditiva e idempotente; testes isolados aprovados | completed |
| 3 | Migrate legacy suites and isolate test environment variables | Tests use local isolated PostgreSQL; stubs do not leak; slow PostgreSQL cases have validated local timeouts | completed |
| 4 | Corrigir bugs compartilhados de runtime | Entrada validada, alertas de falha acessíveis e SQL parametrizado; callers cobertos | in_progress |
| 5 | Review UI expectations and behavior | Current requirements preserved; players can select session history; stale expectations identified by SPEC; accessible labels use Brazilian Portuguese | completed |
| 6 | Run final checks | Full test suite and TypeScript check passed; lint, build, dependency, and security checks remain to record | in_progress |

## Ordem de seleção

1. Arquivo pessoal e ficha própria.
2. Lista/portal de jogador e conteúdo filtrado.
3. Gestão de campanha pelo Narrador.
4. Sessão e eventos em tempo real.
5. Catálogos, anotações e mídia contextual.

Não extrair código antes de identificar guards, callers, testes e dados do fluxo. Manter páginas e adaptadores no local exigido pelo Next.js instalado.

## Approved security increment
1. Inventory character creation dependencies and implement a default-deny availability gate.
2. Verify membership lifecycle and explicit Narrator revocation.
3. Move migration execution to administrative deployment and isolate local authentication bypass.
4. Reconcile character input and output allowlists.
5. Run focused access tests, full tests, type checks, lint, build and dependency audit before merge.
