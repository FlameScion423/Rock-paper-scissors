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

//new human choice lgic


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
function resetScore(){
    computerScore = 0;
    humanScore = 0;
}
const result = document.querySelector(".result");
const score = document.querySelector(".score");

const choice = document.querySelectorAll("button");
choice.forEach(element => {

    element.addEventListener("click", () =>{ 
        playRound(element.value, getComputerChoice());
    });
});
displayScore(computerScore, humanScore);
//playing a round
function displayScore(computerScore, humanScore){
    score.textContent = "Player : " + humanScore + " Computer : " + computerScore;
    if(humanScore === 5 && computerScore === 5){
        result.textContent = "Player and computer have both reached 5 points !!! IT'S A DRAW !"
        resetScore();
    }
    else if(humanScore === 5){
        result.textContent = "Player has reached 5 points !!! YOU WIN !";
        resetScore();
    } else if (computerScore === 5){
        result.textContent = "Computer has reached 5 points !!! YOU LOSE !";
        resetScore();
    }
}

function playRound(humanChoice, computerChoice){
    if(humanChoice === computerChoice){
        result.textContent = ("draw! you both played " + humanChoice);
        humanScore++;
        computerScore++;
    }
    else if((humanChoice === "rock" && computerChoice === "scissors") ||
            (humanChoice === "paper" && computerChoice === "rock") ||
            (humanChoice === "scissors" && computerChoice === "paper")){
        result.textContent = ("You win! " + humanChoice + " beats " + computerChoice);
        humanScore++;
    }
    else{
        result.textContent = ("You lose! " + humanChoice + " loses to " + computerChoice)
        computerScore++;
    }
    displayScore(computerScore, humanScore);
}

console.log("final score:\ncomputer : " + computerScore + "\n player : " + humanScore);