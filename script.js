let velocidadBarra = 20;
let vidas = 3;
let vida1 = document.getElementById("vida_1");
let vida2 = document.getElementById("vida_2");
let vida3 = document.getElementById("vida_3");
let bola = document.getElementById("bola");
let barra = document.getElementById("barra");
let tablero = document.getElementsByClassName("tablero")[0];



let bordeIzquierdo = 0;
let bordeDerecho = tablero.offsetWidth;

let bordeSuperior = tablero.offsetHeight;
let bordeInferior = tablero.offsetTop;


let positionX = (tablero.offsetWidth - barra.offsetWidth) / 2;
let salidaBola = false;

let bolaX = 0;
let bolaY = 0;
let velocidadX = 2;
let velocidadY = 2;

vida1.style.backgroundColor = "white";
vida2.style.backgroundColor = "white";
vida3.style.backgroundColor = "white";



barra.style.left = positionX + "px";
bola.style.left = barra.offsetWidth / 2;


document.addEventListener("keydown", moverBarra);

function moverBarra(e) {
    if (e.key === "ArrowLeft" || e.key === 'a') {
        positionX -= velocidadBarra;

    }
    if (e.key === "ArrowRight" || e.key === 'd') {
        positionX += velocidadBarra;
    }
    if (positionX < bordeIzquierdo) {
        positionX = bordeIzquierdo;
    }
    if (positionX > bordeDerecho - barra.offsetWidth ) {
        positionX = bordeDerecho - barra.offsetWidth;
    }

    barra.style.left = positionX + "px";
    if (salidaBola === false) {
        bola.style.left = (positionX + (barra.offsetWidth / 2) - (bola.offsetWidth / 2)) + "px";
    }

    if ((e.key === 'w' || e.key === "ArrowUp") && !salidaBola) {
        moverBola();
    }


}

function moverBola() {
    //esto solo para cuando sale la bola
    if (!salidaBola) {
        salidaBola = true;


        const centroTablero = tablero.offsetWidth / 2;
        const centroBarra = positionX + barra.offsetWidth / 2;
        //25% del tablero en donde esta la barra
        let porcentajeTablero = barra.offsetWidth * 0.75;

        bolaX = (positionX + (barra.offsetWidth / 2) - (bola.offsetWidth / 2));
        bolaY = parseFloat(getComputedStyle(barra).bottom) + barra.offsetHeight + 5;

        if (centroBarra < (centroTablero - porcentajeTablero)) velocidadX = -Math.abs(velocidadX);
        else if (centroBarra > (centroTablero + porcentajeTablero)) velocidadX = Math.abs(velocidadX);
        else velocidadX = 0;
    }

    //chocar bola en bordes laterales
    //se agrega el + offsetwidth para que compare el lado derecho de la bola, sin eso solo compara el lado derecho 
    if ((parseFloat(bola.style.left) <= bordeIzquierdo) || (parseFloat(bola.style.left) + bola.offsetWidth >= bordeDerecho )) {
        velocidadX *= -1;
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





    //mover la bola
    bolaX += velocidadX;
    bolaY += velocidadY;

    bola.style.left = bolaX + "px";
    bola.style.bottom = bolaY + "px";

    if (salidaBola) requestAnimationFrame(moverBola);

}

function actualizarVida(n) {
    vidas += n;

    switch (vidas) {
        case 3:
            vida1.style.backgroundColor = "white";
            vida2.style.backgroundColor = "white";
            vida3.style.backgroundColor = "white";

            break;
        case 2:
            vida1.style.backgroundColor = "white";
            vida2.style.backgroundColor = "white";
            vida3.style.backgroundColor = "black";
            break;
        case 1:
            vida1.style.backgroundColor = "white";
            vida2.style.backgroundColor = "black";
            vida3.style.backgroundColor = "black";
            break
        case 0:
            vida1.style.backgroundColor = "black";
            vida2.style.backgroundColor = "black";
            vida3.style.backgroundColor = "black";
            break;

        default:
            break;
    }
}

function iniciarBola() {
    salidaBola = false;
    bolaX = positionX + (barra.offsetWidth / 2) - (bola.offsetWidth / 2);
    bolaY = barra.offsetTop + barra.offsetHeight + 5; // en relación al tablero

    velocidadX = 2;
    velocidadY = 2;

    bola.style.left = bolaX + "px";
    bola.style.bottom = bolaY + "px";

    console.log("reinicio bola", bolaY);    
}

