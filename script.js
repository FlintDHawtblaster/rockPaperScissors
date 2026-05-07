//What the computer plays. It will be random
function getComputerChoice() {
    setNo = Math.floor(Math.random() * 3);
    
    switch (setNo) {
        case 0:
            return "rock";
        case 1:
            return "paper";
        case 2:
            return "scissors";
    }    
}

//Get the user input
function getHumanChoice() {
    let getChoice = prompt("Make your choice (rock, paper, or scissors?)");
    return getChoice.toLowerCase();
}

//Simulate a single round
function playRound(humanChoice, computerChoice) {
    let humanScore = 0;
    let computerScore = 0;

    if (humanChoice == "rock") {
        if (computerChoice == "rock") {
            console.log("It is a draw");
        } else if (computerChoice == "paper") {
            console.log("You lose! Rock loses to paper.");
            computerScore += 1;
        } else if (computerChoice == "scissors") {
            console.log("You win! Rock beats scissors.");
            humanScore += 1;
        }
    } else if (humanChoice == "paper") {
        if (computerChoice == "rock") {
            console.log("You win! Paper beats rock.");
            humanScore += 1;
        } else if (computerChoice == "paper") {
            console.log("It is a draw")
        } else if (computerChoice == "scissors"){
            console.log("You lose! Paper loses to scissors.")
            computerScore += 1;
        }
    } else if (humanChoice == "scissors") {
        if (computerChoice == "rock") {
            console.log("You lose! Scissors loses to rock.");
            computerScore += 1;
        } else if (computerChoice == "paper") {
            console.log("You win! Scissors beats paper");
            humanScore += 1;
        } else if (computerChoice == "scissors"){
            console.log("It is a draw");
        }
    }
}

function playGame() {
    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();

    playRound(humanSelection, computerSelection);

    console.log(`Computer's score: ${computerScore}`);
    console.log(`Human's score: ${humanScore}`);
    console.log();

}

playGame();
playGame();
playGame();
playGame();
playGame();
