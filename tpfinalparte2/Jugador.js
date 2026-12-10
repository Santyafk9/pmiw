class Jugador {
  constructor(sprite) {
    this.posX = 20;
    this.posY = 300;
    this.tam = 50;
    this.sprite = sprite;
  }

  dibujar() {
    image(this.sprite, this.posX, this.posY, this.tam, this.tam);
  }

  moverseArriba() {
    this.posY = 200;
  }

  moverseAbajo() {
    this.posY = 300;
  }

  scrollingDerecha() {
    this.posX += 2;
  }
}
