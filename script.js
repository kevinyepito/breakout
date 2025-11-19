
//tablero
let tablero = document.getElementsByClassName("tablero")[0];
let bordeIzquierdo = 0;
let bordeDerecho = tablero.offsetWidth;
let bordeSuperior = tablero.offsetHeight;
let bordeInferior = 0;
const centroTablero = tablero.offsetWidth / 2;

//barra
let barra = document.getElementById("barra");
let positionX = (tablero.offsetWidth - barra.offsetWidth) / 2;
let velocidadBarra = 20;
const anchoBarra = barra.offsetWidth;
const altoBarra = barra.offsetHeight;

//bola
let bola = document.getElementById("bola");
let bolaInicial = bola.offsetHeight;
let bolaX = 0;
let bolaY = parseFloat(getComputedStyle(barra).bottom) + altoBarra;
let velocidadX = 4;
let velocidadY = 4;
let salidaBola = false;
const anchoBola = bola.offsetWidth;


//vidas
let arrayVidas = Array.from(document.getElementsByClassName("vida"));
let vidas = 3;
let vida1 = document.getElementById("vida_1");
let vida2 = document.getElementById("vida_2");
let vida3 = document.getElementById("vida_3");



//inicio de programa

//vidas
vida1.style.backgroundColor = "white";
vida2.style.backgroundColor = "white";
vida3.style.backgroundColor = "white";


bola.style.left = barra.offsetWidth / 2;
barra.style.left = positionX + "px";
barra.style.bottom = "0px";





//25% del tablero en donde esta la barra
let porcentajeTablero = barra.offsetWidth * 0.75;

//ubicar bola sobre barra antes de iniciar
bola.style.bottom = bolaY + "px";

document.addEventListener("keydown", moverBarra);

//bloques al fallo
const bloquesContainer = document.querySelector(".bloques-container");

const filas = 10;
const columnas = 10;
const anchoBloque = 60;
const altoBloque = 50;
const espacio = 5;

let bloques = []

for (let fila = 0; fila < filas; filas++) {
    for (let columna = 0; columna < columnas; columna++) {
        const bloque = document.createElement("div");
        bloque.classList.add("bloque");

        bloque.style.position = "absolute";
        bloque.style.left = (columna * (anchoBloque + espacio)) + "px";
        bloque.style.top = (fila * (altoBloque + espacio)) + "px";

        //guardar en la matriz bloques[]
        bloques.push(bloque);
        bloquesContainer.appendChild(bloque);
    }
}

function moverBarra(e) {
    bordeDerecho = tablero.offsetWidth;
    bordeSuperior = tablero.offsetHeight;
    if (e.key === "ArrowLeft" || e.key === 'a') {
        positionX -= velocidadBarra;

    }
    if (e.key === "ArrowRight" || e.key === 'd') {
        positionX += velocidadBarra;
    }
    if (positionX < bordeIzquierdo) {
        positionX = bordeIzquierdo;
    }
    if (positionX > bordeDerecho - anchoBarra) {
        positionX = bordeDerecho - anchoBarra;
    }

    barra.style.left = positionX + "px";
    if (salidaBola === false) {

        bola.style.left = (positionX + (anchoBarra / 2) - (anchoBola / 2)) + "px";
        bola.style.bottom = bolaY + "px";
        //(parseFloat(barra.style.bottom) + anchoBarra) + "px";
    }

    if ((e.key === 'w' || e.key === "ArrowUp") && !salidaBola) {
        moverBola();
    }


}

