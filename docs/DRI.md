# Documento de Requisitos Iniciais (DRI)

## 1. Identificação
* **Nome da aplicação:** CineCode - Seleção e Reserva de Poltronas
* **Contexto escolhido:** Cinema
* **Data de criação:** 04/12/2026
* **Data da última atualização:** 04/12/2026

| Nome do integrante | Usuário do GitHub | Responsabilidade principal |
| :--- | :--- | :--- |
| Kaylane | @kaylanedev |Planejamento, documentação, estrutura HTML e lógica JavaScript |
| Samira | @samiragomes103 |Estilização CSS (Flexbox), lógica JavaScript e relatório de testes |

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
| **RF04** | Botões para alternar entre duas sessões, carregando mapas de lugares diferentes para cada horário. |
| **RF05** | Calcular e atualizar automaticamente o valor total da reserva com base na quantidade de assentos selecionados e no valor unitário do ingresso. |
| **RF06** | Permitir confirmar a reserva através de um botão, alterando o status dos assentos selecionados para "ocupados" e exibindo uma mensagem de confirmação. |
| **RF07** | Disponibilizar um botão para limpar/cancelar a seleção atual, retornando todos os assentos selecionados ao estado "disponível". |
| **RF08** | Apresentar uma legenda visual fixa explicando as cores/estilos de cada estado do assento (Disponível, Selecionado e Ocupado). |
---

## 4. Requisitos técnicos

| ID | Tecnologia | Requisito |
| :--- | :--- | :--- |
| **RT01** | HTML | Utilizar tags semânticas (`<header>`, `<main>`, `<section>`, `<footer>`, etc.) para estruturar e organizar a página. |
| **RT02** | CSS | Utilizar Flexbox na construção e organização das fileiras e do mapa de lugares. |
| **RT03** | JavaScript | Implementar toda a lógica de funcionamento, manipulação do DOM e interatividade utilizando apenas JavaScript, sem frameworks ou bibliotecas externas. |

---

## 5. Decisões iniciais da equipe

| Questão | Decisão |
| :--- | :--- |
| **Quantos lugares haverá no mapa?** | 40 lugares no total, divididos em 5 fileiras (A a E) com 8 assentos cada. |
| **Como serão identificados?** | Por código alfanumérico combinando a letra da fileira e o número da coluna (ex: `A1` até `E8`). |
| **Como serão organizados?** | Em um bloco único centralizado com todas as 8 poltronas juntas por fileira, ladeado por dois corredores/escadas de acesso nas extremidades esquerda e direita, estruturados com Flexbox e com a representação da "TELA" no topo. |
| **Como o usuário identificará os estados dos lugares?** | Através de diferenciação por cores: **Verde** (Disponível ), **Amarelo** (Selecionado) e **Vermelho** (Ocupado). |
| **Quais informações serão apresentadas na página?** | Título do filme/sessão, legenda dos estados, mapa interativo de assentos, painel de resumo (assentos escolhidos, quantidade, preço unitário e valor total) e botões de ação ("Confirmar Reserva" e "Limpar Seleção"). |

---

## 6. Histórico de alterações

| Data | Alteração realizada | Motivo |
| :--- | :--- | :--- |
| 04/12/2026 | Criação da versão inicial do DRI. | Definição do escopo, requisitos funcionais/técnicos e regras iniciais do sistema. |
| 04/12/2026 | ajuste na organização do mapa (bloco único central com corredores nas laterais). | Adequar as funcionalidades e o layout da sala às decisões de interface definidas pela equipe antes da elaboração do wireframe. |
```[cite: 3, 6, 7]
