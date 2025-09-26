const canvas = document.getElementById('gamecanvas');
const ctx = canvas.getContext('2d');

//variaveis de personagens e fisica
let jogador = {
    x: 0,
    y: 0,
    largura: 50,
    altura: 50,
    velocidadeX: 0,
    velocidadeY: 0,
    pulando: false
};

