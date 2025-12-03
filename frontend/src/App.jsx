import "./style.css";
import { useRef, useEffect, useState } from "react";
// ⬇️ 1. Importamos la función del backend
import { playGame } from "./services/gameService";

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

  // POSICIÓN Y VELOCIDAD DE LA BOLA (refs para persistir entre frames)
  const bolaXRef = useRef(0);
  const bolaYRef = useRef(0);
  const velocidadXRef = useRef(10);
  const velocidadYRef = useRef(10);

  // ESTADO DEL JUEGO
  const salidaBolaRef = useRef(false); // false = bola pegada a la barra
  const vidasRef = useRef(3);

  // BLOQUES en React
  const [bloques, setBloques] = useState([]);
  const bloqueRefs = useRef([]); // refs DOM de cada bloque
  const bloquesStateRef = useRef([]); // acceso al último state dentro de closures


  useEffect(() => {
    bloquesStateRef.current = bloques;
  }, [bloques]);

  const [resultado, setResultado] = useState(null);


  //puntos
  const [puntos, setPuntos] = useState(0);


  //lista de ciudadiñas
  const ciudades = ["Bogota", "Medellin", "Cali", "Barranquilla", "Cartagena"];
  // ⬇️ 2. Creamos una función para registrar la ciudad
  async function registrarCiudadEnBackend(city) {
    try {
      const userId = 1; // luego se cambia por Supabase
      const result = await playGame(city, userId);
      console.log("Resultado del backend:", result);
      setResultado(result); // ⭐ Guardamos el resultado
    } catch (err) {
      console.error("Error enviando ciudad:", err);
    }
  }

  useEffect(() => {
    //elegir ciudad cada 30 segundos
    let ciudadActual = ciudades[Math.floor(Math.random() * ciudades.length)];
    registrarCiudadEnBackend(ciudadActual);

    const intervalo = setInterval(() => {
      ciudadActual = ciudades[Math.floor(Math.random() * ciudades.length)];
      registrarCiudadEnBackend(ciudadActual);
    }, 10000);



    const tablero = tableroRef.current;
    const barra = barraRef.current;
    const bola = bolaRef.current;
    const bloquesContainer = bloquesContainerRef.current;

    if (!tablero || !barra || !bola || !bloquesContainer) return;

    // TABLERO
    let bordeIzquierdo = 0;
    let bordeDerecho = tablero.offsetWidth;
    let bordeSuperior = tablero.offsetHeight;
    const anchoTablero = tablero.offsetWidth;
    const centroTablero = anchoTablero / 2;
    let bordeInferior = 0;

    // BARRA
    let velocidadBarra = 15;
    const anchoBarra = barra.offsetWidth;
    positionXRef.current = (anchoTablero - anchoBarra) / 2;
    barra.style.left = positionXRef.current + "px";

    // BOLA
    let bolaInicial = 45; // altura base (coincide con tu CSS bottom:45px)
    bolaXRef.current = 0;
    bolaYRef.current = bolaInicial;
    velocidadXRef.current = 10;
    velocidadYRef.current = 10;
    const anchoBola = bola.offsetWidth;

    // Colocar la bola sobre la barra inicialmente (quieta)
    bola.style.left = positionXRef.current + anchoBarra / 2 - anchoBola / 2 + "px";
    bola.style.bottom = bolaYRef.current + "px";
    salidaBolaRef.current = false;

    // VIDAS
    let vida1 = vida1Ref.current;
    let vida2 = vida2Ref.current;
    let vida3 = vida3Ref.current;
    let arrayVidas = [vida1, vida2, vida3];
    vida1.style.backgroundColor = "white";
    vida2.style.backgroundColor = "white";
    vida3.style.backgroundColor = "white";

    // BLOQUES (sin appendChild): generamos state
    const filas = 5;
    const columnas = 10;
    const anchoBloque = 90.5;
    const altoBloque = 60;
    const espacio = 6;
    const colores = ["red", "blue", "yellow", "green", "pink"];

    //calculo para centrar
    const anchoTotalBloques = columnas * (anchoBloque + espacio) - espacio;
    const tableroWidth = tablero.offsetWidth;
    const offsetLeft = (tableroWidth - anchoTotalBloques) / 2;



    function generarBloquesState() {
      const nuevos = [];
      let idCounter = 0;
      for (let fila = 0; fila < filas; fila++) {
        for (let columna = 0; columna < columnas; columna++) {
          nuevos.push({
            id: idCounter++,
            left: offsetLeft + columna * (anchoBloque + espacio),
            top: fila * (altoBloque + espacio),
            color: colores[Math.floor(Math.random() * colores.length)],
          });
        }
      }
      bloqueRefs.current = [];
      setBloques(nuevos);
    }
    generarBloquesState();

    // movimiento de la barra (loop)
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
      if (!salidaBolaRef.current) {
        // mantener bola centrada sobre la barra
        bola.style.left = (positionXRef.current + (anchoBarra / 2) - (anchoBola / 2)) + "px";
      }

      // Loop continuo
      requestAnimationFrame(moverBarra);
    }
    requestAnimationFrame(moverBarra);

    // === EVENTOS DEL TECLADO ===
    const handleKeyDown = (e) => {
      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
        moviendoIzquierdaRef.current = true;
      }
      if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
        moviendoDerechaRef.current = true;
      }

      // Lanzar bola:solo cuando está quieta (salidaBolaRef false)
      if ((e.key === "ArrowUp" || e.key === "w" || e.key === "W") && !salidaBolaRef.current) {
        // decidir ángulo según posición de la barra en el tablero (igual que tu lógica original)
        const porcentajeTablero = anchoBarra * 0.75;
        const centroBarra = positionXRef.current + anchoBarra / 2;
        const centroBola = anchoBola / 2;

        const alturaHastaBarra = parseFloat(getComputedStyle(barra).bottom);
        const alturaBarra = barra.offsetHeight;

        const zonaIzquierda = centroTablero - porcentajeTablero;
        const zonaDerecha = centroTablero + porcentajeTablero;
        const enIzquierda = centroBarra < zonaIzquierda;
        const enDerecha = centroBarra > zonaDerecha;

        // Posición inicial de la bola
        bolaXRef.current = centroBarra - centroBola;
        bolaYRef.current = alturaHastaBarra + alturaBarra;

        if (enIzquierda) {
          velocidadXRef.current = -Math.abs(velocidadXRef.current);
        } else if (enDerecha) {
          velocidadXRef.current = Math.abs(velocidadXRef.current);
        } else {
          velocidadXRef.current = 0;
        }

        velocidadYRef.current = Math.abs(velocidadYRef.current);

        // Marcar salida e iniciar loop de moverBola
        salidaBolaRef.current = true;
        requestAnimationFrame(moverBola);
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

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("keyup", handleKeyUp);

    // MOVER BOLA (se ejecuta solo cuando la lanzas)
    function moverBola() {
      const anchoBolaLocal = bola.offsetWidth;
      const anchoBarraLocal = barra.offsetWidth;

      // === MOVER BOLA ===
      bolaXRef.current += velocidadXRef.current;
      bolaYRef.current += velocidadYRef.current;

      // aplicar posiciones
      bola.style.left = bolaXRef.current + "px";
      bola.style.bottom = bolaYRef.current + "px";

      // obtener rects
      const bolaRect = {
        top: bola.getBoundingClientRect().top,
        left: bola.getBoundingClientRect().left,
        right: bola.getBoundingClientRect().right,
        bottom: bola.getBoundingClientRect().bottom,
      };
      const barraRect = barra.getBoundingClientRect();

      // rebotes laterales
      if (bolaXRef.current <= bordeIzquierdo || bolaXRef.current + anchoBolaLocal >= bordeDerecho) {
        velocidadXRef.current *= -1;
      }

      // rebote superior
      if (bolaYRef.current + bola.offsetHeight >= bordeSuperior) {
        velocidadYRef.current *= -1;
      }

      // caida inferior
      if (bolaYRef.current <= bordeInferior) {
        actualizarVida(-1);
        iniciarBola(); // vuelve a colocar la bola pegada a la barra
        return;
      }

      // >>>> CORRECCIÓN: la bola viene hacia abajo cuando velocidadY < 0 en tu convención <<<<
      if (
        bolaRect.bottom >= barraRect.top &&
        bolaRect.top <= barraRect.bottom &&
        bolaRect.right >= barraRect.left &&
        bolaRect.left <= barraRect.right &&
        velocidadYRef.current < 0
      ) {
        reboteBarra();
      }

      // choque con bloques usando bloqueRefs
      for (let i = bloqueRefs.current.length - 1; i >= 0; i--) {
        const block = bloqueRefs.current[i];
        if (!block) continue;

        const bloqueRect = block.getBoundingClientRect();
        if (
          bolaRect.right > bloqueRect.left &&
          bolaRect.left < bloqueRect.right &&
          bolaRect.bottom > bloqueRect.top &&
          bolaRect.top < bloqueRect.bottom
        ) {
          // Rebote
          reboteBloque(bolaRect, bloqueRect);

          setPuntos((p) => p + 10);


          // Eliminar del state por id (mapeamos index -> id usando bloquesStateRef)
          const id = bloquesStateRef.current[i] && bloquesStateRef.current[i].id;
          if (id !== undefined) {
            setBloques((prev) => prev.filter((b) => b.id !== id));
          }
          // quitar ref para ese índice
          bloqueRefs.current.splice(i, 1);

          break;
        }
      }

      // continuar el loop si la bola sigue en juego
      if (salidaBolaRef.current) {
        requestAnimationFrame(moverBola);
      }
    }

    function actualizarVida(n) {
      vidasRef.current += n;

      if (vidasRef.current < 0) vidasRef.current = 0;
      if (vidasRef.current > arrayVidas.length) vidasRef.current = arrayVidas.length;

      for (let i = 0; i < arrayVidas.length; i++) {
        arrayVidas[i].style.backgroundColor =
          i < vidasRef.current ? "white" : "black";
      }
    }

    function iniciarBola() {
      // pegar bola a la barra y detener su movimiento
      salidaBolaRef.current = false;
      velocidadXRef.current = Math.abs(velocidadXRef.current); // conservar magnitud
      velocidadYRef.current = Math.abs(velocidadYRef.current);

      bolaXRef.current = positionXRef.current + barra.offsetWidth / 2 - bola.offsetWidth / 2;
      bolaYRef.current = bolaInicial;

      bola.style.left = bolaXRef.current + "px";
      bola.style.bottom = bolaYRef.current + "px";
    }

    function reboteBarra() {
      // invertir vertical y ajustar X según donde pegó en la barra
      velocidadYRef.current *= -1;

      const centroBarra = positionXRef.current + barra.offsetWidth / 2;
      const centroBola = bolaXRef.current + bola.offsetWidth / 2;

      const diferencia = centroBola - centroBarra;
      velocidadXRef.current = diferencia * 0.1;
    }

    function reboteBloque(bolaRect, bloqueRect) {
      const desdeArriba = Math.abs(bolaRect.bottom - bloqueRect.top);
      const desdeAbajo = Math.abs(bolaRect.top - bloqueRect.bottom);
      const desdeIzquierda = Math.abs(bolaRect.right - bloqueRect.left);
      const desdeDerecha = Math.abs(bolaRect.left - bloqueRect.right);

      const menor = Math.min(desdeArriba, desdeAbajo, desdeIzquierda, desdeDerecha);

      if (menor === desdeArriba) {
        velocidadYRef.current *= -1;
      } else if (menor === desdeAbajo) {
        velocidadYRef.current *= -1;
      } else if (menor === desdeIzquierda) {
        velocidadXRef.current *= -1;
      } else if (menor === desdeDerecha) {
        velocidadXRef.current *= -1;
      }
    }

    // cleanup cuando desmonta
    return () => {
      //intervalo de tiempo 30 s para cambiar la city
      clearInterval(intervalo);
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("keyup", handleKeyUp);
    };
  }, []); // monta una vez

  return (
    <div>
      <div className="contenedor-vidas" >
        <div className="vida" id="vida_1" ref={vida1Ref}></div>
        <div className="vida" id="vida_2" ref={vida2Ref}></div>
        <div className="vida" id="vida_3" ref={vida3Ref}></div>
      </div>
      {resultado && (
        <div className="resultado-card">
          <h3>🏙 Ciudad: {resultado.city}</h3>

          <div className="resultado-item">
            <span>🌡 Temperatura:</span>
            <strong>{resultado.temperature}°</strong>
          </div>

          <div className="resultado-item">
            <span>⛅ Clima:</span>
            <strong>{resultado.condition}</strong>
          </div>

          <div className="marcador">
            🟡 Puntos: {puntos}
          </div>

          <div className="resultado-item total">
            <span>Puntaje total:</span>
            <strong>{resultado.newTotalScore}</strong>
          </div>
        </div>
      )}
      <div className="tablero" ref={tableroRef}>
        <div className="bloques-container" ref={bloquesContainerRef}>
          {bloques.map((bloque, i) => (
            <div
              key={bloque.id}
              className="bloque"
              ref={(el) => (bloqueRefs.current[i] = el)}
              style={{
                left: bloque.left + "px",
                top: bloque.top + "px",
                backgroundColor: bloque.color,
                position: "absolute",
              }}
            />
          ))}
        </div>
        <div className="bola" id="bola" ref={bolaRef}></div>
        <div className="barra" id="barra" ref={barraRef}></div>
      </div>
    </div>
  );

}


