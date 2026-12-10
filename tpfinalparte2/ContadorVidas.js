class ContadorVidas {
  constructor() {
    this.posX = 20;
    this.posY = 30;
    this.vidas = 3;
  }

  dibujar() {
    fill(0);
    textSize(20);
    text("Vidas: " + this.vidas, this.posX, this.posY);
  }

  restarVida() {
    if (this.vidas > 0)
      this.vidas--; 
    }
  
  sinVidas() {
    return this.vidas <= 0;
  }
}
