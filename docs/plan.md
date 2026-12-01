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

## Ordem de seleção

1. Arquivo pessoal e ficha própria.
2. Lista/portal de jogador e conteúdo filtrado.
3. Gestão de campanha pelo Narrador.
4. Sessão e eventos em tempo real.
5. Catálogos, anotações e mídia contextual.

Não extrair código antes de identificar guards, callers, testes e dados do fluxo. Manter páginas e adaptadores no local exigido pelo Next.js instalado.
