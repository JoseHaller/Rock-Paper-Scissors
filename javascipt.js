function capitalize(text){
    let cap = text.at(0)
    cap = cap.toUpperCase()
    let rest = text.slice(1)
    rest = rest.toLowerCase()
    return cap + rest
}

function getComputerChoice() {
    const options = ["Rock", "Paper", "Scissors"];
    let choice = options[Math.floor(Math.random() * options.length)];
    return choice;
    
}
 
function getHumanChoice() {
    let pick = prompt("Choose between rock, paper, or scissors: ");
    while (!pick){
        console.log("Choose a option...");
        pick = prompt("Choose between rock, paper, or scissors: ");
    }
    pick = capitalize(pick);
    return pick;
}


function playGame(){
    let humanScore = 0;
    let computerScore = 0;

    function playRound(humanChoice, computerChoice){
    if(humanChoice === computerChoice){
        console.log("Its a draw");
    }else if(humanChoice === "Rock" && computerChoice === "Scissors" || humanChoice === "Scissors"
        && computerChoice === "Paper" || humanChoice === "Paper" && computerChoice === "Rock"){
            console.log(`You win! ${humanChoice} beats ${computerChoice}`);
            humanScore += 1;
        }else{
            console.log(`You lose! ${computerChoice} beats ${humanChoice}`);
            computerScore += 1;
    }
    
}
    for(let i = 0; i < 5; i++) {
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection);
    }
    if(humanScore > computerScore) {
        console.log(`You win! Your score: ${humanScore} beat computer score: ${computerScore}`)

    }else if(humanScore < computerScore) {
        console.log(`You lose! Your score: ${humanScore} dont beat computer score: ${computerScore}`)

    }else {
        console.log(`Its a draw! Your score: ${humanScore} its equal than computer score: ${computerScore}`)
    }
}

playGame()