/*
primeiro forma de escrever

let titulo = document.querySelector("h1");
titulo.innerHTML = "Jogo do Numero secreto";

let paragrafo = document.querySelector("p");
paragrafo.innerHTML = "Escolha um numero entre 1 e 10";
*/
let listaDeNumerosSorteados = [];
let numeroLimite = 10;
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1;

function exibirNaTela(tag, texto) {
  let campo = document.querySelector(tag);
  campo.innerHTML = texto;

  //responsiveVoice.speak(texto, "Brazilian Portuguese Female", { rate: 1.2 });

  if ("speechSynthesis" in window) {
    let utterance = new SpeechSynthesisUtterance(texto);
    utterance.lang = "pt-BR";
    utterance.rate = 1.2;
    window.speechSynthesis.speak(utterance);
  } else {
    console.log("Web Speech API não suportada neste navegador.");
  }
}

function exibirMensagemInicial() {
  exibirNaTela("h1", "Jogo do Numero secreto");
  exibirNaTela("p", "Escolha um numero entre 1 e 10");
}
exibirMensagemInicial();

function verificarChute() {
  let chute = document.querySelector("input").value;

  if (chute == numeroSecreto) {
    exibirNaTela("h1", "Acertou!");
    let palavraTentativa = tentativas > 1 ? "Tentativas" : "Tentativa";
    let mensagemTentativas = `Você descobriu o numero secreto com ${tentativas} ${palavraTentativa}`;
    exibirNaTela("p", mensagemTentativas);

    document.getElementById("reiniciar").removeAttribute("disabled");
  } else {
    if (chute > numeroSecreto) {
      exibirNaTela("p", "Numero Secreto é menor");
    } else {
      exibirNaTela("p", "Numero secreto é maior");
    }
  }
  tentativas++;
  limparCampo();
}

function gerarNumeroAleatorio() {
  let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
  let quantidadeDeElementosNaLista = listaDeNumerosSorteados.length;

  if (quantidadeDeElementosNaLista == numeroLimite) {
    listaDeNumerosSorteados = [];
  }
  if (listaDeNumerosSorteados.includes(numeroEscolhido)) {
    return gerarNumeroAleatorio();
  } else {
    listaDeNumerosSorteados.push(numeroEscolhido);
    return numeroEscolhido;
  }
}
function limparCampo() {
  chute = document.querySelector("input");
  chute.value = "";
}

function reiniciarJogo() {
  numeroSecreto = gerarNumeroAleatorio();
  tentativas = 1;
  limparCampo();
  exibirMensagemInicial();
  document.getElementById("reiniciar").setAttribute("disabled", true);
}
