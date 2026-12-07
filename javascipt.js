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
    return choice
    
}
 
function getHumanChoice() {
    let pick = prompt("Choose between rock, paper, or scissors: ")
    while (!pick){
        console.log("Choose a option...")
        pick = prompt("Choose between rock, paper, or scissors: ")
    }
    capitalize(pick)
    return pick
}

