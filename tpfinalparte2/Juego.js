class Juego {
  constructor() {
    this.spriteJugador = spriteJugador;
    this.spriteGuardia = spriteGuardia;
    this.fondo = fondo;
    this.imgGana = imgGana;
    this.imgPierde = imgPierde;
    this.instrucciones = new Instrucciones(imgInstrucciones);
    this.creditos = new Creditos(imgCreditos);
    this.botonReiniciar = new Boton(300, 250, 200, 50, "Reiniciar");
    this.botonCreditos = new Boton(300, 310, 200, 50, "Creditos");
    this.pantalla = "instrucciones";
    this.reiniciar();
  }

  reiniciar() {
    this.guardias = [];
    this.crearGuardias();
    this.crearJugador();
    this.contadorDeVidas = new ContadorVidas();
    this.contadorDeVueltas = new ContadorVueltas();
  }

  perdio() {
    return this.contadorDeVidas.sinVidas();
  }

  gano() {
    return this.contadorDeVueltas.terminado();
  }

  estaTerminado() {
    return this.perdio() || this.gano();
  }

  actualizar() {
    if (this.pantalla == "juego" && !this.estaTerminado()) {
      if (keyIsDown(UP_ARROW)) {
        this.jugador.moverseArriba();
      }
      if (keyIsDown(DOWN_ARROW)) {
        this.jugador.moverseAbajo();
      }
      this.jugador.scrollingDerecha();
      this.detectarColisiones();
      this.comprobarVuelta();
    }
  }

  dibujar() {
    if (this.pantalla == "instrucciones") {
      this.instrucciones.dibujar();
    } else if (this.pantalla == "creditos") {
      this.creditos.dibujar();
    } else {
      this.dibujarPartida();
    }
  }

  dibujarPartida() {
    if (this.perdio()) {
      this.derrota();
    } else if (this.gano()) {
      this.victoria();
    } else {
      image(this.fondo, 0, 0, 800, 400);
      this.jugador.dibujar();
      for (let i = 0; i < this.guardias.length; i++) {
        this.guardias[i].dibujar();
      }
      this.contadorDeVidas.dibujar();
      this.contadorDeVueltas.dibujar();
    }
  }

  mousePressed() {
    if (this.pantalla == "instrucciones") {
      if (this.instrucciones.manejarClic()) {
        this.pantalla = "juego";
      }
    } else if (this.pantalla == "creditos") {
      if (this.creditos.manejarClic()) {
        this.reiniciar();
        this.pantalla = "instrucciones";
      }
    } else {
      if (this.estaTerminado()) {
        if (this.botonReiniciar.fueClickeado()) {
          this.reiniciar();
        } else if (this.botonCreditos.fueClickeado()) {
          this.pantalla = "creditos";
        }
      }
    }
  }

  crearGuardias() //dependiendo el resultado de la variable del for va hacer la posX de guardia
  {
    this.guardias = [];
    for (let i = 0; i < 4; i++) {
      let desde = 150 + i * 150;
      let hasta = desde + 90;
      let posX = random(desde, hasta);
      this.guardias.push(new Guardia(posX, this.spriteGuardia));
    }
  }

  crearJugador() {
    this.jugador = new Jugador(this.spriteJugador);
  }

  detectarColisiones() {
    for (let i = 0; i < this.guardias.length; i++)//si este guardia se superpuso entonces ejecuta si "si no verifica si ell siguente guardia si se superpuso asi con los 4 
    {
      let guardia = this.guardias[i];// i del for no del indice//"el for recorre el arreglo de guardias para saber si ese guardia con determinada posicion se superpone con la del jugador 
      if (
        guardia.colisiono == false &&
        this.jugador.posX < guardia.posX + guardia.tam &&
        this.jugador.posX + this.jugador.tam > guardia.posX &&
        this.jugador.posY < guardia.posY + guardia.tam &&
        this.jugador.posY + this.jugador.tam > guardia.posY
      ) {
        this.contadorDeVidas.restarVida();
        guardia.colisiono = true;
      }
    }
  }

  comprobarVuelta() {
    if (this.jugador.posX >= 800) {
      this.contadorDeVueltas.sumarVuelta();
      this.jugador.posX = 0;
      if (this.contadorDeVueltas.terminado() == false) {
        this.crearGuardias();
      }
    }
  }

  mostrarFinDeJuego(imagenFinal) {
    image(imagenFinal, 0, 0, 800, 400);
    this.botonReiniciar.dibujar();
    this.botonCreditos.dibujar();
  }

  victoria() {
    this.mostrarFinDeJuego(this.imgGana);
  }

  derrota() {
    this.mostrarFinDeJuego(this.imgPierde);
  }
}
