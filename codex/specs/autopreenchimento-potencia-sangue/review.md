# Revisão de cálculos — CORE_V5 0–5

## Dispensa em fichas sem mesa — 2026-10-13 22:40 BRT
Revisão focada conforme pre-commit-review: decisão no servidor pelo vínculo persistido, sem ampliação de acesso de terceiros nem rolagens secretas. Validação de habilidades, concessões e XP preservada, retry sem cobrança duplicada. Mesas continuam exigindo Narrador. SQL parametrizado deriva vínculo no INSERT; integração SQL não executada. Sem novos segredos/credenciais na alteração. 591 testes/46 arquivos, tsc e build aprovados; lint sem erros/4 avisos anteriores, audit sem vulnerabilidades. Changelog atualizado; demais mudanças pré-existentes não aprovadas por esta revisão. QA manual e fluxo de entrada na mesa posteriores; sem migração de registros antigos.

## Complemento — resumo preenchido
Apresentação filtra nomes vazios, whitespace, tipos inválidos e placeholders, preservando conteúdo original e todos os registros no editor. Campos textuais opcionais e seções vazias não aparecem; zero válido de recursos e ausência informativa de benefício calculado não são tratados como rascunho vazio. Nenhuma mudança em APIs, autorização, cálculos ou persistência. Testes cobrem coleção vazia/mista, notas, poderes, cabeçalho, imutabilidade e tipos inválidos. 584 testes/46 arquivos, tipos/lint/build aprovados (4 avisos anteriores), audit sem vulnerabilidades; scan/diff sem achados novos. QA manual posterior, sem bloqueio de segurança relacionado.

## Complemento — chaves do relatório
Reprodução de domínio confirma dois erros DISCIPLINE_POWER_REQUIRED/field disciplines com mensagens diferentes; índice diferencia keys de itens sem estado nas listas de erros/avisos, sem deduplicar ou mudar contrato. 24 testes específicos, assert sobre os dois maps do JSX, tipos/lint aprovados. Sem mudanças em autorização/dados; QA manual/build não repetidos. Sem achados de segurança relacionados.

## Complemento — edição de poderes concedidos
Causa reproduzida pelo modelo: array powers vazio não recebe alterações via map do editor. Carregamento passa a inicializar slots independentes pelo nível, preservando conteúdo existente mesmo além do nível. Sem mudanças de permissões, pontos, regras ou aplicação de concessões; nenhum poder escolhido pelo sistema. Testes cobrem níveis 1–5, edição de campos e preservação. 569 testes/45 arquivos, tipos/lint/build aprovados (4 avisos anteriores), auditoria sem vulnerabilidades. QA manual posterior; sem novos bloqueios de segurança relacionados.

## Complemento — contagem inclusiva de vantagens/defeitos
Decisão do usuário: somar concessões confirmadas ao preenchimento. Removidos descontos tanto da UI quanto do normalizador utilizado pelo validador; metadados de origem/reversão permanecem intactos, mas não mascaram excesso. Testes verificam mínimo de defeitos alcançado por concessões e limite Ancilla excedido mesmo com metadados forjados. Limites/autorizações não ampliados, nenhum ponto/dado apagado. 563 testes/45 arquivos, tipos/lint/build aprovados (4 avisos anteriores), audit sem vulnerabilidades. QA manual posterior; sem bloqueios de segurança relacionados ou commit solicitado.

## Complemento — feedback de concessão
Legenda manual usa token vermelho existente. Feedback após resposta canônica exibe habilidade/nome/XP/status junto ao botão, destaca a linha afetada e diferencia PENDING/APPROVED. Não transforma especialidade em aumento de habilidade, não ignora aprovação e mantém revisão/retry/autorização do servidor. Testes de renderização cobrem os dois estados; teste manual do clique no navegador posterior. Suíte 561 testes/45 arquivos e TypeScript/lint aprovados (4 avisos anteriores); build/audit registrados no changelog ao terminar. Nenhum segredo/dependência/endpoint novo, sem bloqueios de segurança relacionados.

## Complemento — organização de disciplinas
Ordenação atua em cópia da lista, preservando todos os campos/poderes/notas preenchidos e priorizando IDs de concessões públicas. Não gera concessões, não muda permissões/validações mecânicas nem redefine perfis. Limite existente de sete mantido, sem apagar listas antigas acima dele. Testes cobrem ordem, imutabilidade, linhas incompletas com notas, limite e instruções dos sete perfis. 19 testes específicos; suíte 559 testes/45 arquivos, tipos/lint/build aprovados, 4 avisos anteriores. Sem bloqueios de segurança relacionados; QA manual posterior.

## Complemento — origem de pontos
Projeção pública creationGrants deriva exclusivamente do gameState autorizado; não exporta estado privado/baseDots nem aceita metadata de origem do cliente como verdade. Testes validam owner/terceiros, cópia isolada, IDs/tipos e distinção manual/automático; comandos canônicos mantêm validação dos pontos concedidos. Nova apresentação azul tem legenda e rótulos acessíveis, mantendo aprovação de especialidades e escolha manual de poderes. Callback utiliza ID salvo para revalidar primeira criação. 548 testes/44 arquivos, tipos/build/lint aprovados (4 avisos anteriores), auditoria sem vulnerabilidades. Sem achados críticos/altos relacionados; QA visual posterior, sem commit solicitado.

Escopo: recorte de cálculo/projeção solicitado, não conclusão do sistema mecânico completo. Tabela recebida do backlog, sem alegar validação independente dos livros.

## Segurança e integridade
- API exige autenticação, UUID e proprietário/Narrador atual, com erro genérico inesperado e cache privado/no-store. Fichas humanas/retentores não recebem efeitos vampíricos.
- Servidor usa Potência armazenada; criação/edição rejeitam derivados forjados e níveis não inteiros/fora de 0–10. Reenvio idêntico de campos legados não os torna fonte do cálculo. UI remove derivados do payload.
- Cálculo sem mutação: nenhum evento de Rouse, cura, alimentação, dano ou consumo. Edição de Potência continua via comando autorizado/revisado/auditado, conservando Fome/dano; testes cobrem rejeição sem efeito parcial.
- Catálogo único compartilhado com prévia pública, sem dependências/segredos novos. Cada nível 0–5 tem teste; níveis ausentes/Companion não usam fallback inventado.

## Evidências
Preparação isolada aprovada pelo script vigente, 8 fichas/3 mesas e integridade OK; sem reset externo. 23 testes específicos; suíte 544 testes/43 arquivos. TypeScript/build aprovados, lint sem erros (4 avisos anteriores), diff-check/scan sem achados. Auditoria registrada no changelog após conclusão.

## Limites
Modificadores por categoria, perfis de campanha, validação refinada de limites de geração, ações de Surto/Disciplina/Rouse/cura/alimentação e interpretação contextual de clã continuam pendentes. QA manual/SQL não verificados. Não considerar toda a SPEC concluída nem alegar suporte a Potência 6–10. Sem achados críticos/altos no recorte entregue; sem commit solicitado.
