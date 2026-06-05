let humanScore = 0;
let computerScore = 0;

//What the computer plays. It will be random
function getComputerChoice() {
    let setNo = Math.floor(Math.random() * 3);
    
    switch (setNo) {
        case 0:
            return "rock";
        case 1:
            return "paper";
        case 2:
            return "scissors";
    }    
}

//Simulate a single round
function playRound(humanChoice, computerChoice) {
    if (humanChoice == "rock") {
        if (computerChoice == "rock") {
            resultDiv.innerHTML += "It is a draw<br>";
        } else if (computerChoice == "paper") {
            resultDiv.innerHTML += "You lose! Rock loses to paper.<br>";
            computerScore += 1;
        } else if (computerChoice == "scissors") {
            resultDiv.innerHTML += "You win! Rock beats scissors.<br>";
            humanScore += 1;
        }
    } else if (humanChoice == "paper") {
        if (computerChoice == "rock") {
            resultDiv.innerHTML += "You win! Paper beats rock.<br>";
            humanScore += 1;
        } else if (computerChoice == "paper") {
            resultDiv.innerHTML += "It is a draw.<br>";
        } else if (computerChoice == "scissors"){
            resultDiv.innerHTML += "You lose! Paper loses to scissors.<br>";
            computerScore += 1;
        }
    } else if (humanChoice == "scissors") {
        if (computerChoice == "rock") {
            resultDiv.innerHTML += "You lose! Scissors loses to rock.<br>";
            computerScore += 1;
        } else if (computerChoice == "paper") {
            resultDiv.innerHTML += "You win! Scissors beats paper<br>";
            humanScore += 1;
        } else if (computerChoice == "scissors"){
            resultDiv.innerHTML += "It is a draw<br>";
        }
    }
}

function playGame(humanSelection) {

    if (humanScore >= 5 || computerScore >= 5) {
        return; 
    }

    const computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);

    // console.log(`Computer's score: ${computerScore}`);
    // console.log(`Human's score: ${humanScore}`);
    // console.log();
    
    resultDiv.innerHTML += `Computer's score: ${computerScore}  |  Human's score: ${humanScore}<br><br>`;

    if (humanScore === 5) {
        resultDiv.innerHTML += "<br>GAME OVER: YOU WON THE GAME! 🎉";
    } else if (computerScore === 5) {
        resultDiv.innerHTML += "<br>GAME OVER: YOU LOST THE GAME! 😢";
    }

}

const resultDiv = document.getElementById("result");
const rockBtn = document.querySelector("#rock");
const paperBtn = document.querySelector("#paper");
const scissorBtn = document.querySelector("#scissors");

rockBtn.addEventListener("click", ()=> {playGame("rock")});
paperBtn.addEventListener("click", ()=> {playGame("paper")});
scissorBtn.addEventListener("click", ()=> {playGame("scissors")}); 

