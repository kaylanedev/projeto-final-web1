# Documento de Requisitos Iniciais (DRI) --- CineCode

**Projeto:** Sistema Web de Seleção e Reserva Simulada de Lugares em uma
Sala de Cinema\
**Instituição:** IFCE --- Campus Maranguape\
**Disciplina:** Desenvolvimento WEB I\
**Data de criação:** 04/12/2026\
**Data da última atualização:** 04/12/2026

## 1. Identificação

-   **Nome da aplicação:** CineCode
-   **Contexto escolhido:** seleção e reserva simulada de assentos em
    uma sala de cinema.
-   **Repositório:** `kaylanedev/projeto-final-web1`

### Integrantes e responsabilidades

*Kaylane Rebeca*
- GitHub: @kaylanedev
- Responsabilidade: Gestão do repositório, estrutura HTML semântica, lógica em JavaScript e testes.

*Samira Gomes*
- GitHub: @samiragomes103
- Responsabilidade: Planejamento e documentação (DRI), elaboração de wireframes, estilização CSS com Flexbox e validação/testes.

## 2. Descrição da aplicação

O CineCode será uma aplicação web interativa para simular a seleção e a
reserva de lugares em uma sala de cinema. A página apresentará um mapa
de assentos organizados em fileiras, permitindo que o usuário
identifique os lugares disponíveis, ocupados e selecionados por meio de
uma legenda visual.

O público-alvo são pessoas que desejam visualizar a disposição dos
assentos e simular a escolha de lugares para uma sessão de cinema. O
usuário poderá selecionar e desmarcar assentos disponíveis, consultar a
quantidade e a identificação dos lugares escolhidos e visualizar o valor
total correspondente. A aplicação funcionará diretamente no navegador e
terá caráter demonstrativo: não realizará reservas reais, pagamentos,
autenticação nem armazenamento permanente.

## 3. Requisitos funcionais

- *RF01:* Apresentar um mapa de lugares identificados individualmente.
- *RF02:* Permitir selecionar e desmarcar lugares disponíveis por meio de cliques.
- *RF03:* Impedir a seleção de lugares previamente ocupados.
- *RF04:* Exibir uma legenda que identifique visualmente os estados dos assentos: disponível, selecionado e ocupado.
- *RF05:* Apresentar a quantidade e a identificação dos assentos selecionados pelo usuário.
- *RF06:* Calcular e apresentar o valor total simulado dos assentos selecionados.
- *RF07:* Exibir uma mensagem ou resumo da seleção quando o usuário concluir a simulação, sem efetuar uma reserva real.
## 4. Requisitos técnicos

- *RT01 — HTML:* Utilizar tags semânticas para estruturar e organizar a página.
- *RT02 — CSS:* Utilizar Flexbox na construção e organização do mapa de lugares.
- *RT03 — JavaScript:* Implementar a lógica de funcionamento e a interatividade da aplicação.

## 5. Decisões iniciais da equipe

### 5.1 Quantidade de assentos

A sala de cinema contará com *40 assentos*, organizados em 5 fileiras, identificadas pelas letras A, B, C, D e E, contendo 8 lugares cada.

### 5.2 Identificação dos assentos

Cada assento terá uma identificação individual, utilizando uma letra para representar a fileira e um número para indicar sua posição. Exemplo: A1, A2, A3 até E8.

### 5.3 Organização do mapa

Os assentos serão organizados em fileiras, utilizando CSS Flexbox para manter o alinhamento e a distribuição dos lugares.

### 5.4 Estados dos assentos

Os lugares serão diferenciados por cores:

- *Verde:* assento disponível.
- *Azul:* assento selecionado.
- *Vermelho:* assento ocupado.

Uma legenda será exibida na página para facilitar a identificação.

### 5.5 Seleção dos lugares

O usuário poderá selecionar os assentos disponíveis por meio de cliques e desmarcar aqueles que já selecionou. Os assentos ocupados não poderão ser selecionados.

### 5.6 Informações apresentadas

A aplicação apresentará a quantidade de assentos selecionados, a identificação dos lugares escolhidos e o valor total simulado.

### 5.7 Funcionamento

O sistema funcionará diretamente no navegador, utilizando HTML, CSS e JavaScript, sem realizar pagamentos ou reservas reais.

---

## 6. Histórico de alterações

- *04/12/2026:* Criação da primeira versão do DRI, contendo a identificação do projeto, descrição da aplicação, requisitos funcionais e técnicos e decisões iniciais da equipe.

