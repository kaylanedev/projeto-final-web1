const PRECO = 20;

const titulos = {
    avatar: "Avatar",
    encanto: "Encanto",
    jogos: "Jogos Vorazes: Amanhecer na Colheita"
};

const descricoes = {
    avatar: "Quando uma antiga ameaça retorna a Pandora, Jake Sully e Neytiri precisam fugir com seus filhos e buscar abrigo nos oceanos, onde lutarão pela sobrevivência ao lado de um novo clã.",
    encanto: "Em uma casa mágica nas montanhas da Colômbia, Mirabel é a única da extraordinária família Madrigal sem poderes, mas acaba se tornando a última esperança quando a magia do lar corre perigo.",
    jogos: "Vinte e quatro anos antes de Katniss, o jovem Haymitch Abernathy é arrancado do Distrito 12 para disputar o brutal Segundo Massacre Quaternário — uma edição especial dos Jogos Vorazes com o dobro de tributos na arena, onde ele precisará desafiar as regras da Capital para sobreviver."
};

let filmeAtual = "avatar";
let horarioAtual = "16:00";
let selecionados = [];

const botoesFilme = document.querySelectorAll(".btn-filme");
const botoesHorario = document.querySelectorAll(".btn-horario");
const lugares = document.querySelectorAll(".lugar");

const tituloEl = document.getElementById("titulo-filme");
const descricaoEl = document.getElementById("descricao-filme");

const resumoFilmeEl = document.getElementById("resumo-filme");
const resumoHorarioEl = document.getElementById("resumo-horario");
const resumoAssentosEl = document.getElementById("resumo-assentos");
const resumoTotalEl = document.getElementById("resumo-total");

const btnReservar = document.getElementById("btn-reservar");
const mensagemEl = document.getElementById("mensagem");

function atualizarResumo() {
    resumoFilmeEl.textContent = titulos[filmeAtual];
    resumoHorarioEl.textContent = horarioAtual;
    resumoAssentosEl.textContent = selecionados.length > 0 ? selecionados.join(", ") : "Nenhuma";
    resumoTotalEl.textContent = "R$ " + (selecionados.length * PRECO).toFixed(2).replace(".", ",");
}

botoesFilme.forEach((btn) => {
    btn.addEventListener("click", () => {
        filmeAtual = btn.dataset.filme;
        tituloEl.textContent = titulos[filmeAtual];
        descricaoEl.textContent = descricoes[filmeAtual];
        mensagemEl.textContent = "";
        atualizarResumo();
    });
});

botoesHorario.forEach((btn) => {
    btn.addEventListener("click", () => {
        botoesHorario.forEach((b) => b.classList.remove("ativo"));
        btn.classList.add("ativo");
        horarioAtual = btn.dataset.horario;
        mensagemEl.textContent = "";
        atualizarResumo();
    });
});

lugares.forEach((lugar) => {
    lugar.addEventListener("click", () => {
        if (lugar.classList.contains("ocupada")) {
            return;
        }

        const codigo = lugar.dataset.assento;

        if (lugar.classList.contains("selecionada")) {
            lugar.classList.remove("selecionada");
            lugar.classList.add("livre");
            selecionados = selecionados.filter((item) => item !== codigo);
        } else {
            lugar.classList.remove("livre");
            lugar.classList.add("selecionada");
            selecionados.push(codigo);
        }

        mensagemEl.textContent = "";
        atualizarResumo();
    });
});

btnReservar.addEventListener("click", () => {
    if (selecionados.length === 0) {
        mensagemEl.textContent = "Selecione pelo menos uma poltrona livre.";
        return;
    }

    const pagamento = document.querySelector('input[name="pagamento"]:checked').value;
    const total = "R$ " + (selecionados.length * PRECO).toFixed(2).replace(".", ",");

    lugares.forEach((lugar) => {
        if (lugar.classList.contains("selecionada")) {
            lugar.classList.remove("selecionada");
            lugar.classList.add("ocupada");
        }
    });

    mensagemEl.textContent = `Reserva confirmada (${pagamento}) — Assentos: ${selecionados.join(", ")} — Total: ${total}.`;
    selecionados = [];
    atualizarResumo();
});

atualizarResumo();