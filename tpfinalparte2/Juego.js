class Juego {
  constructor(spriteJugador, spriteGuardia, imgFondo, imgGana, imgPierde) 
  {
    this.spriteJugador = spriteJugador;
    this.spriteGuardia = spriteGuardia;
    this.imgFondo = imgFondo;
    this.imgGana = imgGana;
    this.imgPierde = imgPierde;
    this.reiniciar();

    this.botonReiniciar = new Boton(300, 250, 200, 50, "Reiniciar");
    this.botonCreditos = new Boton(300, 310, 200, 50, "Créditos");
  }

  reiniciar() 
  {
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
   if (!this.estaTerminado())
  {  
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
    if (this.perdio()) {
      this.derrota();
    } else if (this.gano()) {
      this.victoria();
    } else {
      image(this.imgFondo, 0, 0, 800, 400);
      this.jugador.dibujar();
      for (let i = 0; i < this.guardias.length; i++)
      {
        this.guardias[i].dibujar();
      }
      this.contadorDeVidas.dibujar();
      this.contadorDeVueltas.dibujar();
    }
  }

  manejarClic() {
    if (this.estaTerminado())   {
      if (this.botonReiniciar.fueClickeado())     
      {
        this.reiniciar();
      } 
      
      else if (this.botonCreditos.fueClickeado()) 
      {
        return "creditos";
      }
   }
    return null;
  }

  crearGuardias()  {
    this.guardias = [];
    for (let i = 0; i < 4; i++) 
    {
      let desde = 150 + i * 150
      let hasta = desde + 90;
      let posX = random(desde, hasta);
      this.guardias.push(new Guardia(posX, this.spriteGuardia));
    }
  }
  
  crearJugador() {
    this.jugador = new Jugador(this.spriteJugador);
  }

  detectarColisiones() {
    for (let i = 0; i < this.guardias.length; i++) {
      let guardia = this.guardias[i];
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
      if (this.contadorDeVueltas.terminado() == false)
      {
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
