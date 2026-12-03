let juego;
let instrucciones;
let creditos;
let pantalla = "instrucciones";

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
  instrucciones = new Instrucciones(imgInstrucciones);
  creditos = new Creditos(imgCreditos);
  juego = new Juego(spriteJugador, spriteGuardia, fondo, imgGana, imgPierde);
}

function draw() {
  if (pantalla == "instrucciones") {
    instrucciones.dibujar();
  } else if (pantalla == "juego") {
    juego.actualizar();
    juego.dibujar();
  } else if (pantalla == "creditos") {
    creditos.dibujar();
  }
}

function mousePressed() {
  if (pantalla == "instrucciones") {
    if (instrucciones.manejarClic())
    {
      pantalla = "juego";
    }
  } else if (pantalla == "juego") {
    let proximaPantalla = juego.manejarClic();
    if (proximaPantalla == "creditos") {
      pantalla = "creditos";
    }
  } else if (pantalla == "creditos") {
    if (creditos.manejarClic()) {
      juego.reiniciar();
      pantalla = "instrucciones";
    }
  }
}
