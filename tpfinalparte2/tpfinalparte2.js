let juego;

let spriteJugador;
let spriteGuardia;
let fondo;
let imgInstrucciones;
let imgCreditos;
let imgGana;
let imgPierde;

function preload() {
  spriteJugador = loadImage("assets/jugador.png");
  spriteGuardia = loadImage("assets/guardia.png");
  fondo = loadImage("assets/fondo.png");
  imgInstrucciones = loadImage("assets/instrucciones.png");
  imgCreditos = loadImage("assets/creditos.png");
  imgGana = loadImage("assets/gana.png");
  imgPierde = loadImage("assets/pierde.png");
}

function setup() {
  createCanvas(800, 400);
  juego = new Juego();
}

function draw() {
  juego.actualizar();
  juego.dibujar();
}

function mousePressed() {
    juego.mousePressed();
}
