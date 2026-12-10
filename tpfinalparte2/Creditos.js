class Creditos {
  constructor(imagenFondo) {
    this.imagenFondo = imagenFondo;
    this.botonVolver = new Boton(300, 310, 200, 50, "Volver al Inicio");
  }

  dibujar() {
    image(this.imagenFondo, 0, 0, 800, 400);
    fill(255);
    textAlign(CENTER, CENTER);
    textSize(35);
    text("CREDITOS", 400, 80);
    textSize(20);
    text("Alumnos: Santiago Casado - Nicanor Garcia", 400, 160);
    text("Profesor: Leonardo Garay", 400, 200);
    text("PMIW", 400, 230);
    text("Comision 5", 400, 270);
    textAlign(LEFT, BASELINE);
    this.botonVolver.dibujar();
  }

  manejarClic() {
    if (this.botonVolver.fueClickeado()) {
      return "instrucciones";
    }
    return null;
  }
}
