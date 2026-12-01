# Requisitos: Evolução das Regras de Jogo VtM V5

O escopo normativo está em [`spec.md`](spec.md). A entrega é parcial: preservar o motor V5 e o acesso autorizado já existentes, centralizar a validação dos dados gerados e mapear as pendências de combate, persistência, progressão e Blood Bond.

## Critérios principais

- A aleatoriedade é executada exclusivamente no servidor por `DiceProvider` e a biblioteca fica isolada.
- Dados recebidos do provider têm tamanho e valores de D10 validados antes de interpretar ou registrar efeitos.
- Dados normais e Hunger Dice permanecem separados; autorização e projeção por perfil continuam no servidor.
- Nenhum reset, DDL, seed ou alteração do PostgreSQL ocorre sem destino e autorização explícitos.

## Estado e dependências

- O pacote e o provider criptográfico, avaliador V5, rolagens de ficha, rerrolagem, histórico e interface já existem.
- A spec base `spec-evolucao-regras-jogo-vtm-v5.md` referenciada no documento não está presente no workspace; detalhes normativos de combate, XP e Blood Bond não podem ser presumidos.
- Os testes atuais de rolagem ainda assumem o provider em memória e falham após a migração para PostgreSQL.
