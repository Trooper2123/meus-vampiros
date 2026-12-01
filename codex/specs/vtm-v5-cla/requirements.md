# Requisitos de implementação de clãs

Execução integrada às tasks 008–011 de Fichas V5/início de noite, não uma nova preparação de banco. Reset compartilhado já registrado em 12/10/2026 22:01 BRT, provider isolado em memória; não repetir.

- Catálogo versionado dos sete clãs básicos, Caitiff e Thin-blood, conforme referência local; não habilitar clãs com referência incompleta.
- Seleção autoritativa, revisada e auditada; jogador só em DRAFT, Narrador da mesa pode revisar e retorna a DRAFT.
- Disciplinas iniciais 2+1, escolha Caitiff de três disciplinas, Bane/Compulsão, Repulsive/Suspect e restrições específicas.
- Separar orientação do Narrador de DTO público; nenhum efeito/copiar origem enviado pelo cliente é autoritativo.
- Efeitos de clã/predador rastreados por origem; reaplicação não duplica, remoção preserva compras/recursos e falha diante de ambiguidade não resolvida.
- Poderes específicos e automação contextual de Bane/Compulsão não inventados; seleção de poderes permanece manual até catálogo validado.
- Segurança/testes em memória obrigatórios; SQL operacional e QA manual seguem decisões de backlog.
