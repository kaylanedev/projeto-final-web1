
const PRECO_UNITARIO = 20.0;


const CATALOGO_FILMES = {
    avatar: {
        titulo: "Avatar",
        info: "Gênero: Ação/Ficção | Duração: 162 min",
        descricao: "Quando uma antiga ameaça retorna a Pandora, Jake Sully e Neytiri precisam fugir com seus filhos e buscar abrigo nos oceanos, onde lutarão pela sobrevivência ao lado de um novo clã.",
        imagem: "img/avatar.jpg"
    },
    encanto: {
        titulo: "Encanto",
        info: "Gênero: Animação/Família | Duração: 102 min",
        descricao: "Em uma casa mágica nas montanhas da Colômbia, Mirabel é a única da extraordinária família Madrigal sem poderes, mas acaba se tornando a última esperança quando a magia do lar corre perigo.",
        imagem: "img/encanto.jpeg"
    },
    jogos: {
        titulo: "Jogos Vorazes: Amanhecer na Colheita",
        info: "Gênero: Ação/Ficção | Duração: 142 min",
        descricao: "Vinte e quatro anos antes de Katniss, o jovem Haymitch Abernathy é arrancado do Distrito 12 para disputar o brutal Segundo Massacre Quaternário — uma edição especial dos Jogos Vorazes com o dobro de tributos na arena, onde ele precisará desafiar as regras da Capital para sobreviver.",
        imagem: "img/jogos.jpg"
    }
};


let filmeSelecionado = "avatar";
let horarioSelecionado = null;
let assentosSelecionados = [];


const assentosOcupados = {
    avatar: {
        "16:00": ["A3", "A4", "C5"],
        "20:30": ["B2", "B3", "D6"]
    },
    encanto: {
        "16:00": ["A1", "A2", "E4"],
        "20:30": ["C1", "C2", "C3"]
    },
    jogos: {
        "16:00": ["D3", "D4", "E7"],
        "20:30": ["A6", "A7", "B5"]
    }
};


const telas = document.querySelectorAll(".tela-etapa");
const botoesEscolher = document.querySelectorAll(".btn-escolher");
const botoesVoltar = document.querySelectorAll(".btn-voltar");
const botoesHorario = document.querySelectorAll(".btn-horario");
const btnConfirmarSessao = document.getElementById("btn-confirmar-sessao");
const lugares = document.querySelectorAll(".lugar");
const btnConfirmarSelecao = document.getElementById("btn-confirmar-selecao");
const btnFinalizarReserva = document.getElementById("btn-finalizar-reserva");
const btnInicio = document.getElementById("btn-inicio");


const detalheImg = document.getElementById("detalhe-img");
const detalheTitulo = document.getElementById("detalhe-titulo");
const detalheInfo = document.getElementById("detalhe-info");
const detalheDescricao = document.getElementById("detalhe-descricao");

const resumoFilme = document.getElementById("resumo-filme");
const resumoHorario = document.getElementById("resumo-horario");
const resumoAssentos = document.getElementById("resumo-assentos");
const resumoQuantidade = document.getElementById("resumo-quantidade");
const resumoTotal = document.getElementById("resumo-total");

const finalFilme = document.getElementById("final-filme");
const finalHorario = document.getElementById("final-horario");
const finalAssentos = document.getElementById("final-assentos");
const finalPagamento = document.getElementById("final-pagamento");
const finalTotal = document.getElementById("final-total");


const painelAoVivo = document.createElement("div");
painelAoVivo.style.marginTop = "20px";
painelAoVivo.style.padding = "12px 16px";
painelAoVivo.style.backgroundColor = "#f4f7fb";
painelAoVivo.style.border = "1px solid #d4dfed";
painelAoVivo.style.borderRadius = "6px";
painelAoVivo.style.display = "flex";
painelAoVivo.style.justifyContent = "space-between";
painelAoVivo.style.alignItems = "center";
painelAoVivo.style.flexWrap = "wrap";
painelAoVivo.style.gap = "10px";

