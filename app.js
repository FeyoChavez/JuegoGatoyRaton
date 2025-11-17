const cells = document.querySelectorAll('.cell')
const scoreXEle = document.querySelector('.scoreX')
const scoreOEle = document.querySelector('.scoreO')
const statusText = document.querySelector('.status')
const playAgainBtn = document.querySelector('.play-again')
const resetGameBtn = document.querySelector('.reset-game')

let tablero = Array(9).fill(null)
let gameActive = true
let currentPlayer = "X"
let scores = {
    X:0,
    O:0
}

// cargar puntuaciones desde almacenamiento local
if (localStorage.getItem('ticTacToeScores')) {
    scores = JSON.parse(localStorage.getItem('ticTacToeScores'))
    updateScoreBoard()
}



// condiciones de victoria
const winningCombinations = [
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
function handleCellClick(e){
    const cell = e.target
    const index = cell.getAttribute('data-index')
    console.log(index)

    // verificar si la celda esta seleccionada o el juego termino
    if(tablero[index] || !gameActive) return;

    // actualizar la tabla y el UI
    tablero[index] = currentPlayer
    cell.textContent = currentPlayer

    //verificar victoria o empate
    if(checkWin()){
        statusText.textContent = `Player ${currentPlayer} wins!`
        gameActive = false
        scores[currentPlayer]++
        updateScoreBoard()
        saveScores()
        return 
    } 
    if(checkDraw()){
        statusText.textContent = "It's a draw!"
        gameActive = false
        return
    }

    //cambiar jugadores
    currentPlayer = currentPlayer === "X" ? "O" : "X"
    statusText.textContent = `Player ${currentPlayer}'s turn`
}

// funcion jugar de nuevo
function playAgain() {
    tablero.fill(null)
    gameActive = true
    currentPlayer = "X"
    cells.forEach(cell=> (cell.textContent = ""))
    statusText.textContent = `Player ${currentPlayer}'s turn`
}

//funcion verificar victoria
function checkWin(){
    return winningCombinations.some((combination)=>{
        return combination.every((index)=>{
            return tablero[index] === currentPlayer;
        })
    })
}

// funcion para verificar empate
function checkDraw(){
    return tablero.every(cell => cell != null)
}

// funcion para actualizar marcador
function updateScoreBoard(){
    scoreXEle.textContent = scores.X
    scoreOEle.textContent = scores.O
}

// funcion para resetear juego y marcadores
function resetGame(){
    playAgain()
    scores.X = 0
    scores.O = 0
    updateScoreBoard()
    saveScores()
}

// funcion para guardar puntuaciones en almacenamiento local
function saveScores() {
    localStorage.setItem('ticTacToeScores', JSON.stringify(scores))
}


playAgainBtn.addEventListener('click', playAgain) // btn play again funcional
resetGameBtn.addEventListener('click', resetGame) // btn reset game funcional

cells.forEach((cell)=>{
    cell.addEventListener('click', handleCellClick)
})

