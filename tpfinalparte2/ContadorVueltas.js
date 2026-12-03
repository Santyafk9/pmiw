class ContadorVueltas {
  constructor() {
    this.vueltas = 0;
    this.maxVueltas = 5;
  }

  dibujar() {
    fill(0);
    noStroke();
    textSize(16);
    text("Progreso", 640, 25);
    fill(200);
    stroke(0);
    rect(640, 32, 120, 16, 8);

    noStroke();
    fill(0, 200, 0);
    let anchoBarra = (this.vueltas / this.maxVueltas) * 120;
    rect(640, 32, anchoBarra, 16, 8);
  }

  sumarVuelta() 
  {
    this.vueltas++;
  }

  terminado() 
  {
    return this.vueltas >= this.maxVueltas;
  }
}
