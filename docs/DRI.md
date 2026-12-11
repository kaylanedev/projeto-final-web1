# Documento de Requisitos Iniciais (DRI)

## 1. Identificação
- **Nome da aplicação:** CineCode - Seleção e Reserva de Poltronas
- **Contexto escolhido:** Cinema
- **Data de criação:** 04/12/2026
- **Data da última atualização:** 11/12/2026

| Nome do integrante | Usuário do GitHub | Responsabilidade principal |
| :--- | :--- | :--- |
| Kaylane | @kaylanedev | Planejamento, documentação, estrutura HTML e lógica JavaScript |
| Samira | @samiragomes103 | Estilização CSS (Flexbox), lógica JavaScript e relatório de testes |

---

## 2. Descrição da aplicação
O **CineCode** é uma aplicação web interativa que simula o sistema de escolha e reserva de assentos de uma sala de cinema. Voltada para espectadores que desejam garantir seus lugares com antecedência, a plataforma permite visualizar a disposição das poltronas em relação à tela, identificar rapidamente assentos livres, ocupados ou selecionados e acompanhar o resumo do pedido em tempo real.

Na interface, o usuário poderá clicar nas poltronas disponíveis para selecioná-las ou desmarcá-las, visualizar os códigos dos assentos escolhidos, conferir o valor total calculado automaticamente e confirmar ou limpar sua reserva simulada.

---
## 3. Requisitos funcionais

| ID | Descrição |
| :--- | :--- |
| **RF01** | Apresentar um mapa de lugares identificados individualmente (por fileira e número). |
| **RF02** | Permitir selecionar e desmarcar lugares disponíveis por meio de cliques. |
| **RF03** | Impedir a seleção de lugares previamente ocupados. |
| **RF04** | Exibir na tela inicial os filmes em cartaz e, ao selecionar um filme, apresentar suas informações breves e permitir escolher entre os horários disponíveis para avançar ao mapa de assentos. *(Envolve JS)* |
| **RF05** | Exibir o resumo da escolha em tempo real no mapa de poltronas e na tela de pagamento simulado (assentos, quantidade, preço unitário de R$ 20,00 e valor total calculado automaticamente) com opções fictícias de pagamento (Pix, Cartão de Crédito e Dinheiro). *(JS)* |
| **RF06** | Ao confirmar o pagamento simulado, registrar os assentos escolhidos como ocupados e exibir uma tela de confirmação ("Pagamento confirmado! Aproveite o filme!") com código único da reserva (`#CINE-XXXX`) e botão para retornar à tela inicial. *(JS)* |
| **RF07** | Permitir voltar entre as etapas anteriores ou limpar a seleção de poltronas (botão "Limpar seleção") antes de concluir a reserva. *(JS)* |
| **RF08** | Apresentar uma legenda visual abaixo do mapa explicando as cores de cada estado: Verde (Livre), Amarelo (Selecionada) e Vermelho (Ocupada). |

---

## 4. Requisitos técnicos

| ID | Tecnologia | Requisito |
| :--- | :--- | :--- |
| **RT01** | HTML | Utilizar tags semânticas (`<header>`, `<main>`, `<section>`, `<footer>`, etc.) para estruturar e organizar a página. |
| **RT02** | CSS | Utilizar Flexbox na construção e organização das fileiras, do mapa de lugares e dos botões de navegação. |
| **RT03** | JavaScript | Implementar toda a lógica de funcionamento, manipulação do DOM e interatividade utilizando apenas JavaScript, sem frameworks ou bibliotecas externas. |

---

## 5. Decisões iniciais da equipe

| Questão | Decisão |
| :--- | :--- |
| **Quantos lugares haverá no mapa?** | 40 lugares por sessão, divididos em 5 fileiras (A a E) com 8 assentos cada. |
| **Como serão identificados?** | Por código alfanumérico combinando a letra da fileira e o número da coluna (ex: `A1` até `E8`). |
| **Como serão organizados?** | Em um bloco único centralizado com todas as 8 poltronas juntas por fileira, ladeado por dois corredores/escadas de acesso nas extremidades esquerda e direita, estruturados com Flexbox e com a representação da "TELA" no topo. |
| **Como o usuário identificará os estados dos lugares?** | Através das cores definidas na legenda abaixo do mapa: **Verde** (Livre), **Amarelo** (Selecionada) e **Vermelho** (Ocupada). |
| **Quais informações serão apresentadas na página?** | Fluxo em 5 etapas: (1) Cartaz de filmes; (2) Sinopse breve e seleção de horário; (3) Mapa interativo da sala com resumo ao vivo e legenda; (4) Pagamento simulado com quantidade, preço unitário, valor total e forma de pagamento; (5) Tela final de confirmação com código da reserva e retorno ao início. |

---

## 6. Histórico de alterações

| Data | Alteração realizada | Motivo |
| :--- | :--- | :--- |
| 04/12/2026 | Criação da versão inicial do DRI. | Definição do escopo, requisitos funcionais/técnicos e regras iniciais do sistema. |
| 04/12/2026 | Ajuste na organização do mapa (bloco único central com corredores nas laterais). | Adequar as funcionalidades e o layout da sala às decisões de interface definidas pela equipe antes da elaboração do wireframe. |
| 04/12/2026 | Inclusão da tela de pagamento simulado. | Alinhar o documento ao fluxo de navegação em duas telas definido para o wireframe da interface. |
| 04/12/2026 | Definição do fluxo completo em 5 telas (Cartaz, Detalhes/Horário, Sala com corredores laterais, Pagamento simulado e Confirmação final) e cores dos assentos (Verde, Amarelo, Vermelho). | Adequar os requisitos e decisões técnicas à jornada completa do usuário planejada pela equipe antes da criação do wireframe. |
| 11/12/2026 | Inclusão do resumo ao vivo na sala, botão de limpar seleção e código único da reserva na tela final. | Refletir as melhorias implementadas na versão final da interface e da lógica JavaScript. |