const textoAoVivo = document.createElement("span");
textoAoVivo.style.fontSize = "14px";
textoAoVivo.style.color = "#0f1c30";

const btnLimparSelecao = document.createElement("button");
btnLimparSelecao.type = "button";
btnLimparSelecao.textContent = "Limpar seleção";
btnLimparSelecao.style.backgroundColor = "#c0392b";
btnLimparSelecao.style.color = "white";
btnLimparSelecao.style.padding = "6px 12px";
btnLimparSelecao.style.fontSize = "13px";
btnLimparSelecao.style.display = "none";

painelAoVivo.appendChild(textoAoVivo);
painelAoVivo.appendChild(btnLimparSelecao);

const legendaElemento = document.querySelector(".legenda");
if (legendaElemento) {
    legendaElemento.parentNode.insertBefore(painelAoVivo, legendaElemento);
}


function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}


function ordenarAssentos(lista) {
    return [...lista].sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
}


function atualizarPainelSala() {
    const ordenados = ordenarAssentos(assentosSelecionados);
    const qtd = ordenados.length;
    const subtotal = qtd * PRECO_UNITARIO;
    const nomeFilme = CATALOGO_FILMES[filmeSelecionado].titulo;

    if (qtd === 0) {
        textoAoVivo.innerHTML = `<strong>${nomeFilme} (${horarioSelecionado || ""})</strong> — Nenhuma poltrona selecionada`;
        btnLimparSelecao.style.display = "none";
    } else {
        textoAoVivo.innerHTML = `<strong>${nomeFilme} (${horarioSelecionado})</strong> | Selecionadas: <strong>${ordenados.join(", ")}</strong> (${qtd}x) | Subtotal: <strong>${formatarMoeda(subtotal)}</strong>`;
        btnLimparSelecao.style.display = "inline-block";
    }
}


function irParaTela(numeroTela) {
    telas.forEach((tela) => {
        tela.style.display = "none";
    });

    const telaAlvo = document.getElementById(`tela-${numeroTela}`);
    if (telaAlvo) {
        telaAlvo.style.display = "block";
        window.scrollTo({ top: 0, behavior: "smooth" });
    }
}

function selecionarFilme(idFilme) {
    const filme = CATALOGO_FILMES[idFilme];
    if (!filme) return;

    filmeSelecionado = idFilme;
    horarioSelecionado = null;

    botoesHorario.forEach((btn) => btn.classList.remove("ativo"));

    detalheImg.src = filme.imagem;
    detalheImg.alt = `Capa do filme ${filme.titulo}`;
    detalheTitulo.textContent = filme.titulo;
    detalheInfo.textContent = filme.info;
    detalheDescricao.textContent = filme.descricao;

    irParaTela(2);
}


function carregarMapaSala() {
    assentosSelecionados = [];

    const ocupadosDaSessao =
        (assentosOcupados[filmeSelecionado] && assentosOcupados[filmeSelecionado][horarioSelecionado]) || [];

    lugares.forEach((lugar) => {
        const codigo = lugar.dataset.assento;
        lugar.classList.remove("livre", "selecionada", "ocupada");

        if (ocupadosDaSessao.includes(codigo)) {
            lugar.classList.add("ocupada");
        } else {
            lugar.classList.add("livre");
        }
    });

    atualizarPainelSala();
}


function alternarPoltrona(elementoPoltrona) {
    if (elementoPoltrona.classList.contains("ocupada")) {
        return;
    }

    const codigo = elementoPoltrona.dataset.assento;

    if (elementoPoltrona.classList.contains("selecionada")) {
        elementoPoltrona.classList.remove("selecionada");
        elementoPoltrona.classList.add("livre");
        assentosSelecionados = assentosSelecionados.filter((item) => item !== codigo);
    } else {
        elementoPoltrona.classList.remove("livre");
        elementoPoltrona.classList.add("selecionada");
        assentosSelecionados.push(codigo);
    }

    atualizarPainelSala();
}


