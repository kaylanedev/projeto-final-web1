# Relatório de Validação e Testes — CineCode

- **Aplicação:** CineCode — Sistema Web de Seleção e Reserva de Poltronas de Cinema
- **Data da última atualização:** 12/12/2026
- **Integrantes:** Kaylane (@kaylanedev) e Samira (@samiragomes103)

---

## 1. Registro dos Testes da Equipe

| ID | RF | Data | Procedimento | Esperado | Obtido | Situação | Responsável |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **T01** | RF01 | 08/12/2026 | Abrir a sala no navegador e verificar a identificação das 40 poltronas. | Cada assento identificado individualmente de `A1` a `E8`. | Todas as 40 poltronas ficaram identificadas de `A1` a `E8` nas 5 fileiras. | Aprovado | Samira |
| **T02** | RF02 | 09/12/2026 | Clicar em uma poltrona livre (verde) para tentar selecionar e alternar o estado. | Ficar amarela (`selecionada`) ao clicar e voltar a verde (`livre`) ao clicar novamente. | Na primeira implementação do JS no dia 09/12, o clique não alterou o estado nem atualizou a tela. | Reprovado | Samira |
| **T03** | RF03 | 09/12/2026 | Clicar em uma poltrona já ocupada (vermelha). | Não permitir seleção nem alterar o valor ou a lista de selecionados. | O clique foi bloqueado e a poltrona permaneceu ocupada. | Aprovado | Samira |
| **T04** | RF04 | 11/12/2026 | Na tela inicial, clicar em "Escolher" no card de cada filme (`Avatar`, `Encanto` e `A Odisseia`). | Exibir os detalhes do filme escolhido e permitir escolher horário (`16:00` ou `20:30`). | Em `A Odisseia`, a tela não abria devido a diferença no atributo `data-filme`. | Reprovado | Kaylane |
| **T05** | RF04 | 11/12/2026 | Verificar a foto e as informações do filme `Encanto` na área de detalhes. | Foto com tamanho ajustado e informações alinhadas ao lado. | A imagem de `Encanto` ficou grande e empurrou os textos para baixo. | Reprovado | Kaylane |
| **T06** | RF05 | 09/12/2026 | Selecionar 2 poltronas e conferir o resumo com pagamento (`Pix`, `Cartão` ou `Dinheiro`). | Mostrar poltronas, quantidade (`2`) e valor total (`R$ 40,00`) calculado automaticamente. | Exibiu os dados e o total `R$ 40,00` corretamente. | Aprovado | Kaylane |
| **T07** | RF06 | 11/12/2026 | Finalizar a reserva e voltar à tela inicial para conferir a mesma sessão. | Exibir confirmação e manter as poltronas compradas como ocupadas (vermelhas). | Confirmou a reserva e marcou os assentos como ocupados. | Aprovado | Samira |
| **T08** | RF07 | 11/12/2026 | Usar o botão "Voltar" ou "Limpar seleção" durante a escolha. | Retornar à etapa anterior ou limpar as poltronas marcadas sem travar o fluxo. | Voltou corretamente e limpou a seleção atual. | Aprovado | Kaylane |
| **T09** | RF08 | 09/12/2026 | Conferir a legenda das cores no mapa de poltronas. | Mostrar legenda de Livre (Verde), Selecionada (Amarelo) e Ocupada (Vermelho). | Legenda exibida com as três cores corretas. | Aprovado | Samira |
| **T10** | Limite (RF04) | 11/12/2026 | Clicar em "Confirmar Sessão" sem escolher nenhum horário. | Bloquear o avanço e avisar que é preciso escolher um horário. | Exibiu o aviso e não avançou para a sala. | Aprovado | Kaylane |
| **T11** | Limite (RF02/RF05) | 11/12/2026 | Clicar várias vezes na mesma poltrona e tentar confirmar sem selecionar nenhuma. | Não duplicar assento na lista e bloquear confirmação sem poltronas escolhidas. | Lista sem duplicatas e bloqueio funcionando ao tentar confirmar vazio. | Aprovado | Samira |

---

## 2. Problemas e Correções

| Teste | Problema | Causa | Correção | Commit |
| :--- | :--- | :--- | :--- | :--- |
| **T02** | O JavaScript não funcionou na primeira vez que foi feito no dia 09/12/2026 e os cliques nas poltronas não respondiam como esperado. | Seletores/eventos e atualização de estado ainda estavam incompletos ou desalinhados com os elementos do HTML na primeira versão do script. | Ajustados os seletores do DOM, os `addEventListener` e a função de atualização de estado e resumo no `script.js`. | fa29289  |
| **T04** | Clicar em "Escolher" em *A Odisseia* não abria a tela de detalhes. | O botão no HTML ainda usava `data-filme="jogos"`, diferente da chave `odisseia` no JS. | Ajustado `data-filme="odisseia"` no `index.html` e a chave `odisseia` no `script.js`. | 72b573c |
| **T05** | A foto de *Encanto* ficou desproporcional e empurrou o texto para baixo. | Faltavam regras de Flexbox e tamanho fixo para a imagem na área de detalhes. | Aplicado `display: flex` no contêiner e tamanho fixo com `object-fit: cover` na imagem. | d05d44a  |

---

## 3. Reexecução dos Testes

| Teste | Data | Resultado após correção | Situação |
| :--- | :--- | :--- | :--- |
| **T02** | 09/12/2026 | Após ajustar o `script.js`, clicar em uma poltrona livre alternou corretamente entre selecionada e livre e atualizou a seleção. | Aprovado |
| **T04** | 11/12/2026 | Ao clicar em "Escolher" em *A Odisseia*, os detalhes do filme abriram normalmente. | Aprovado |
| **T05** | 11/12/2026 | As imagens ficaram no mesmo tamanho e as informações ficaram alinhadas ao lado. | Aprovado |

---

## 4. Conclusão da Equipe

- **Principais dificuldades encontradas:** Dividir o fluxo em telas dentro de uma única página mantendo os dados escolhidos, fazer a primeira versão do JavaScript funcionar corretamente no dia 09/12 e ajustar o posicionamento e tamanho das imagens e textos ao evoluir o código desde 08/12.
- **Problemas identificados e corrigidos:** Corrigimos a falha inicial do JavaScript na interação das poltronas, a incompatibilidade de identificação (`data-filme`) do filme *A Odisseia* e o tamanho/alinhamento da imagem e do texto na tela de detalhes.
- **Limitações atuais:** As reservas ficam apenas na memória da página durante o uso no navegador e resetam se a página for recarregada.
- **Aprendizados da equipe:** Praticamos HTML semântico, CSS Flexbox, manipulação do DOM com JavaScript puro, organização por commits e registro de testes.