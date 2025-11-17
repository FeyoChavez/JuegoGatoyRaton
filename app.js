const celdas = document.querySelectorAll('.celda')
const marcadorXEle = document.querySelector('.marcadorX')
const marcadorOEle = document.querySelector('.marcadorO')
const estadoText = document.querySelector('.estado')
const nuevaPartidaBtn = document.querySelector('.nueva-partida')
const terminarPartidaBtn = document.querySelector('.terminar-partida')

let tablero = Array(9).fill(null)
let juegoActivo = true
let jugadorActual = "X"
let puntos = {
    X:0,
    O:0
}

// cargar puntuaciones desde almacenamiento local
if (localStorage.getItem('gatoRatonPuntos')) {
    puntos = JSON.parse(localStorage.getItem('gatoRatonPuntos'))
    actualizarMarcador()
}

// condiciones de victoria
const condicionVictoria = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
]

// funcion para habilitar clicks en las celdas
function habilitarCeldasClick(e){
    const celda = e.target
    const index = celda.getAttribute('data-index')
    console.log(index)

    // verificar si la celda esta seleccionada o el juego termino
    if(tablero[index] || !juegoActivo) return;

    // actualizar la tabla y el UI
    tablero[index] = jugadorActual
    celda.textContent = jugadorActual

    //verificar victoria o empate
    if(verificarVictoria()){
        estadoText.textContent = `¡El jugador ${jugadorActual} ha vencido epicamente!`
        juegoActivo = false
        puntos[jugadorActual]++
        actualizarMarcador()
        guardarPuntuaciones()
        return 
    } 
    if(verificarEmpate()){
        estadoText.textContent = "¡Ambos han empatado!"
        juegoActivo = false
        return
    }

    //cambiar jugadores
    jugadorActual = jugadorActual === "X" ? "O" : "X"
    estadoText.textContent = `Turno del jugador ${jugadorActual}`
}

// funcion jugar de nuevo
function nuevaPartida() {
    tablero.fill(null)
    juegoActivo = true
    jugadorActual = "X"
    celdas.forEach(celda=> (celda.textContent = ""))
    estadoText.textContent = `Turno del jugador ${jugadorActual}`
}

//funcion verificar victoria
function verificarVictoria(){
    return condicionVictoria.some((combination)=>{
        return combination.every((index)=>{
            return tablero[index] === jugadorActual;
        })
    })
}

// funcion para verificar empate
function verificarEmpate(){
    return tablero.every(celda => celda != null)
}

// funcion para actualizar marcador
function actualizarMarcador(){
    marcadorXEle.textContent = puntos.X
    marcadorOEle.textContent = puntos.O
}

// funcion para resetear juego y marcadores
function terminarPartida(){
    nuevaPartida()
    puntos.X = 0
    puntos.O = 0
    actualizarMarcador()
    guardarPuntuaciones()
}

// funcion para guardar puntuaciones en almacenamiento local
function guardarPuntuaciones() {
    localStorage.setItem('gatoRatonPuntos', JSON.stringify(puntos))
}


nuevaPartidaBtn.addEventListener('click', nuevaPartida) // btn play again funcional
terminarPartidaBtn.addEventListener('click', terminarPartida) // btn reset game funcional

celdas.forEach((celda)=>{
    celda.addEventListener('click', habilitarCeldasClick)
})

