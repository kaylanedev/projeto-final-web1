# Planejamento JavaScript — CineCode

## 1. Visão Geral da Lógica
Toda a aplicação funcionará em uma única página (`index.html`), utilizando JavaScript para alternar a visibilidade entre as 5 seções sem perder os dados escolhidos pelo usuário ao longo da navegação.

---

## 2. Variáveis de Estado (Memória da Aplicação)
Para que o sistema lembre o que foi escolhido em cada tela, utilizaremos as seguintes variáveis principais no `script.js`:

- `CATALOGO_FILMES`: Objeto com os dados (título, gênero/duração, sinopse e imagem) de cada filme em cartaz (`avatar`, `encanto` e `odisseia`).
- `filmeSelecionado`: Guarda a chave do filme escolhido na Tela 1 (padrão inicial: `"avatar"`).
- `horarioSelecionado`: Guarda o horário escolhido na Tela 2 (ex: `"16:00"` ou `"20:30"`).
- `assentosSelecionados`: Lista (array) com os códigos das poltronas marcadas em amarelo na Tela 3 (ex: `["A1", "A2"]`).
- `assentosOcupados`: Objeto que armazena as poltronas já ocupadas (vermelhas) separadas por filme e horário.
- `PRECO_UNITARIO`: Constante com o valor fixo do ingresso (`20.0`).

---

## 3. Tabela de Funcionalidades e Eventos (DOM)

| Tela / Etapa | Requisito | Evento (Ação do Usuário) | O que o JavaScript fará (Manipulação do DOM) |
| :--- | :--- | :--- | :--- |
| **Tela 1: Início** | RF04 | Clicar no botão **"Escolher"** de um filme | Salva o identificador do filme escolhido (`data-filme`), esconde a Tela 1 e exibe a Tela 2 atualizada com a capa, título, informações e descrição desse filme. |
| **Tela 2: Detalhes** | RF04 | Clicar em um **botão de horário** (`16:00` ou `20:30`) | Destaca visualmente o botão do horário selecionado (classe `.ativo`) e armazena o valor na variável `horarioSelecionado`. |
| **Tela 2: Detalhes** | RF04 | Clicar em **"Confirmar Sessão"** | Verifica se um horário foi escolhido. Se sim, carrega o mapa da sala com os assentos ocupados daquela sessão, esconde a Tela 2 e exibe a Tela 3. |
| **Tela 3: Sala** | RF01 / RF02 / RF03 | Clicar em uma **poltrona** no mapa | Verifica se a poltrona já possui a classe `ocupada` (vermelha). Se estiver livre (verde), troca para `selecionada` (amarela), inclui o código em `assentosSelecionados` e atualiza o painel ao vivo com as poltronas e o subtotal. |
| **Tela 3: Sala** | RF07 | Clicar em **"Limpar seleção"** | Desmarca todas as poltronas amarelas de uma vez, esvazia `assentosSelecionados` e zera o subtotal no painel ao vivo. |
| **Tela 3: Sala** | RF05 | Clicar em **"Confirmar Seleção"** | Verifica se pelo menos 1 poltrona foi selecionada. Calcula o total (`quantidade * PRECO_UNITARIO`), preenche o resumo na Tela 4, esconde a Tela 3 e exibe a Tela 4. |
| **Tela 4: Pagamento** | RF05 / RF06 | Selecionar a forma de pagamento e clicar em **"Finalizar Reserva"** | Registra a forma de pagamento marcada (`Pix`, `Cartão de Crédito` ou `Dinheiro`), salva os assentos comprados na lista de ocupados da sessão, gera um código único (`#CINE-XXXX`) e exibe a Tela 5 com o resumo final. |
| **Tela 5: Confirmação** | RF06 | Clicar em **"Voltar para a tela inicial"** | Limpa as variáveis da reserva atual (`horarioSelecionado` e `assentosSelecionados`), esconde a Tela 5 e retorna à Tela 1. |
| **Telas 2, 3 e 4** | RF07 | Clicar no botão **"Voltar"** | Esconde a tela atual e exibe novamente a etapa anterior, limpando a seleção de poltronas caso o usuário saia da Tela 3. |

---

## 4. Principais Funções Implementadas

- `irParaTela(numeroTela)`: Esconde todas as `<section class="tela-etapa">` e exibe apenas a tela correspondente ao número informado.
- `selecionarFilme(idFilme)`: Carrega os dados do filme selecionado na Tela 2, limpa seleções de horário anteriores e navega para a Tela 2.
- `carregarMapaSala()`: Limpa seleções anteriores, aplica a classe `ocupada` (vermelha) nos assentos já reservados para aquele filme e horário e atualiza o painel ao vivo.
- `alternarPoltrona(elementoPoltrona)`: Alterna o estado visual entre `livre` (verde) e `selecionada` (amarela) ao clicar em cada assento, bloqueando assentos ocupados e atualizando o subtotal em tempo real.
- `atualizarPainelSala()`: Exibe na Tela 3 a sessão selecionada, a lista ordenada de poltronas marcadas, o subtotal em reais e o botão "Limpar seleção".
- `calcularResumoPagamento()`: Atualiza a quantidade de ingressos e o valor total formatado em reais (`R$`) na Tela 4.
- `finalizarCompra()`: Adiciona os assentos selecionados à lista de `assentosOcupados`, gera o código único da reserva (`#CINE-XXXX`), preenche o comprovante na Tela 5 e avança para a tela final.
