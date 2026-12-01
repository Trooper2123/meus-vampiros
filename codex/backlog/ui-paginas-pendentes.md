# Páginas que precisam de atualização de UI

Referência: `SPEC-UI-009-padronizacao-visual-meus-vampiros.md` e `SPEC-CHAR-008-dossie-rolagens-v5.md`.

## Prioridade alta

- **Personagens** — `/characters`: consolidar os cards e preservar dados e ações por tipo. Nomes longos já podem quebrar linha; ainda falta revisar campos e ações de NPCs e carniçais.
- **Dossiê e ficha** — `/characters/[id]` e `/characters/[id]/summary`: navegação lateral adicionada e sem `sticky`; faltam seções previstas na CHAR-008, incluindo relações, inventário, história e área do Narrador.
- **Criar e editar** — `/create-characters` e `/characters/[id]/edit`: alinhar cabeçalho, etapas e feedback ao padrão, preservando regras e validações existentes.
- **NPCs e carniçais** — `/npcs`, `/npcs/[id]` e `/campaigns/[id]/npcs/new`: aproximar lista, detalhe e criação do padrão visual dos personagens sem remover controles próprios.

## Prioridade seguinte

- **Campanhas** — `/campaigns`, `/campaigns/new` e `/campaigns/[id]`: padronizar cabeçalho, navegação contextual, participantes, histórico e configurações.
- **Modo Sessão** — `/campaigns/[id]/session`: organizar vídeo, NPCs, rolagens, recursos e revelações sem esconder ações ou permissões.
- **Evolução e narrativa** — `/characters/[id]/evolution` e `/characters/[id]/narrative`: revisar XP, Disciplinas, especialidades, relações e mídias.
- **Anotações** — `/notes`: revisar filtros, estados vazios, anexos e ações em telas estreitas.
- **Catálogos** — `/master/catalogo` e `/master/vantagens-defeitos`: uniformizar busca, filtros, fontes e detalhes.

## Rotas não identificadas como páginas próprias

Dashboard, configurações, inventário e histórico/XP não aparecem como páginas próprias no roteamento atual. Parte desse conteúdo está embutida em campanhas, fichas e no Modo Sessão; não criar novas rotas sem escopo aprovado.

## Observações

- Muitas páginas já usam `ArchiveHeader` e `.archive-content`; a pendência principal é consistência e cobertura funcional, não criar um shell novo por página.
- Os critérios de acessibilidade, responsividade e regressão precisam ser verificados por viewport e por tipo de personagem.
