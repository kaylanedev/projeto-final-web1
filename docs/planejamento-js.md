# Planejamento JavaScript — CineCode

## 1. Visão Geral da Lógica
Toda a aplicação funcionará em uma única página (`index.html`), utilizando JavaScript para alternar a visibilidade entre as 5 seções sem perder os dados escolhidos pelo usuário ao longo da navegação.

---

## 2. Variáveis de Estado (Memória da Aplicação)
Para que o sistema lembre o que foi escolhido em cada tela, utilizaremos as seguintes variáveis principais no `script.js`:

* `filmeSelecionado`: Guarda o nome do filme escolhido na Tela 1.
* `horarioSelecionado`: Guarda o horário escolhido na Tela 2.
* `assentosSelecionados`: Lista (array) com os códigos das poltronas marcadas em amarelo na Tela 3 (ex: `["A1", "A2"]`).
* `assentosOcupados`: Objeto que armazena as poltronas já ocupadas (vermelhas) separadas por filme e horário.
* `precoAdulto`: Valor do ingresso inteiro para adulto (ex: `20.00`).
* `precoMeia`: Valor do ingresso para criança e adolescentes com carteirinha (ex: `10.00`).
---

## 3. Tabela de Funcionalidades e Eventos (DOM)

| Tela / Etapa | Requisito | Evento (Ação do Usuário) | O que o JavaScript fará (Manipulação do DOM) |
| :--- | :--- | :--- | :--- |
| **Tela 1: Início** | RF04 | Clicar no botão **"Escolher"** de um filme | Salva o título e a descrição do filme escolhido, esconde a Tela 1 e exibe a Tela 2 atualizada com os dados desse filme. |
| **Tela 2: Detalhes** | RF04 | Clicar em um **botão de horário** (`16:00` ou `20:30`) | Destaca visualmente o horário selecionado e armazena o valor na variável `horarioSelecionado`. |
| **Tela 2: Detalhes** | RF04 | Clicar em **"Confirmar Sessão"** | Verifica se um horário foi escolhido. Se sim, carrega o mapa da sala com os assentos ocupados daquela sessão, esconde a Tela 2 e exibe a Tela 3. |
| **Tela 3: Sala** | RF01 / RF02 / RF03 | Clicar em uma **poltrona** no mapa | Verifica se a poltrona já possui a classe `ocupada` (vermelha). Se estiver livre (verde), adiciona a classe `selecionada` (amarela) e inclui o código na lista `assentosSelecionados`. Se já estava amarela, remove a seleção e volta para verde. |
| **Tela 3: Sala** | RF05 | Clicar em **"Confirmar Seleção"** | Verifica se pelo menos 1 poltrona foi selecionada. Calcula o total (`quantidade * precoUnitario`), preenche os textos do resumo na Tela 4, esconde a Tela 3 e exibe a Tela 4. |
| **Tela 4: Pagamento** | RF05 / RF06 | Selecionar forma de pagamento e clicar em **"Finalizar Reserva"** | Registra a forma de pagamento fictícia escolhida, esconde a Tela 4 e exibe a Tela 5 com a mensagem de confirmação e o resumo do ingresso. |
| **Tela 5: Confirmação** | RF06 | Clicar em **"Voltar para a tela inicial"** | Adiciona os assentos comprados na lista de `assentosOcupados` (para ficarem vermelhos numa próxima visita), limpa as variáveis da reserva atual, esconde a Tela 5 e retorna à Tela 1. |
| **Todas as Telas** | RF07 | Clicar no botão **"Voltar"** | Esconde a tela atual e exibe novamente a etapa anterior, limpando a seleção de poltronas caso o usuário retorne da sala para a escolha de horário. |

---

## 4. Principais Funções Planejadas

* `irParaTela(numeroTela)`: Controla qual `<section>` fica visível (`display: block` ou `flex`) e esconde as demais (`display: none`).
* `selecionarFilme(idFilme)`: Carrega as informações do filme na Tela 2.
* `carregarMapaSala()`: Limpa seleções anteriores e pinta de vermelho (`ocupada`) as poltronas já reservadas para o filme e horário escolhidos.
* `alternarPoltrona(elementoPoltrona)`: Gerencia a troca entre verde (livre) e amarelo (selecionada) ao clicar em cada assento.
* `calcularResumoPagamento()`: Atualiza automaticamente a quantidade de ingressos e o valor total em reais (`R$`) na Tela 4.
* `finalizarCompra()`: Converte os assentos selecionados em ocupados definitivamente e reinicia o fluxo para um novo cliente.
