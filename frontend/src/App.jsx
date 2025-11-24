import "./style.css";
import { useRef, useEffect } from "react";

export default function App() {
  const tableroRef = useRef(null);
  const barraRef = useRef(null);
  const bolaRef = useRef(null);
  const bloquesContainerRef = useRef(null);
  const vida1Ref = useRef(null);
  const vida2Ref = useRef(null);
  const vida3Ref = useRef(null);
  const moviendoIzquierdaRef = useRef(false);
  const moviendoDerechaRef = useRef(false);
  const positionXRef = useRef(0);


  useEffect(() => {
    const tablero = tableroRef.current;
    const barra = barraRef.current;
    const bola = bolaRef.current;
    const bloquesContainer = bloquesContainerRef.current;

    if (!tablero || !barra || !bola || !bloquesContainer) return;

    //TABLERIN TABLERO
    let bordeIzquierdo = 0;
    let bordeDerecho = tablero.offsetWidth;
    let bordeSuperior = tablero.offsetHeight;
    const anchoTablero = tablero.offsetWidth;
    const centroTablero = anchoTablero / 2;
    let bordeInferior = 0;


    //BARRIN BARRITA

    let velocidadBarra = 15;
    const anchoBarra = barra.offsetWidth;
    positionXRef.current = (anchoTablero - anchoBarra) / 2;
    barra.style.left = positionXRef.current + "px";

    //BOLIN BOLA
    let bolaInicial = bola.offsetHeight;
    let bolaX = 0;
    let bolaY = 0;
    let velocidadX = 10;
    let velocidadY = 10;
    const anchoBola = bola.offsetWidth;
    //posicion inicial centrada
    bola.style.left = positionXRef.current + anchoBarra / 2 - anchoBola / 2 + "px";
    let salidaBola = false;


    //VIDIN VIDAS
    let vidas = 3;
    let vida1 = vida1Ref.current;
    let vida2 = vida2Ref.current;
    let vida3 = vida3Ref.current;
    let arrayVidas = [vida1, vida2, vida3];
    vida1.style.backgroundColor = "white";
    vida2.style.backgroundColor = "white";
    vida3.style.backgroundColor = "white";

    //BLOQUIN BLOQUE


    const filas = 5;
    const columnas = 5;
    const anchoBloque = 65;
    const altoBloque = 50;
    const espacio = 5;



    let bloques = [];

    for (let fila = 0; fila < filas; fila++) {
      for (let columna = 0; columna < columnas; columna++) {
        const bloque = document.createElement("div");
        bloque.classList.add("bloque");

        const color = "#" + Math.floor(Math.random() * 16777215)
          .toString(16)
          .padStart(6, "0");

        bloque.style.backgroundColor = color

        bloque.style.position = "absolute";
        bloque.style.left = (columna * (anchoBloque + espacio)) + "px";
        bloque.style.top = (fila * (altoBloque + espacio)) + "px"
        bloques.push(bloque);
        bloquesContainer.appendChild(bloque);
      }
    }


    //movimiento de la barriña
    function moverBarra() {
      bordeSuperior = tablero.offsetHeight;
      bordeDerecho = tablero.offsetWidth;

      // Movimiento continuo
      if (moviendoIzquierdaRef.current) positionXRef.current -= velocidadBarra;
      if (moviendoDerechaRef.current) positionXRef.current += velocidadBarra;

      // Límites
      if (positionXRef.current < bordeIzquierdo) positionXRef.current = bordeIzquierdo;
      if (positionXRef.current > bordeDerecho - anchoBarra) {
        positionXRef.current = bordeDerecho - anchoBarra;
      }

      // Aplicar movimiento de la barra
      barra.style.left = positionXRef.current + "px";

      // Mover la bola SOLO si no ha salido
      if (!salidaBola) {
        bola.style.left = (positionXRef.current + (anchoBarra / 2) - (anchoBola / 2)) + "px";
      }

      // Loop continuo
      requestAnimationFrame(moverBarra);


    }
    //iniciar esta función
    requestAnimationFrame(moverBarra);

    // === EVENTOS DEL TECLADO ===
    const handleKeyDown = (e) => {
      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
        moviendoIzquierdaRef.current = true;
      }
      if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
        moviendoDerechaRef.current = true;
      }

      // Lanzar bola (aún no lo activamos)
      if ((e.key === "ArrowUp" || e.key === "w" || e.key === "W") && !salidaBola) {
        // aquí luego llamaremos a moverBola()
      }
    };

    const handleKeyUp = (e) => {
      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
        moviendoIzquierdaRef.current = false;
      }
      if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
        moviendoDerechaRef.current = false;
      }
    };

    // agregar listeners
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("keyup", handleKeyUp);

    // limpiar listeners cuando el componente se desmonte
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("keyup", handleKeyUp);
    };

    

  }, []);




  return (
    <div>
      <div className="contenedor-vidas" >
        <div className="vida" id="vida_1" ref={vida1Ref}></div>
        <div className="vida" id="vida_2" ref={vida2Ref}></div>
        <div className="vida" id="vida_3" ref={vida3Ref}></div>
      </div>

      <div className="tablero" ref={tableroRef}>
        <div className="bloques-container" ref={bloquesContainerRef}></div>
        <div className="bola" id="bola" ref={bolaRef}></div>
        <div className="barra" id="barra" ref={barraRef}></div>
      </div>
    </div>
  );
}
