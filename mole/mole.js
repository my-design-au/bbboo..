const holes = document.querySelectorAll('.hole');
const scoreBoard = document.querySelector('#score');
const startBtn = document.querySelector('#start-btn');
let lastHole;
let score = 0;
let timeUp = false;

// Create mole elements
holes.forEach(hole => {
    const mole = document.createElement('div');
    mole.classList.add('mole');
    mole.addEventListener('click', whack);
    hole.appendChild(mole);
});

function randomHole(holes) {
    const idx = Math.floor(Math.random() * holes.length);
    const hole = holes[idx];
    if (hole === lastHole) return randomHole(holes);
    lastHole = hole;
    return hole;
}

function peep() {
    const time = Math.random() * (1000 - 500) + 500;
    const hole = randomHole(holes);
    hole.classList.add('up');
    setTimeout(() => {
        hole.classList.remove('up');
        if (!timeUp) peep();
    }, time);
}

function startGame() {
    score = 0;
    scoreBoard.textContent = "Score: 0";
    timeUp = false;
    peep();
    setTimeout(() => timeUp = true, 10000); // 10 second rounds
}

function whack(e) {
    if(!e.isTrusted) return; // Prevent cheaters
    score++;
    this.parentNode.classList.remove('up');
    scoreBoard.textContent = "Score: " + score;
}

startBtn.addEventListener('click', startGame);
