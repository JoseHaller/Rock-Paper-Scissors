function capitalize(text) {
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

let humanScore = 0;
let computerScore = 0;
const resultDiv = document.querySelector("#results");
const buttons = document.querySelectorAll("button");

function playRound(humanChoice, computerChoice) {
    const roundResult = document.createElement("p");
    const scoreDisplay = document.createElement("p");

    if (humanChoice === computerChoice) {
        roundResult.textContent = "It´s a Draw!";
    } else if (humanChoice === "Rock" && computerChoice === "Scissors" || humanChoice === "Scissors"
        && computerChoice === "Paper" || humanChoice === "Paper" && computerChoice === "Rock") {
        roundResult.textContent = `You win! ${humanChoice} beats ${computerChoice}`;
        humanScore += 1;
    } else {
        roundResult.textContent = `You lose! ${computerChoice} beats ${humanChoice}`;
        computerScore += 1;
    }
    scoreDisplay.textContent = `Human: ${humanScore} - Computer: ${computerScore}`;
    resultDiv.textContent = "";
    resultDiv.appendChild(roundResult);
    resultDiv.appendChild(scoreDisplay);
    if (humanScore === 5 || computerScore === 5) {
        const winnerMensage = document.createElement("h2")
        if (humanScore === 5) {
            winnerMensage.textContent = `Human win! Score: ${humanScore}`
        } else {
            winnerMensage.textContent = `Computer win! Score: ${computerScore}`
        }
        resultDiv.appendChild(winnerMensage);
        buttons.forEach((btn) => {
        btn.disabled = true;
    });

    }

}


buttons.forEach((button) => {
    button.addEventListener("click", () => {
        playRound(button.id, getComputerChoice());
    });
});


