const ELECCIONES_POSIBLES = ["rock", "paper", "scissors"]

const COMPUTER_ROCK_WINS = "You lose! Rock beats Scissors"
const COMPUTER_PAPER_WINS = "You lose! Paper beats Rock"
const COMPUTER_SCISSORS_WINS = "You lose! Scissors beats Paper"
const HUMAN_ROCK_WINS = "You win! Rock beats Scissors"
const HUMAN_PAPER_WINS = "You win! Paper beats Rock"
const HUMAN_SCISSORS_WINS = "You win! Scissors beats Paper"
const BOTH_EQUALS = "BOTH ARE EQUALS!"

function getComputerChoice(){
    return ELECCIONES_POSIBLES[Math.floor(Math.random() * 3)]
}

function getHumanChoice(){
    let humanChoice = ""
    do{
        humanChoice = prompt("Choose your election: 'rock', 'paper', 'scissors'").trim().toLowerCase()
    }while(!ELECCIONES_POSIBLES.includes(humanChoice))
    return humanChoice
}

function playGame(){
    let humanScore = 0
    let computerScore = 0

    function playRound(humanChoice, computerChoice){
        switch(humanChoice){
            case "rock":
                if(computerChoice === "paper"){
                    computerScore++
                    console.log(COMPUTER_PAPER_WINS)
                }else if(computerChoice == "scissors"){
                    humanScore++
                    console.log(HUMAN_ROCK_WINS)
                }else{
                    console.log(BOTH_EQUALS)
                }
                break
            case "paper":
                if(computerChoice === "scissors"){
                    computerScore++
                    console.log(COMPUTER_SCISSORS_WINS)
                }else if(computerChoice == "rock"){
                    humanScore++
                    console.log(HUMAN_PAPER_WINS)
                }else{
                    console.log(BOTH_EQUALS)
                }
                break
            case "scissors":
                if(computerChoice === "rock"){
                    computerScore++
                    console.log(COMPUTER_ROCK_WINS)
                }else if(computerChoice == "paper"){
                    humanScore++
                    console.log(HUMAN_SCISSORS_WINS)
                }else{
                    console.log(BOTH_EQUALS)
                }
                break
        }
    }

    for(let rondas = 0; rondas < 5; rondas++){
        let humanChoice = getHumanChoice()
        let computerChoice = getComputerChoice()
        playRound(humanChoice, computerChoice)
    }

    alert(chooseWinner(humanScore, computerScore))
}

function chooseWinner(humanWins, computerWins){
    if(humanWins > computerWins){
        return "Human WINS!"
    }else if(computerWins > humanWins){
        return "Computer WINS!"
    }else{
        return "NOBODY WINS!"
    }
}

playGame()