# Backlog de Ideias e Melhorias Futuras
**Projeto:** Meus Vampiros — Vampiro: A Máscara  
**Última atualização:** 12/10/2026

## IDEIA-001 — Exibição sob demanda da atribuição de itens

- **Categoria:** Interface / Experiência do Narrador
- **Tipo:** Melhoria funcional
- **Prioridade:** A definir
- **Status:** Nova

### Descrição
A opção de atribuir itens aos personagens deve permanecer oculta por padrão, sendo exibida apenas quando solicitada pelo mestre (narrador).

### Objetivo
Reduzir a poluição visual e manter a interface mais limpa, destacando as funcionalidades relevantes para o contexto atual.

### Sugestão de implementação
- Disponibilizar a ação em um menu contextual ou botão secundário.
- Exibir os controles de atribuição somente após a interação do narrador.
- Permitir fechar a interface e retornar à visualização anterior.

---
## IDEIA-002 — Bloco de notas do narrador

**Categoria:** Ferramentas do Narrador / Planejamento  
**Tipo:** Nova funcionalidade  
**Prioridade:** A definir  
**Status:** Nova

### Descrição
Implementar um bloco de notas exclusivo para o narrador, permitindo planejar sessões, registrar acontecimentos e organizar informações da campanha.

### Funcionalidades propostas
- Criar, editar, excluir e pesquisar anotações.
- Organizar notas por campanha ou sessão.
- Manter as anotações privadas e invisíveis aos jogadores.
- Categorizar anotações por assunto.
- Vincular anotações a:
    - **NPCs:** informações, motivações, segredos e relacionamentos.
    - **Personagens dos jogadores:** acontecimentos, consequências e observações individuais.
    - **Sessões:** planejamento, resumos e pendências.
    - **Eventos:** acontecimentos planejados, em andamento ou concluídos.

### Vinculação a eventos
Permitir que o narrador associe uma ou mais anotações a eventos da campanha.

**Possibilidades futuras:**
- Consultar as notas diretamente na visualização do evento.
- Associar múltiplos eventos à mesma anotação.
- Registrar consequências e desdobramentos narrativos.
- Diferenciar eventos planejados dos que efetivamente aconteceram.
- Navegar entre eventos, personagens e NPCs relacionados.

### Diretriz de implementação
A estrutura de dados deverá permitir múltiplos vínculos por anotação, evitando duplicação de conteúdo e possibilitando novos tipos de associação futuramente.

**Visibilidade:** Todo o conteúdo permanece exclusivo do narrador, independentemente dos elementos aos quais esteja vinculado.

# Novas ideias — Backlog Meus Vampiros
**Atualização:** 12/10/2026

## IDEIA-003 — Sistema integrado de rolagem de dados

**Categoria:** Mecânicas de jogo  
**Tipo:** Nova funcionalidade  
**Prioridade:** A definir  
**Status:** Nova

### Descrição
Implementar um sistema de rolagem de dados integrado ao aplicativo, permitindo que jogadores e narrador realizem testes diretamente nas fichas e durante as sessões.

### Funcionalidades propostas
- Rolagens utilizando as regras de Vampiro: A Máscara V5.
- Montagem automática de pools de dados a partir dos atributos, perícias e disciplinas.
- Aplicação de modificadores e bônus.
- Identificação de sucessos, críticos, críticos bestiais e falhas bestiais.
- Rolagens públicas, privadas e exclusivas do narrador.
- Histórico de rolagens por personagem e sessão.
- Exibição dos resultados em tempo real para os participantes autorizados.

### Considerações técnicas
Centralizar as regras de rolagem em um serviço reutilizável, permitindo sua utilização tanto na ficha quanto na mesa virtual.

---

## IDEIA-004 — Rolagens integradas à chamada da mesa

**Categoria:** Mesa virtual / Experiência multiplayer  
**Tipo:** Nova funcionalidade  
**Prioridade:** A definir  
**Status:** Nova  
**Dependência:** IDEIA-003

### Descrição
Permitir que jogadores e narrador acessem e executem rolagens diretamente na interface da chamada da mesa, sem precisar sair da sessão.

### Funcionalidades propostas
- Painel de dados acessível durante a chamada.
- Rolagens vinculadas ao personagem ativo.
- Resultados compartilhados em tempo real.
- Solicitações de testes feitas pelo narrador aos jogadores.
- Exibição de resultados e histórico da sessão.
- Opção de rolagens secretas, respeitando permissões.

### Experiência de uso
O painel deverá ser discreto e expansível sob demanda, evitando poluição visual durante a chamada.

---

## IDEIA-005 — Gerenciamento de recursos em tempo real

**Categoria:** Fichas / Mesa virtual / Mecânicas  
**Tipo:** Nova funcionalidade e melhoria funcional  
**Prioridade:** A definir  
**Status:** Nova

### Descrição
Permitir o ajuste e acompanhamento dos recursos dos personagens durante as sessões, com sincronização em tempo real entre a ficha e a mesa.

### Recursos contemplados
- **Fome:** aumento, redução e acompanhamento do nível atual.
- **Vitae:** controle de pontos de sangue para personagens ou sistemas que utilizem esse recurso.
- **Força de Vontade (Willpower):** controle de pontos disponíveis, dano e recuperação.

