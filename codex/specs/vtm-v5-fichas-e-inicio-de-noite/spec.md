# SPEC — Fichas V5 e início de noite

**Projeto:** Meus Vampiros
**Data:** 12/10/2026
**Status:** Implementação parcial em dev com banco em memória; pacote completo ainda pendente. Consulte [resumo consolidado](../resumo-implementacao.md).
**Origem:** [Backlog 12102026](../../backlog/12102026).

## Objetivo e documentos

Consolidar os cinco P0 do backlog: especialidades, clãs, aplicação completa de tipos de predação, recursos editáveis no resumo e Awake. Reutilizar os domínios existentes e completar suas lacunas, sem declarar funcionalidade pronta apenas porque um seletor ou campo existe.

- [Requisitos](requirements.md): histórias, regras e critérios de aceite.
- [Design](design.md): arquitetura, dados, APIs, segurança e testes.
- [Tarefas](tasks.md): dependências, preparação obrigatória do banco e etapas de execução.
- [Verificação de itens e XP](verification-items-xp.md): diagnóstico separado solicitado em paralelo; não equivale a implementação de correções.

## Dependências

- `../vtm-v5-character-rules/`: regras de criação, normalização, validação e atributos secundários.
- `../vtm-v5-predator-type/`: catálogo, escolhas, habilitação por fonte e projeções públicas/privadas.
- `../character/awake.md`: especificação detalhada de novas noites e torpor.
- `../character/`: personagens independentes e permissões de campanha.
- `../game-upgrade/spec.md`: motor de rolagens no servidor e adaptador de dados.
- `../vtm-v5-cla/referencia-clas-vtm-v5.md`: referência agora disponível; catálogo/aplicação completa e conferência das fontes ainda pendentes. Não inventar regras/exceções.

As regras mecânicas são requisitos transcritos do backlog e das specs fornecidas. A conferência com as fontes oficiais e respectivas versões é tarefa obrigatória antes de codificar os módulos afetados; esta entrega não afirma ter consultado o livro original.

## Estado e bloqueios

Atualização de 13/10/2026: implementação parcial entregue em memória; preparação inicial já registrada; auditoria recente zerada; referência de clãs localizada. PostgreSQL operacional está no backlog e QA visual é desejável/não bloqueante. Os parágrafos abaixo preservam o planejamento original, não substituem o estado atual do [resumo consolidado](../resumo-implementacao.md) e das revisões recentes.

Nenhum reset, alteração de schema, seed ou mudança em código de aplicação é necessário para criar esta spec. A preparação do banco ocorrerá uma única vez ao iniciar sua implementação, depois da confirmação do ambiente descartável.

A conclusão futura depende da resolução dos achados críticos/altos de segurança, da referência de clãs e das decisões essenciais de permissão, torpor e estado de sessão. Os achados de itens/XP serão registrados no relatório separado e deverão ser corrigidos antes de confiar nesses fluxos como dependências de progressão.
