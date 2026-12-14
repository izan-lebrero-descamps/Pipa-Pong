// Aquí irá el código de arranque del juego.
import { Application } from "pixi.js"

//"Application" es una clase que ofrece pixi con metodos como: "canvas", "renderer", "ticker" y "stage".
const juego = new Application() //Nueva instancia de la clase "Application" de pixi.js


function iniciarJuego() {
    //Se inicializa el canvas con un tamaño de 1920x1080 px
    juego.init({
        width: 1920, //px
        height: 1080 //px
    })

    //Agrega el canvas al body del index.html
    document.body.appendChild(juego.canvas)
}
