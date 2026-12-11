// PREÇO UNITÁRIO DO INGRESSO
const PRECO_UNITARIO = 20.0;

// DADOS DOS FILMES EM CARTAZ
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
    odisseia: {
        titulo: "A Odisseia",
        info: "Gênero: Épico / Ação / Fantasia | Duração: 173 min",
        descricao: "Após dez anos lutando na Guerra de Troia, o astuto rei Odisseu inicia uma perigosa jornada de volta para casa. Para reencontrar sua esposa Penélope e seu filho Telêmaco na ilha de Ítaca, ele precisará sobreviver a tempestades implacáveis, criaturas mitológicas e à fúria dos deuses — em uma travessia onde sua inteligência será sua única arma.",
        imagem: "img/a odisseia.jpg"
    }
};

// VARIÁVEIS DE ESTADO (MEMÓRIA DA APLICAÇÃO)
let filmeSelecionado = "avatar";
let horarioSelecionado = null;
let assentosSelecionados = [];

// ASSENTOS OCUPADOS SEPARADOS POR FILME E HORÁRIO
const assentosOcupados = {
    avatar: {
        "16:00": ["A3", "A4", "C5"],
        "20:30": ["B2", "B3", "D6"]
    },
    encanto: {
        "16:00": ["A1", "A2", "E4"],
        "20:30": ["C1", "C2", "C3"]
    },
    odisseia: {
        "16:00": ["D3", "D4", "E7"],
        "20:30": ["A6", "A7", "B5"]
    }
};

// ELEMENTOS DO DOM
const telas = document.querySelectorAll(".tela-etapa");
const botoesEscolher = document.querySelectorAll(".btn-escolher");
const botoesVoltar = document.querySelectorAll(".btn-voltar");
const botoesHorario = document.querySelectorAll(".btn-horario");
const btnConfirmarSessao = document.getElementById("btn-confirmar-sessao");
const lugares = document.querySelectorAll(".lugar");
const btnLimparSelecao = document.getElementById("btn-limpar-selecao");
const btnConfirmarSelecao = document.getElementById("btn-confirmar-selecao");
const btnFinalizarReserva = document.getElementById("btn-finalizar-reserva");
const btnInicio = document.getElementById("btn-inicio");

// ELEMENTOS DE EXIBIÇÃO (TELAS 2, 3, 4 E 5)
const detalheImg = document.getElementById("detalhe-img");
const detalheTitulo = document.getElementById("detalhe-titulo");
const detalheInfo = document.getElementById("detalhe-info");
const detalheDescricao = document.getElementById("detalhe-descricao");

const salaFilmeHorario = document.getElementById("sala-filme-horario");
const salaAssentosLista = document.getElementById("sala-assentos-lista");
const salaSubtotal = document.getElementById("sala-subtotal");

const resumoFilme = document.getElementById("resumo-filme");
const resumoHorario = document.getElementById("resumo-horario");
const resumoAssentos = document.getElementById("resumo-assentos");
const resumoQuantidade = document.getElementById("resumo-quantidade");
const resumoTotal = document.getElementById("resumo-total");

const finalCodigo = document.getElementById("final-codigo");
const finalFilme = document.getElementById("final-filme");
const finalHorario = document.getElementById("final-horario");
const finalAssentos = document.getElementById("final-assentos");
const finalPagamento = document.getElementById("final-pagamento");
const finalTotal = document.getElementById("final-total");

// FORMATA VALOR EM REAIS (R$)
function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// ORDENA ASSENTOS ALFABETICAMENTE (EX: A1, A2, B5)
function ordenarAssentos(lista) {
    return [...lista].sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
}

// ATUALIZA O PAINEL AO VIVO DA TELA 3
function atualizarPainelSala() {
    const ordenados = ordenarAssentos(assentosSelecionados);
    const qtd = ordenados.length;
    const subtotal = qtd * PRECO_UNITARIO;
    const nomeFilme = CATALOGO_FILMES[filmeSelecionado].titulo;

    salaFilmeHorario.textContent = `${nomeFilme} (${horarioSelecionado || ""})`;
    salaAssentosLista.textContent = qtd > 0 ? ordenados.join(", ") : "Nenhuma";
    salaSubtotal.textContent = formatarMoeda(subtotal);
    btnLimparSelecao.style.display = qtd > 0 ? "inline-block" : "none";
}

// CONTROLA QUAL TELA (<section>) FICA VISÍVEL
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

// CARREGA INFORMAÇÕES DO FILME NA TELA 2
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

// CARREGA O MAPA DA SALA PARA O FILME E HORÁRIO ESCOLHIDOS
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

// ALTERNA POLTRONA ENTRE LIVRE E SELECIONADA (RF02 / RF03)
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

// ATUALIZA OS DADOS DO RESUMO NA TELA 4 (RF05)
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

// FINALIZA A COMPRA E GERA CÓDIGO DO INGRESSO (RF06)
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

    finalCodigo.textContent = codigoReserva;
    finalFilme.textContent = nomeFilme;
    finalHorario.textContent = horarioSelecionado;
    finalAssentos.textContent = ordenados.join(", ");
    finalPagamento.textContent = formaPagamento;
    finalTotal.textContent = formatarMoeda(total);

    irParaTela(5);
}

// EVENTO: LIMPAR SELEÇÃO NA TELA 3 (RF07)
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

// EVENTOS: TELA 1 -> TELA 2
botoesEscolher.forEach((botao) => {
    botao.addEventListener("click", () => {
        selecionarFilme(botao.dataset.filme);
    });
});

// EVENTOS: ESCOLHA DE HORÁRIO NA TELA 2
botoesHorario.forEach((botao) => {
    botao.addEventListener("click", () => {
        botoesHorario.forEach((btn) => btn.classList.remove("ativo"));
        botao.classList.add("ativo");
        horarioSelecionado = botao.dataset.horario;
    });
});

// EVENTO: CONFIRMAR SESSÃO (TELA 2 -> TELA 3)
btnConfirmarSessao.addEventListener("click", () => {
    if (!horarioSelecionado) {
        alert("Selecione um horário antes de confirmar a sessão.");
        return;
    }

    carregarMapaSala();
    irParaTela(3);
});

// EVENTOS: CLIQUE NAS POLTRONAS (TELA 3)
lugares.forEach((lugar) => {
    lugar.addEventListener("click", () => {
        alternarPoltrona(lugar);
    });
});

// EVENTO: CONFIRMAR SELEÇÃO (TELA 3 -> TELA 4)
btnConfirmarSelecao.addEventListener("click", () => {
    if (assentosSelecionados.length === 0) {
        alert("Selecione pelo menos uma poltrona livre para continuar.");
        return;
    }

    calcularResumoPagamento();
    irParaTela(4);
});

// EVENTO: FINALIZAR RESERVA (TELA 4 -> TELA 5)
btnFinalizarReserva.addEventListener("click", () => {
    finalizarCompra();
});

// EVENTO: VOLTAR PARA A TELA INICIAL (TELA 5 -> TELA 1)
btnInicio.addEventListener("click", () => {
    horarioSelecionado = null;
    assentosSelecionados = [];
    irParaTela(1);
});

// EVENTOS: BOTÕES VOLTAR (RF07)
botoesVoltar.forEach((botao) => {
    botao.addEventListener("click", () => {
        const destino = Number(botao.dataset.destino);

        if (document.getElementById("tela-3").style.display === "block") {
            assentosSelecionados = [];
        }

        irParaTela(destino);
    });
});

// INICIALIZA NA TELA 1
irParaTela(1);