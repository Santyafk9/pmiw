class Boton {
  constructor(x, y, ancho, alto, texto) {
    this.x = x;
    this.y = y;
    this.ancho = ancho;
    this.alto = alto;
    this.texto = texto;
  }

  dibujar() {
    if (this.estaEncima()) {
      fill(200);
    } else {
      fill(255);
    }
    stroke(0);
    rect(this.x, this.y, this.ancho, this.alto, 10);
    fill(0);
    noStroke();
    textSize(20);
    textAlign(CENTER, CENTER);
    text(this.texto, this.x + this.ancho / 2, this.y + this.alto / 2);
    textAlign(LEFT, BASELINE);
  }

  estaEncima() {
    return mouseX > this.x &&
           mouseX < this.x + this.ancho &&
           mouseY > this.y &&
           mouseY < this.y + this.alto;
  }

  fueClickeado() {
    return mouseIsPressed && this.estaEncima();
  }
}
