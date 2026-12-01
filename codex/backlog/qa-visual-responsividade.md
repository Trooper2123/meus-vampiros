# QA visual, acessibilidade e responsividade

Status: pending — desejável, não obrigatório para o commit atual, por decisão do usuário em 13/10/2026.

Escopo futuro: painéis Awake, especialidades, recursos, rolagens e formulário.

- Refatoração do formulário (15/10/2026): revisar cinco etapas extraídas, troca de abas, foco/teclado e layouts; hashes SSR não substituem QA no navegador. Ainda não executado.

- NPCs da mesa (14/10/2026): validar formulário de criação na gestão, teclado/foco, erros e navegação ao editor em 390/768/1280 px; QA manual ainda não executado.

- Verificar fluxo autenticado por perfil, sucesso, erros, conflitos e retries.
- Inspecionar resoluções 390/768/1280 px, overflow, legibilidade e áreas de toque.
- Testar teclado, ordem/foco, leitor de tela, labels, mensagens e contraste.
- Registrar evidências e corrigir regressões encontradas.

QA não executado nesta entrega; build e testes Node não são equivalentes. O adiamento não dispensa testes de segurança/autorização, tipos, lint, build ou correção de vulnerabilidades críticas/altas conhecidas.

- Modo Sessão / SPEC-SESSION-010 (01/11/2026): verificar handouts/chat/Mesa Visual em 390/768/1280 px, incluindo diálogo de compartilhamento, foco/teclado, leitores de tela, overflow e estados de upload/erro; não executado nesta entrega.
