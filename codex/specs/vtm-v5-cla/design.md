# Design de clãs e efeitos de criação

Catálogo puro compartilhado com disciplinas normalizadas; APIs de catálogo/atribuição por ficha e UI de seleção. runCharacterCommand valida ator/status/revisão e grava snapshot/ledger atomicamente. gameState guarda a origem dos efeitos; data contém somente projeções públicas de ficha. Generic PUT preserva campos geridos e valida integridade das concessões.

Referências locais de clãs e predação definem conteúdo. Disciplina extra do predador, especialidade pendente e traços fixos/alternativos são materializados com identificadores/origens. Reversão subtrai somente contribuição rastreada e preserva base externa; mudanças ambíguas exigem revisão, nunca remoção cega de compras.

Seleção de clã exige escolhas 2+1 (Caitiff também três disponíveis); Thin-blood usa pacote separado. Disciplinas/poderes previamente manuais sem origem não são considerados XP automaticamente: adoção só se compatível com pacote inicial e sem XP gasto, caso contrário rejeitar e solicitar revisão.

Não executada nova limpeza: preparação compartilhada já concluída na SPEC agregadora. Integração SQL não será anunciada como pronta sem testes reais.
