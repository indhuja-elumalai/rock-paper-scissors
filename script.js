const choices = document.querySelectorAll('.choice');
const playerScoreSpan = document.getElementById('player-score');
const computerScoreSpan = document.getElementById('computer-score');
const roundSpan = document.getElementById('round');
const feedbackDiv = document.getElementById('feedback');
const playAgainBtn = document.getElementById('play-again');

let playerScore = 0;
let computerScore = 0;
let round = 0;
const totalRounds = 5;



choices.forEach(choice => {
    choice.addEventListener('click', () => {
        if (round >= totalRounds) return;

        const playerChoice = choice.getAttribute('data-choice');
        const computerChoice = getComputerChoice();
        const winner = determineWinner(playerChoice, computerChoice);

        round++;
        roundSpan.textContent = round;

        if (winner === 'player') {
            playerScore++;
            feedbackDiv.textContent = `You Win! ${playerChoice} beats ${computerChoice}`;
        } else if (winner === 'computer') {
            computerScore++;
            feedbackDiv.textContent = `You Lose! ${computerChoice} beats ${playerChoice}`;
        } else {
            feedbackDiv.textContent = `It's a Tie! You both chose ${playerChoice}`;
        }

        playerScoreSpan.textContent = playerScore;
        computerScoreSpan.textContent = computerScore;

        if (round === totalRounds) {
            showFinalResult();
        }
    });
});

playAgainBtn.addEventListener('click', () => {
    playerScore = 0;
    computerScore = 0;
    round = 0;
    roundSpan.textContent = round;
    playerScoreSpan.textContent = playerScore;
    computerScoreSpan.textContent = computerScore;
    feedbackDiv.textContent = '';
    playAgainBtn.style.display = 'none';
});

function getComputerChoice() {
    const choices = ['Rock', 'Paper', 'Scissors'];
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}

function determineWinner(player, computer) {
    if (player === computer) return 'tie';
    if (
        (player === 'Rock' && computer === 'Scissors') ||
        (player === 'Paper' && computer === 'Rock') ||
        (player === 'Scissors' && computer === 'Paper')
    ) return 'player';
    return 'computer';
}

function showFinalResult() {
    if (playerScore > computerScore) {
        feedbackDiv.textContent = '🎉 Congratulations! You Won The Game!';
    } else if (computerScore > playerScore) {
        feedbackDiv.textContent = '😢 Game Over! Computer Wins The Game!';
    } else {
        feedbackDiv.textContent = "🤝 It's a Tie Game! Try Again!";
    }
    playAgainBtn.style.display = 'inline-block';
}
