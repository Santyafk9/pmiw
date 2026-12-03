class Guardia {
  constructor(posX, sprite) 
  {
    this.posX = posX;
    this.posY = random([200, 300]);
    this.tam = 50;
    this.sprite = sprite;
    this.colisiono = false;
  }

  dibujar() {
    image(this.sprite, this.posX, this.posY, this.tam, this.tam);
  }
}
