const outcomeDisplay = document.getElementById('outcome');
const playerDisplay = document.getElementById('player-choice');
const computerDisplay = document.getElementById('computer-choice');
const choices = ['rock', 'paper', 'scissors'];
const emojis = { rock: '🪨', paper: '📄', scissors: '✂️' };

document.querySelectorAll('.choice').forEach(button => {
    button.addEventListener('click', (e) => {
        const playerChoice = e.target.id || e.target.parentElement.id;
        const computerChoice = choices[Math.floor(Math.random() * 3)];
        
        playerDisplay.innerText = `You: ${emojis[playerChoice]}`;
        computerDisplay.innerText = `Computer: ${emojis[computerChoice]}`;
        
        determineWinner(playerChoice, computerChoice);
    });
});

function determineWinner(player, computer) {
    if (player === computer) {
        outcomeDisplay.innerText = "It's a Tie!";
    } else if (
        (player === 'rock' && computer === 'scissors') ||
        (player === 'paper' && computer === 'rock') ||
        (player === 'scissors' && computer === 'paper')
    ) {
        outcomeDisplay.innerText = "You Win! 🎉";
    } else {
        outcomeDisplay.innerText = "Computer Wins! 🤖";
    }
}
