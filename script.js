function getComputerChoice() {
  const choice = Math.floor(Math.random() * 3);
  if (choice === 0) {
    return "rock";
  } else if (choice === 1) {
    return "scissors";
  } else {
    return "paper";
  }
}

function getHumanChoice() {
  let raw = prompt("Rock, Paper, or Scissors?");

  while (true) {
    if (raw === null) {
      raw = prompt("Please enter rock, paper, or scissors:");
      continue;
    }

    const choice = raw.trim().toLowerCase();

    if (choice === "rock" || choice === "paper" || choice === "scissors") {
      return choice;
    }

    raw = prompt("Invalid choice. Enter rock, paper, or scissors:");
  }
}

function capitalize(word) {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {
  const human = humanChoice.trim().toLowerCase();
  const computer = computerChoice.trim().toLowerCase();

  if (human === computer) {
    console.log(`It's a tie! Both picked ${capitalize(human)}.`);
    return "tie";
  }

  const humanWins =
    (human === "rock" && computer === "scissors") ||
    (human === "paper" && computer === "rock") ||
    (human === "scissors" && computer === "paper");

  if (humanWins) {
    humanScore += 1;
    console.log(`You win! ${capitalize(human)} beats ${capitalize(computer)}.`);
    return "human";
  } else {
    computerScore += 1;
    console.log(`You lose! ${capitalize(computer)} beats ${capitalize(human)}.`);
    return "computer";
  }
}

function playGame() {
  humanScore = 0;
  computerScore = 0;

  for (let round = 1; round <= 5; round++) {
    console.log(`--- Round ${round} ---`);
    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);
    console.log(`Score -> You: ${humanScore} | Computer: ${computerScore}`);
  }

  console.log("=== Final Result ===");
  if (humanScore > computerScore) {
    console.log(`You win the game! (${humanScore} to ${computerScore})`);
  } else if (computerScore > humanScore) {
    console.log(`Computer wins the game! (${computerScore} to ${humanScore})`);
  } else {
    console.log(`The game is a tie! (${humanScore} to ${computerScore})`);
  }
}

playGame();
