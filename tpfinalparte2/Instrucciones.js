class Instrucciones {
  constructor(imagenFondo) {
    this.imagenFondo = imagenFondo;
    this.botonEmpezar = new Boton(300, 310, 200, 50, "¡Empezar!");
  }

  dibujar() {
    image(this.imagenFondo, 0, 0, 800, 400);
    fill(255);//por que este fill determina el color del texto ??? y no del fondoo de istrucciones por ej ??
    textAlign(CENTER, CENTER);
    textSize(35);
    text("INSTRUCCIONES", 400, 80);
    textSize(20);
    text("Esquiva a los guardias", 400, 160);
    text("Flecha ARRIBA: subir", 400, 200);
    text("Flecha ABAJO: bajar", 400, 230);
    text("Completa la barra de progreso para ganar", 400, 270);
    textAlign(LEFT, BASELINE);
    this.botonEmpezar.dibujar();
  }

  manejarClic() {
    if (this.botonEmpezar.fueClickeado()) {
      return "juego";
    }
    return null;
  }
}
