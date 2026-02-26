let listaNumeroSorteado = []
let numeroLimite = 10
let numeroSecreto = randomNumber();
let tentativas = 1

function exibirNaTela(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate:1.2});
}
mensagemBemVindo();
function mensagemBemVindo() {
    exibirNaTela('h1', 'Jogo do numero secreto');
    exibirNaTela('p', 'Escolha um numero de 1 a 10');
}

function verificarChute() {
    let chute = document.querySelector ('input').value;

    if (chute == numeroSecreto) {
        exibirNaTela('h1','Conseguiu!');
        let mensagemTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
        let mensagemAcerto = `Parabéns, você acertou com ${tentativas} ${mensagemTentativa}`;
        exibirNaTela('p',mensagemAcerto);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        if (chute > numeroSecreto){
            exibirNaTela('p', 'o numero secreto é menor');
        } else {
            exibirNaTela('p', 'o numero secreto é maior');
        }
        tentativas++
        limparCampo()
    }
}

function randomNumber(){
    let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
    let quantidadeElementos = listaNumeroSorteado.length

    if (quantidadeElementos == numeroLimite) {
        listaNumeroSorteado = []
    }

    if(listaNumeroSorteado.includes(numeroEscolhido)) {
        return randomNumber();
    } else {
        listaNumeroSorteado.push(numeroEscolhido);
        console.log(listaNumeroSorteado);
        return numeroEscolhido;
    }
}
function limparCampo() {
    chute = document.querySelector('input');
    chute.value = '';
}
function reiniciarJogo() {
    numeroSecreto = randomNumber()
    limparCampo()
    tentativas = 1
    mensagemBemVindo()
    document.getElementById('reiniciar').setAttribute('disabled',true);
}