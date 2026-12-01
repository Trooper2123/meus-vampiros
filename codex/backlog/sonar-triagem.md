# Triagem do Sonar — 14/10/2026

## Segunda rodada — 00:48 BRT
Export ainda lista 227 achados e ocorrências em trechos já modificados; não tratar como comprovação de regressão nem de novo scan. Refatorada rota de override: parser tipado separado da criação/revogação, preservando códigos 400/401/403/404/409, restrição de regras, revisão e ledger. Novos testes de entradas malformadas, regra não autorizada e revogação inexistente; casos existentes de duplicata/criação/revogação/autorizações mantidos.

S6551: helper textual reutilizado nos dois resumos da ficha e no aviso de predação legado, sem executar toString de objetos; nomes/números válidos preservados. S2681: reducer do calendário expandido em escopos claros, dependência useMemo estabilizada para data.entries. Não declarada resolução integral do S3776 ou redução da contagem sem nova análise Sonar.

Entrada: sonar-issues.json, export com 227 achados. Não equivale a 227 vulnerabilidades; CRITICAL em S3776 é classificação de complexidade/manutenção. Linhas referem-se ao snapshot exportado, não necessariamente ao código atual.

## Corrigido nesta rodada
- S6551: normalização de nomes de disciplinas, convicções, clã, predação e listas de vantagens/defeitos não converte objetos em `[object Object]`. Helper compartilhado aceita apenas texto/número finito, com testes de entradas maliciosas e valores válidos. Política aplicada aos caminhos de predação na API e serviços.
- S2681: indentação da edição de ficha e expansão de instruções em edição de nome, erro de especialidade e despertar deixam explícito o escopo real. Preservadas condições e validações.
- S2871: ordenação numérica explícita da distribuição de disciplinas.
- S6671: rejeições do carregamento de calendários carregam Error.
- S9011: botão de override declara type submit.

## Avaliado, sem correção mecânica
- S6819: role status é válido para anúncios; substituir blocos inteiros por output ou grupos por fieldset indiscriminadamente pode alterar layout/semântica. Modais requerem QA de foco/teclado antes da conversão para dialog, não substituição textual.
- S7503: manter async de generateLiveKitToken preserva erros como Promise rejeitada; callers esperam Promise. Não remover contrato por contagem de await.
- S9382: awaits sequenciais em transações/ledger não devem ser paralelizados sem garantir atomicidade, ordenação e idempotência.
- S1313: allowedDevOrigins contém IP de desenvolvimento, não credencial. Exige confirmação de propriedade/necessidade do endereço; não prova exposição em produção. Não ampliada lista nem removida configuração do usuário.
- S6759/S7718/S7723/S7772/S6582/S1940/S4323/S4782/S7744: estilo/tipos; adiar mudanças cosméticas dispersas.

## Pendências
- S3776 (21), S3358 (25), S2004/S4624: refatorar por fluxo, preservando autorização, validação e transações; não extrair wrappers apenas para pontuação. Validar contagem com novo scan após mudanças.
- S6479: trocar índices por identificadores persistentes com revisão do ciclo de edição e fixtures; não gerar chaves aleatórias durante render.
- S6853: revisar labels contra DOM renderizado e associar controles explicitamente quando necessário. Export contém labels com texto dinâmico; não confirmar erro sem reprodução.
- S9383/S3735/S9382 restantes e demais S6551/S2681: nova rodada orientada por callers/testes.

Nenhum novo scan Sonar executado; não declarar relatório zerado. QA visual/responsividade e integrações SQL/LiveKit reais não executadas nesta manutenção. Export original preservado.
