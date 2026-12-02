
// guarda referências aos elementos usados pela lógica do jogo

const telaInicial = document.querySelector("#telaInicial");
const telaJogo = document.querySelector("#telaJogo");
const telaFinal = document.querySelector("#telaFinal");

const btnIniciar = document.querySelector("#btnIniciar");
const btnJogarNovamente = document.querySelector("#btnJogarNovamente");

const container = document.querySelector("#container");
const historicoBody = document.querySelector("#historicoBody");

const score1 = document.querySelector("#score1");
const score2 = document.querySelector("#score2");

const painelJogador1 = document.querySelector("#jogador1");
const painelJogador2 = document.querySelector("#jogador2");

const tempo = document.querySelector("#tempo");
const vezJogada = document.querySelector("#vezJogada");


// lista os oito pares que serão colocados no tabuleiro

const linguagens = [
  "JavaScript",
  "TypeScript",
  "Python",
  "Java",
  "C++",
  "PHP",
  "Ruby",
  "C#",
  "JavaScript",
  "TypeScript",
  "Python",
  "Java",
  "C++",
  "PHP",
  "Ruby",
  "C#"
];


// mantém o estado atual da partida, dos jogadores e do cronômetro

let primeiraCarta = null;
let segundaCarta = null;

let bloquearCartas = false;

let jogadorAtual = 1;

let pontosJogador1 = 0;
let pontosJogador2 = 0;

let paresEncontrados = 0;

let segundos = 0;
let cronometro = null;
let historico = [];


// liga os botões de início e de nova partida à rotina de preparação

btnIniciar.addEventListener("click", iniciarPartida);

btnJogarNovamente.addEventListener("click", iniciarPartida);


// mostra o tabuleiro, reinicia os dados da partida e inicia o cronômetro
function iniciarPartida() {

  telaInicial.hidden = true;
  telaFinal.hidden = true;
  telaJogo.hidden = false;

  primeiraCarta = null;
  segundaCarta = null;

  bloquearCartas = false;

  jogadorAtual = 1;
  atualizarDestaqueJogador();

  pontosJogador1 = 0;
  pontosJogador2 = 0;

  paresEncontrados = 0;

  segundos = 0;


  score1.textContent = 0;
  score2.textContent = 0;

  tempo.textContent = "00:00";

  vezJogada.textContent = "Vez do jogador 1";


  clearInterval(cronometro);

  iniciarJogo();

  cronometro = setInterval(atualizarTempo, 1000);

}


// embaralha os pares e cria as cartas clicáveis do tabuleiro
function iniciarJogo() {

  container.innerHTML = "";

  const cartasEmbaralhadas = [...linguagens];

  for (let i = cartasEmbaralhadas.length - 1; i > 0; i--) {
    const indiceAleatorio = Math.floor(Math.random() * (i + 1));
    [cartasEmbaralhadas[i], cartasEmbaralhadas[indiceAleatorio]] =
      [cartasEmbaralhadas[indiceAleatorio], cartasEmbaralhadas[i]];
  }


  cartasEmbaralhadas.forEach((linguagem) => {

    const novaDiv = document.createElement("div");

    novaDiv.classList.add("carta");

    novaDiv.textContent = "?";

    novaDiv.dataset.linguagem = linguagem;


    novaDiv.addEventListener("click", () => {

      revelarCarta(novaDiv);

    });


    container.appendChild(novaDiv);

  });

}


// valida o clique, revela a carta e inicia a comparação do par
function revelarCarta(carta) {

  if (bloquearCartas) {
    return;
  }

  if (carta === primeiraCarta) {
    return;
  }

  if (carta.classList.contains("combinada")) {
    return;
  }


  carta.textContent = carta.dataset.linguagem;

  carta.classList.add("revelada");


  if (primeiraCarta === null) {

    primeiraCarta = carta;

    return;

  }


  segundaCarta = carta;
  bloquearCartas = true;

  compararCartas();

}


// marca os pares encontrados, atualiza os pontos ou troca o turno
function compararCartas() {

  const linguagem1 = primeiraCarta.dataset.linguagem;
  const linguagem2 = segundaCarta.dataset.linguagem;

  if (linguagem1 === linguagem2) {

    primeiraCarta.classList.add("combinada");
    segundaCarta.classList.add("combinada");

    paresEncontrados++;

    if (jogadorAtual === 1) {

      pontosJogador1++;

      score1.textContent = pontosJogador1;

    } else {

      pontosJogador2++;

      score2.textContent = pontosJogador2;

    }


    limparSelecao();

    if (paresEncontrados === 8) {

      finalizarJogo();

    }

  } else {

    setTimeout(() => {

      primeiraCarta.textContent = "?";
      segundaCarta.textContent = "?";

      primeiraCarta.classList.remove("revelada");
      segundaCarta.classList.remove("revelada");


      trocarJogador();

      limparSelecao();

    }, 800);

  }

}


// limpa as cartas selecionadas e libera novos cliques
function limparSelecao() {

  primeiraCarta = null;
  segundaCarta = null;

  bloquearCartas = false;

}


// alterna o turno e destaca o painel do jogador atual
function trocarJogador() {

  if (jogadorAtual === 1) {

    jogadorAtual = 2;

  } else {

    jogadorAtual = 1;

  }

  vezJogada.textContent = "Vez do jogador " + jogadorAtual;
  atualizarDestaqueJogador();

}


// aplica a cor de destaque somente ao painel de quem está jogando
function atualizarDestaqueJogador() {

  painelJogador1.classList.toggle("ativo", jogadorAtual === 1);
  painelJogador2.classList.toggle("ativo", jogadorAtual === 2);

}


// incrementa o tempo e o exibe no formato de minutos e segundos
function atualizarTempo() {

  segundos++;

  let minutos = Math.floor(segundos / 60);

  let segundosRestantes = segundos % 60;


  let tempoFormatado =
    String(minutos).padStart(2, "0") +
    ":" +
    String(segundosRestantes).padStart(2, "0");


  tempo.textContent = tempoFormatado;

}


// para o cronômetro, registra o resultado e mostra o histórico
function finalizarJogo() {

  clearInterval(cronometro);

  const dataHora = new Date().toLocaleString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });

  historico.push({
    partida: `#${historico.length + 1}`,
    placar: `${pontosJogador1} x ${pontosJogador2}`,
    tempoTotal: tempo.textContent,
    dataHora
  });

  renderizarHistorico();

  setTimeout(() => {
    telaJogo.hidden = true;
    telaFinal.hidden = false;
  }, 600);
}


// atualiza a tabela com todas as partidas da sessão
function renderizarHistorico() {

  historicoBody.innerHTML = "";

  historico.forEach((partida) => {
    const linha = document.createElement("tr");

    [partida.partida, partida.placar, partida.tempoTotal, partida.dataHora]
      .forEach((valor) => {
        const celula = document.createElement("td");
        celula.textContent = valor;
        linha.appendChild(celula);
      });

    historicoBody.appendChild(linha);
  });
}
