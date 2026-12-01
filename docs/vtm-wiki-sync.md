# VTM Wiki — POC de acesso

Origem: [VTM Wiki](https://vtm.paradoxwikis.com/VTM_Wiki). A página principal e o endpoint MediaWiki são endereços distintos.

## Executar

```sh
npm run wiki:poc
npm run test:wiki
```

Requer Node.js compatível com o projeto e acesso HTTPS à wiki. Não requer banco, login do app ou arquivos `.env`; somente a variável de ambiente `VTM_WIKI_API_BASE_URL` é lida, quando definida no processo. Os testes usam configuração isolada, sem o setup PostgreSQL da suíte geral.

O endpoint candidato padrão é `https://vtm.paradoxwikis.com/api.php`. A configuração aceita apenas HTTPS no host exato `vtm.paradoxwikis.com`, caminho `/api.php` ou `/w/api.php`, sem credenciais, porta alternativa, parâmetros ou fragmentos. O caminho `/w/api.php` é apenas alternativa de configuração; sua disponibilidade não foi comprovada. Não usar a URL da página `VTM_Wiki` como endpoint de API.

## O que a POC verifica

- `siteinfo` e presença de metadados de direitos, sem interpretar isso como permissão de reutilização.
- Uma alteração recente, sua continuação e os IDs/timestamps de revisão da página descoberta.
- No máximo quatro GETs sequenciais, com intervalo de **15 segundos**, conforme o `Crawl-delay` observado em [robots.txt](https://vtm.paradoxwikis.com/robots.txt), timeout de dez segundos e limite de 1 MiB por resposta, inclusive durante a leitura do corpo. Rever a política antes de ampliar a integração; não executar instâncias concorrentes da POC.
- Redirecionamentos são recusados. Bloqueios HTTP, HTML, avisos da API e formatos inesperados interrompem a execução, sem retry, cookies ou exposição de respostas brutas.

Não solicita conteúdo de revisões, não importa regras e não modifica catálogos, personagens, schema ou seeds. Não cria rotas, interface administrativa, publicação ou cron. A aplicação continua lendo seus catálogos existentes.

O JSON do diagnóstico distingue `technicalStatus` de `status`. Mesmo com `technicalStatus: PASSED`, o resultado geral permanece `BLOCKED`, `licenseStatus: UNVERIFIED` e `publicationAllowed: false`. O código de saída **1 é intencional**: a POC não libera ingestão nem publicação.

## Evidência e próximos gates

Em 26/10/2026 às 22:33 BRT, a POC Node confirmou `siteinfo`, `recentchanges`, continuação e revisões no endpoint padrão, com página 2200/revisão 13621. Isso comprova somente essas consultas naquele momento; não comprova disponibilidade futura, limites operacionais, permissão de reutilização ou cobertura V5 dos três domínios.

Às 22:42 BRT, a POC confirmou novamente esses quatro checks após adotar o intervalo de 15 segundos. Os 32 testes isolados passaram; o Vitest saiu com código zero, mas avisou timeout ao encerrar dois servidores Vite. Esse alerta de teardown foi registrado como limitação do runner, sem alegar regressão global validada.

A ferramenta de navegação retornou 401 para a página principal; isso não foi reproduzido pela POC Node da API. Registrar falhas por ferramenta e contexto, sem confundir bloqueio de navegação com indisponibilidade da API.

Uma consulta separada de metadados identificou a página principal como ID 32 e seus links para [Disciplines](https://vtm.paradoxwikis.com/Disciplines), [Advantages and Flaws](https://vtm.paradoxwikis.com/Advantages_and_Flaws) e [Clans](https://vtm.paradoxwikis.com/Clans). São índices descobertos a partir da origem informada, não nomes assumidos pelo parser. Ainda não houve validação de edição, fonte ou licença de cada entrada.

`siteinfo.rightsinfo` informou o rótulo `Attribution-ShareAlike 3.0` e o endereço [Central:Copyrights](https://central.paradoxwikis.com/Central:Copyrights). A política central (revisão 287), consultada via Node, associa contribuições editoriais a atribuição/compartilhamento pela mesma licença e ressalva materiais e arquivos com direitos próprios. O leitor web retornou 401; a consulta HTTP Node retornou 200. Essa política não comprova a licença de cada texto de regra, imagem ou material de terceiros. A licença da ingestão permanece sem validação.

Antes de ingerir conteúdo: verificar termos/robots e licença por página, confirmar índices/categorias de poderes, vantagens/defeitos e clãs V5, revisar fontes oficiais e definir administrador global. O papel de Narrador de uma mesa não concede administração do catálogo global.

Antes de persistir: auditar as tabelas existentes `discipline_catalog`, `clan_disciplines`, `skill_catalog` e `discipline_research_catalog`; validar destino local isolado, migração/rollback e autorização específica. Não executar a suíte PostgreSQL, migrações ou seeds para esta POC.

Se acesso ou direitos não forem comprovados, manter importação editorial manual pelos catálogos curados existentes, registrando fontes e links, sem copiar textos protegidos nem atualizar fichas automaticamente.

Planejamento local: `.codex/specs/vtm-wiki-catalog-sync/`. A SPEC integral permanece incompleta enquanto esses gates estiverem pendentes.

## Teste pontual com Axios

Executado a pedido do usuário com `action=query`, `prop=revisions`, `titles=Ventrue`, `rvprop=content`, `rvslots=*`, `format=json` e `origin=*`. Axios foi instalado apenas em `tmp/wiki-axios-probe`, sem alteração das dependências do aplicativo. User-Agent identifica o projeto pelo repositório, sem e-mail fictício. Redirecionamentos não foram seguidos; corpo limitado a 1 MiB, timeout de 10s e intervalo de 15s entre consultas.

| Endereço | Resultado observado |
|---|---|
| `https://paradoxwikis.com` | HTTP 301, HTML, redireciona para `https://wikis.paradoxplaza.com/`; não retornou query MediaWiki. |
| `https://vtm.paradoxwikis.com/api.php` | HTTP 200, JSON MediaWiki, página Ventrue ID 259, revisão com conteúdo presente (17.571 bytes de texto UTF-8). |

Esse teste separado solicitou o conteúdo da revisão somente para confirmar a resposta. O texto não foi impresso, salvo como fixture nem incorporado ao catálogo. Isso não altera a POC principal apenas de metadados nem libera ingestão/publicação. Para usar o exemplo com Axios, trocar somente o endereço base pelo endpoint `https://vtm.paradoxwikis.com/api.php`; `https://vtm.paradoxwikis.com/VTM_Wiki` continua sendo a página principal.

Referências: [MediaWiki Action API](https://www.mediawiki.org/wiki/API:Main_page), [etiqueta da API](https://www.mediawiki.org/wiki/API:Etiquette). A documentação do MediaWiki não substitui os termos da Paradox/VTM Wiki.
