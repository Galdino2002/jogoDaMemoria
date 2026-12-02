
// ELEMENTOS HTML

const telaInicial = document.querySelector("#telaInicial");
const telaJogo = document.querySelector("#telaJogo");
const telaFinal = document.querySelector("#telaFinal");

const btnIniciar = document.querySelector("#btnIniciar");
const btnReiniciar = document.querySelector("#btnReiniciar");

const container = document.querySelector("#container");

const score1 = document.querySelector("#score1");
const score2 = document.querySelector("#score2");

const tempo = document.querySelector("#tempo");
const vezJogada = document.querySelector("#vezJogada");


// LINGUAGENS DO JOGO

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


// VARIAVEIS DO JOGO

let primeiraCarta = null;
let segundaCarta = null;

let bloquearCartas = false;

let jogadorAtual = 1;

let pontosJogador1 = 0;
let pontosJogador2 = 0;

let paresEncontrados = 0;

let segundos = 0;
let cronometro = null;


// INICIAR JOGO

btnIniciar.addEventListener("click", iniciarPartida);

btnReiniciar.addEventListener("click", iniciarPartida);


function iniciarPartida() {

  // MOSTRAR TELA DO JOGO

  telaInicial.hidden = true;
  telaFinal.hidden = true;
  telaJogo.hidden = false;


  // REINICIAR VARIAVEIS

  primeiraCarta = null;
  segundaCarta = null;

  bloquearCartas = false;

  jogadorAtual = 1;

  pontosJogador1 = 0;
  pontosJogador2 = 0;

  paresEncontrados = 0;

  segundos = 0;


  // ATUALIZAR INFORMAÇÕES

  score1.textContent = 0;
  score2.textContent = 0;

  tempo.textContent = "00:00";

  vezJogada.textContent = "Vez do jogador 1";


  // PARAR CRONOMETRO ANTERIOR

  clearInterval(cronometro);


  // EMBARALHAR CARTAS

  iniciarJogo();


  // INICIAR CRONOMETRO

  cronometro = setInterval(atualizarTempo, 1000);

}


// EMBARALHAR E CRIAR CARTAS

function iniciarJogo() {

  container.innerHTML = "";

  const cartasEmbaralhadas = [...linguagens];

  cartasEmbaralhadas.sort(() => Math.random() - 0.5);


  cartasEmbaralhadas.forEach((linguagem) => {

    const novaDiv = document.createElement("div");

    novaDiv.classList.add("carta");

    novaDiv.textContent = "?";

    novaDiv.dataset.linguagem = linguagem;


    // EVENTO DE CLIQUE

    novaDiv.addEventListener("click", () => {

      revelarCarta(novaDiv);

    });


    container.appendChild(novaDiv);

  });

}


// REVELAR CARTA

function revelarCarta(carta) {

  // IMPEDIR CLIQUES INDEVIDOS

  if (bloquearCartas) {
    return;
  }

  // IMPEDIR CLICAR NA MESMA CARTA

  if (carta === primeiraCarta) {
    return;
  }

  // IMPEDIR CLICAR EM CARTA JÁ COMBINADA

  if (carta.classList.contains("combinada")) {
    return;
  }


  carta.textContent = carta.dataset.linguagem;

  carta.classList.add("revelada");


  // PRIMEIRA CARTA

  if (primeiraCarta === null) {

    primeiraCarta = carta;

    return;

  }


  // SEGUNDA CARTA

  segundaCarta = carta;

  bloquearCartas = true;


  // COMPARAR CARTAS

  compararCartas();

}


// COMPARAR CARTAS

function compararCartas() {

  const linguagem1 = primeiraCarta.dataset.linguagem;
  const linguagem2 = segundaCarta.dataset.linguagem;


  // SE AS CARTAS FOREM IGUAIS

  if (linguagem1 === linguagem2) {

    primeiraCarta.classList.add("combinada");
    segundaCarta.classList.add("combinada");

    paresEncontrados++;

    // ADICIONAR PONTO AO JOGADOR ATUAL

    if (jogadorAtual === 1) {

      pontosJogador1++;

      score1.textContent = pontosJogador1;

    } else {

      pontosJogador2++;

      score2.textContent = pontosJogador2;

    }


    // LIMPAR CARTAS SELECIONADAS

    limparSelecao();


    // VERIFICAR SE O JOGO TERMINOU

    if (paresEncontrados === 8) {

      finalizarJogo();

    }

  } else {

    // SE AS CARTAS FOREM DIFERENTES

    setTimeout(() => {

      primeiraCarta.textContent = "?";
      segundaCarta.textContent = "?";

      primeiraCarta.classList.remove("revelada");
      segundaCarta.classList.remove("revelada");


      // TROCAR JOGADOR

      trocarJogador();


      // LIBERAR CARTAS

      limparSelecao();

    }, 1000);

  }

}


// LIMPAR CARTAS SELECIONADAS

function limparSelecao() {

  primeiraCarta = null;
  segundaCarta = null;

  bloquearCartas = false;

}


// TROCAR JOGADOR

function trocarJogador() {

  if (jogadorAtual === 1) {

    jogadorAtual = 2;

  } else {

    jogadorAtual = 1;

  }

  vezJogada.textContent = "Vez do jogador " + jogadorAtual;

}


// CRONOMETRO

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


// FINALIZAR JOGO

function finalizarJogo() {

  clearInterval(cronometro);


  // ESCONDER TELA DO JOGO

  telaJogo.hidden = true;

  telaFinal.hidden = false;


  // MOSTRAR PONTUAÇÃO

  document.querySelector("#resultado1").textContent = pontosJogador1;

  document.querySelector("#resultado2").textContent = pontosJogador2;


  // MOSTRAR TEMPO FINAL

  document.querySelector("#tempoFinal").textContent = tempo.textContent;


  // VERIFICAR VENCEDOR

  const resultado = document.querySelector("#resultado");
  const mensagemFinal = document.querySelector("#mensagemFinal");


  if (pontosJogador1 > pontosJogador2) {

    resultado.textContent = "Jogador 1 venceu!";

    mensagemFinal.textContent =
      "Parabéns! O jogador 1 encontrou mais pares.";

  } else if (pontosJogador2 > pontosJogador1) {

    resultado.textContent = "Jogador 2 venceu!";

    mensagemFinal.textContent =
      "Parabéns! O jogador 2 encontrou mais pares.";

  } else {

    resultado.textContent = "Empate!";

    mensagemFinal.textContent =
      "Os dois jogadores tiveram a mesma pontuação.";

  }

}