function calcularResumoPagamento() {
    const ordenados = ordenarAssentos(assentosSelecionados);
    const quantidade = ordenados.length;
    const total = quantidade * PRECO_UNITARIO;
    const nomeFilme = CATALOGO_FILMES[filmeSelecionado].titulo;

    resumoFilme.textContent = nomeFilme;
    resumoHorario.textContent = horarioSelecionado;
    resumoAssentos.textContent = ordenados.join(", ");
    resumoQuantidade.textContent = quantidade;
    resumoTotal.textContent = formatarMoeda(total);
}


function finalizarCompra() {
    const ordenados = ordenarAssentos(assentosSelecionados);
    const quantidade = ordenados.length;
    const total = quantidade * PRECO_UNITARIO;
    const nomeFilme = CATALOGO_FILMES[filmeSelecionado].titulo;
    const pagamentoMarcado = document.querySelector('input[name="pagamento"]:checked');
    const formaPagamento = pagamentoMarcado ? pagamentoMarcado.value : "Pix";
    const codigoReserva = `#CINE-${Math.floor(1000 + Math.random() * 9000)}`;

    if (!assentosOcupados[filmeSelecionado]) {
        assentosOcupados[filmeSelecionado] = {};
    }
    if (!assentosOcupados[filmeSelecionado][horarioSelecionado]) {
        assentosOcupados[filmeSelecionado][horarioSelecionado] = [];
    }

    ordenados.forEach((codigo) => {
        if (!assentosOcupados[filmeSelecionado][horarioSelecionado].includes(codigo)) {
            assentosOcupados[filmeSelecionado][horarioSelecionado].push(codigo);
        }
    });

    finalFilme.textContent = `${nomeFilme} (${codigoReserva})`;
    finalHorario.textContent = horarioSelecionado;
    finalAssentos.textContent = ordenados.join(", ");
    finalPagamento.textContent = formaPagamento;
    finalTotal.textContent = formatarMoeda(total);

    irParaTela(5);
}


btnLimparSelecao.addEventListener("click", () => {
    assentosSelecionados = [];
    lugares.forEach((lugar) => {
        if (lugar.classList.contains("selecionada")) {
            lugar.classList.remove("selecionada");
            lugar.classList.add("livre");
        }
    });
    atualizarPainelSala();
});


botoesEscolher.forEach((botao) => {
    botao.addEventListener("click", () => {
        selecionarFilme(botao.dataset.filme);
    });
});


botoesHorario.forEach((botao) => {
    botao.addEventListener("click", () => {
        botoesHorario.forEach((btn) => btn.classList.remove("ativo"));
        botao.classList.add("ativo");
        horarioSelecionado = botao.dataset.horario;
    });
});


btnConfirmarSessao.addEventListener("click", () => {
    if (!horarioSelecionado) {
        alert("Selecione um horário antes de confirmar a sessão.");
        return;
    }

    carregarMapaSala();
    irParaTela(3);
});


lugares.forEach((lugar) => {
    lugar.addEventListener("click", () => {
        alternarPoltrona(lugar);
    });
});


btnConfirmarSelecao.addEventListener("click", () => {
    if (assentosSelecionados.length === 0) {
        alert("Selecione pelo menos uma poltrona livre para continuar.");
        return;
    }

    calcularResumoPagamento();
    irParaTela(4);
});
btnFinalizarReserva.addEventListener("click", () => {
    finalizarCompra();
});


btnInicio.addEventListener("click", () => {
    horarioSelecionado = null;
    assentosSelecionados = [];
    irParaTela(1);
});


botoesVoltar.forEach((botao) => {
    botao.addEventListener("click", () => {
        const destino = Number(botao.dataset.destino);

        if (document.getElementById("tela-3").style.display === "block") {
            assentosSelecionados = [];
        }

        irParaTela(destino);
    });
});


irParaTela(1);
