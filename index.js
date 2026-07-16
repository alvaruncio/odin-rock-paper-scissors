let humanScore = 0
let computerScore = 0

const ELECCIONES_POSIBLES = ["rock", "paper", "scissors"]

const COMPUTER_ROCK_WINS = "You lose! Rock beats Scissors"
const COMPUTER_PAPER_WINS = "You lose! Paper beats Rock"
const COMPUTER_SCISSORS_WINS = "You lose! Scissors beats Paper"
const HUMAN_ROCK_WINS = "You win! Rock beats Scissors"
const HUMAN_PAPER_WINS = "You win! Paper beats Rock"
const HUMAN_SCISSORS_WINS = "You win! Scissors beats Paper"
const BOTH_EQUALS = "BOTH ARE EQUALS!"

function mostrarEnDOM(id, texto) {
    const contenedor = document.getElementById(id)
    contenedor.innerHTML = ""

    switch(id){
        case "round-result":
            contenedor.insertAdjacentHTML("afterbegin", texto)
            break
        case "score":
            contenedor.insertAdjacentHTML("afterbegin", `Score — You: ${humanScore} | Computer: ${computerScore}`)
            break
        case "winner":
            contenedor.insertAdjacentHTML("afterbegin", texto)
            break
    }
}

function getComputerChoice(){
    return ELECCIONES_POSIBLES[Math.floor(Math.random() * 3)]
}

function playRound(humanChoice){
    const computerChoice = getComputerChoice()

    switch(humanChoice){
        case "rock":
            if(computerChoice === "paper"){
                computerScore++
                mostrarEnDOM("round-result", COMPUTER_PAPER_WINS)
            }else if(computerChoice == "scissors"){
                humanScore++
                mostrarEnDOM("round-result", HUMAN_ROCK_WINS)
            }else{
                mostrarEnDOM("round-result", BOTH_EQUALS)
            }
            break
        case "paper":
            if(computerChoice === "scissors"){
                computerScore++
                mostrarEnDOM("round-result", COMPUTER_SCISSORS_WINS)
            }else if(computerChoice == "rock"){
                humanScore++
                mostrarEnDOM("round-result", HUMAN_PAPER_WINS)
            }else{
                mostrarEnDOM("round-result", BOTH_EQUALS)
            }
            break
        case "scissors":
            if(computerChoice === "rock"){
                computerScore++
                mostrarEnDOM("round-result", COMPUTER_ROCK_WINS)
            }else if(computerChoice == "paper"){
                humanScore++
                mostrarEnDOM("round-result", HUMAN_SCISSORS_WINS)
            }else{
                mostrarEnDOM("round-result", BOTH_EQUALS)
            }
            break
    }

    mostrarEnDOM("score")

    if(humanScore === 5){
        mostrarEnDOM("winner", "¡Has ganado la partida!")
        finalizarPartida()
    }else if(computerScore === 5){
        mostrarEnDOM("winner", "El ordenador gana la partida...")
        finalizarPartida()
    }
}

const handlers = []

function añadirEventoBotones(){
    ELECCIONES_POSIBLES.forEach((eleccion) => {
        let button = document.getElementById(eleccion)
        let handler = () => playRound(eleccion)
        handlers.push({ button, handler })
        button.addEventListener("click", handler)
    })
}

function finalizarPartida(){
    handlers.forEach(({ button, handler }) => {
        button.removeEventListener("click", handler)
        button.disabled = true
    })
}

onload = () => {
    añadirEventoBotones()
}
