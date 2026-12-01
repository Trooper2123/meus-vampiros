# Integração e validação PostgreSQL

Data: 13/10/2026 01:45 BRT.
Status: em andamento — promovido para SPEC ativa de persistência PostgreSQL em `codex/specs/persistencia-postgresql/`.

O runtime ainda mistura fallbacks locais com PostgreSQL. A SPEC ativa cobre a remoção desse provider e a persistência dos fluxos restantes. Nenhum banco externo foi identificado ou alterado; a validação SQL segue bloqueada até haver destino isolado confirmado.

## Escopo ativo

- Exigir PostgreSQL no runtime e configurar `DATABASE_URL` com segurança, sem segredos no cliente/logs.
- Disponibilizar ambiente SQL isolado de testes, com schema/fixtures autorizados; não executar reset automático persistente.
- Validar FKs, defaults, constraints e paridade com memória.
- Testar comandos/XP/especialidades/recursos/Awake em SQL real: locks entre processos, transações, revisão, concorrência, idempotência, rollback e falhas antes/depois do commit.
- Validar autorização, isolamento entre fichas/campanhas, privacidade, erros e reconexão; executar regressão nos dois providers.
- Revisar inicialização/backfills existentes para proteger dados persistentes e documentar implantação segura.

Critérios de conclusão: integração operacional/testes SQL aprovados, ambiente identificado, configuração sem segredos e revisão/auditoria sem críticos/altos relacionados. Não divulgar provider SQL como pronto antes dessa entrega. Adiamento não dispensa segurança de dependências, QA ou demais bloqueios atuais.