function moverBola() {

    const bolaRect = bola.getBoundingClientRect();
    const barraRect = barra.getBoundingClientRect();



    //esto solo para cuando sale la bola
    if (!salidaBola) {
        salidaBola = true;

        bolaX = (positionX + (anchoBarra / 2) - (anchoBola / 2));
        const centroBarra = positionX + anchoBarra / 2;


        //dirección de salida de la bola
        if (centroBarra < (centroTablero - porcentajeTablero)) velocidadX = -Math.abs(velocidadX);
        else if (centroBarra > (centroTablero + porcentajeTablero)) velocidadX = Math.abs(velocidadX);
        else velocidadX = 0;
    }

    //chocar bola en bordes laterales
    //se agrega el + offsetwidth para que compare el lado derecho de la bola, sin eso solo compara el lado derecho 
    if ((parseFloat(bola.style.left) <= bordeIzquierdo) || (parseFloat(bola.style.left) + bola.offsetWidth >= bordeDerecho)) {
        velocidadX *= -1;
    }
    //rebotar en bloque
    for (let i = bloques.length - 1; i >= 0; i--) {
        const block = bloques[i];
        const rect = block.getBoundingClientRect();

        if (bolaRect.bottom >= rect.top &&
            bolaRect.top <= rect.bottom &&
            bolaRect.right >= rect.left &&
            bolaRect.left <= rect.right) {
            reboteBloque(bolaRect, rect);
            block.remove();
            // quitar del array
            bloques.splice(i, 1);
            break; // solo romper un bloque por frame
        }



    }



    //chocar en limite superior
    if (bolaY + bola.offsetHeight >= parseFloat(bordeSuperior)) {
        velocidadY *= -1;
    }

    //chocar limite inferior
    if (parseFloat(bola.style.bottom) <= parseFloat(bordeInferior)) {
        actualizarVida(-1);
        iniciarBola();
    }

    //rebote en barra


    if (
        bolaRect.bottom >= barraRect.top &&   // la parte baja de la bola toca la parte alta de la barra
        bolaRect.top <= barraRect.bottom &&   // hay superposición vertical
        bolaRect.right >= barraRect.left &&   // hay superposición horizontal
        bolaRect.left <= barraRect.right &&
        velocidadY < 0                        // la bola va bajando
    ) {
        reboteBarra();
    }


    //mover la bola
    bolaX += velocidadX;
    bolaY += velocidadY;

    bola.style.left = bolaX + "px";
    bola.style.bottom = bolaY + "px";

    if (salidaBola) requestAnimationFrame(moverBola);

}

function actualizarVida(n) {
    vidas += n;

    if (vidas < 0) vidas = 0;
    if (vidas > arrayVidas.length) vidas = arrayVidas.length;

    for (let i = 0; i < arrayVidas.length; i++) {
        if (i < vidas) {
            arrayVidas[i].style.backgroundColor = "white";
        } else {
            arrayVidas[i].style.backgroundColor = "black";
        }
    }


}

function iniciarBola() {
    salidaBola = false;
    bolaX = positionX + (barra.offsetWidth / 2) - (bola.offsetWidth / 2);
    bolaY = parseFloat(bolaInicial);


    velocidadX = 2;
    velocidadY = 2;

    bola.style.left = bolaX + "px";
    bola.style.bottom = bolaY + "px";
}

function reboteBarra() {
    // Invertir la dirección vertical
    velocidadY *= -1;

    //cambiar angulo al rebotar
    const centroBarra = positionX + barra.offsetWidth / 2;
    const centroBola = bolaX + bola.offsetWidth / 2;
    const diferencia = centroBola - centroBarra;
    velocidadX = diferencia * 0.1;
}

function reboteBloque(bolaRect, bloqueRect) {
    //Analiza que tan cerca esta lo bola de cada uno al estar mas cerca es menor el numero 
    const desdeArriba = Math.abs(bolaRect.bottom - bloqueRect.top);
    const desdeAbajo = Math.abs(bolaRect.top - bloqueRect.bottom);
    const desdeIzquierda = Math.abs(bolaRect.right - bloqueRect.left);
    const desdeDerecha = Math.abs(bolaRect.left - bloqueRect.right);

    const menor = Math.min(desdeArriba, desdeAbajo, desdeIzquierda, desdeDerecha); //La que sea mas pequeña es donde la bola pego

    if (menor === desdeArriba) {
        velocidadY *= -1;
    }
    else if (menor === desdeAbajo) {
        velocidadY *= -1;
    }
    else if (menor === desdeIzquierda) {
        velocidadX *= -1;
    }
    else if (menor === desdeDerecha) {
        velocidadX *= -1;
    }
}
