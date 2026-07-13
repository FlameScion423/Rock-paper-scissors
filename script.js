//Computer choice logic

// choose a random number using math.random * 100 and take the rest after dividing by 3
let computerChoiceNb = Math.floor(100 * Math.random()) % 3;
let computerChoice = "";

//if 0 -> rock, 1 -> paper, 2 -> scissors
switch(computerChoiceNb){
    case 0:
        computerChoice = "Rock";
        break;
    case 1:
        computerChoice = "Paper";
        break;
    case 2:
        computerChoice = "Scissors";
        break;
}