### Funcionalidades propostas
- Ajustes rápidos sem abrir o editor completo da ficha.
- Atualização imediata dos valores para os participantes autorizados.
- Registro de alterações com identificação de quem realizou a ação.
- Histórico de consumo e recuperação de recursos.
- Validação de limites e regras conforme a edição utilizada.
- Possibilidade de o narrador corrigir valores durante a sessão.

### Considerações técnicas
- Evitar conflitos quando múltiplos usuários modificarem o mesmo recurso.
- Persistir alterações automaticamente.
- Aplicar permissões específicas para jogadores e narrador.
- Diferenciar recursos conforme o tipo de personagem e a edição das regras.

---

## Resumo atualizado

| ID | Ideia | Status |
|---|---|---|
| 001 | Atribuição de itens sob demanda | Nova |
| 002 | Bloco de notas do narrador com vínculos | Nova |
| 003 | Sistema de rolagem de dados | Nova |
| 004 | Rolagens durante a chamada da mesa | Nova |
| 005 | Gerenciamento de recursos em tempo real | Nova |

**Total: 5 ideias registradas.**

# IDEIA-006 — Modo Sessão

**Projeto:** Meus Vampiros  
**Categoria:** Mesa virtual / Mecânicas de jogo  
**Tipo:** Nova funcionalidade  
**Status:** Aprovada para planejamento  
**Prioridade sugerida:** Alta  
**Ideias relacionadas:** IDEIA-003, IDEIA-004 e IDEIA-005

## 1. Objetivo

Criar um ambiente integrado para utilização durante as sessões de Vampiro: A Máscara, permitindo que jogadores e narrador acompanhem as mecânicas de jogo em tempo real, sem precisar navegar constantemente entre diferentes telas.

O Modo Sessão deverá ser acessível a partir da campanha e integrado à chamada da mesa.

## 2. Painel de sessão

Interface centralizada contendo:

- Participantes conectados.
- Personagens ativos na sessão.
- Acesso rápido às fichas.
- Painel de rolagem de dados.
- Recursos atuais dos personagens.
- Histórico de ações e rolagens.
- Ferramentas exclusivas do narrador.

Os componentes devem ser expansíveis ou recolhíveis para evitar poluição visual.

## 3. Sistema de rolagens

Integrar as funcionalidades previstas na IDEIA-003:

- Rolagens automáticas com base na ficha.
- Rolagens manuais.
- Aplicação de bônus e penalidades.
- Dados de Fome e resultados especiais.
- Rolagens públicas, privadas e secretas.
- Histórico de resultados por sessão.
- Solicitações de testes enviadas pelo narrador.

As rolagens deverão estar disponíveis tanto na ficha quanto no Modo Sessão, inclusive durante a chamada da mesa.

## 4. Gerenciamento de recursos em tempo real

Permitir ajustes rápidos nos recursos dos personagens:

### Fome
- Aumentar ou diminuir o nível atual.
- Respeitar os limites definidos pelas regras.
- Atualizar o valor na ficha automaticamente.

### Vitalidade
- Registrar dano superficial e agravado.
- Aplicar recuperação e cura.
- Exibir os pontos de Vitalidade disponíveis.
- Sincronizar alterações com a ficha.

### Força de Vontade (Willpower)
- Registrar dano superficial e agravado.
- Permitir recuperação.
- Exibir o estado atual do recurso.
- Sincronizar alterações com a ficha.

Todas as alterações deverão ser persistidas e registradas em histórico.

## 5. Ferramentas do narrador

- Solicitar rolagens individuais ou coletivas.
- Visualizar resultados conforme as permissões.
- Ajustar recursos dos personagens.
- Consultar anotações privadas.
- Acessar NPCs vinculados à campanha.
- Consultar eventos e informações narrativas.
- Acompanhar o histórico de acontecimentos da sessão.

## 6. Sincronização e permissões

- Atualização em tempo real para os participantes autorizados.
- Controle de acesso por papel: jogador ou narrador.
- Persistência automática das alterações.
- Proteção contra alterações simultâneas conflitantes.
- Registro de autoria e horário das alterações.
- Garantia de que informações privadas do narrador não sejam expostas aos jogadores.

## 7. Integração com outras ideias

| Ideia | Integração |
|---|---|
| IDEIA-002 | Anotações do narrador durante a sessão |
| IDEIA-003 | Motor de rolagens |
| IDEIA-004 | Rolagens na chamada da mesa |
| IDEIA-005 | Fome, Vitalidade e Força de Vontade |

## 8. Estratégia de implementação sugerida

**Fase 1 — Mecânicas essenciais**
- Motor de rolagens.
- Gerenciamento de recursos.
- Persistência e histórico.

**Fase 2 — Sessão compartilhada**
- Painel de sessão.
- Sincronização em tempo real.
- Rolagens e recursos compartilhados.

**Fase 3 — Ferramentas narrativas**
- Integração com anotações.
- Eventos e NPCs.
- Solicitações de testes.
- Painel avançado do narrador.

## 9. Diretrizes de experiência

O Modo Sessão deverá priorizar:

- Interface limpa.
- Poucos cliques para ações frequentes.
- Acesso rápido às mecânicas.
- Componentes sob demanda.
- Boa utilização em computadores, tablets e celulares.
- Separação clara entre informações públicas e privadas.

