//Computer choice logic

function getComputerChoice(){
    // choose a random number using math.random * 100 and take the rest after dividing by 3
    let computerChoiceNb = Math.floor(100 * Math.random()) % 3;
    let computerChoice = "";

    //if 0 -> rock, 1 -> paper, 2 -> scissors
    switch(computerChoiceNb){
        case 0:
            computerChoice = "rock";
            break;
        case 1:
            computerChoice = "paper";
            break;
        case 2:
            computerChoice = "scissors";
            break;
    }
    return computerChoice;
}

//player choice
let computerSelection = ""
let humanSelection = ""

//new human choice lgic
const choice = document.querySelectorAll("button");
choice.forEach(element => {

    element.addEventListener("click", () =>{ 
        playRound(element.value, getComputerChoice())
    });
});

// function getHumanChoice(){  i just dont want to remove this but its outdated
//     //function prompts user to pick rock, paper, or scissors
//     let choices = ["rock", "paper", "scissors"];
//     let humanChoice = "";
//     do{
//         humanChoice = prompt("choose rock, paper, or scissors").toLowerCase();
//     }while(!choices.includes(humanChoice));
//     return humanChoice;
// }

//initialize score
let computerScore = 0;
let humanScore = 0;

//playing a round

function playRound(humanChoice, computerChoice){
    if(humanChoice === computerChoice){
        console.log("draw !! you both played " + humanChoice);

    }
    else if((humanChoice === "rock" && computerChoice === "scissors") || (humanChoice === "paper" && computerChoice === "rock") || (humanChoice === "scissors" && computerChoice === "paper")){
        console.log("You win! " + humanChoice + " beats " + computerChoice);
        humanScore++;
    }
    else{
        console.log("You lose! " + humanChoice + " loses to " + computerChoice)
        computerScore++;
    }
}
function playGame(){
    computerSelection = getComputerChoice();
    humanSelection = getHumanChoice();
    playRound(humanSelection, computerSelection);
}

console.log("final score:\ncomputer : " + computerScore + "\n player : " + humanScore);