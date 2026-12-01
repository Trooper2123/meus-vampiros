# Design e segurança

PDF: 1 tokens; 2 acesso; 3 criação; 4 notas; 5 entrada; 6/8/14 personagens; 7 ficha; 9/12 gestão; 10 mesas; 11 notas modal; 13 criar mesa; 15 convite modal; 16 NPC.

Reutilizar componentes e APIs, dialog nativo e details/summary. Autorização de NPC no servidor antes de renderizar. Nunca incorporar notas privadas aos resumos. Nenhuma mudança em Auth0, SQL ou regras de XP/rolagem.

Validar SSR, regressão das rotas, concessões e notas, tipos/lint e QA visual nas rotas reais. PDF contém dados fictícios que não devem virar seeds. Preparação isolada via Vitest, sem banco externo.
