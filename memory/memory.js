const grid = document.getElementById('grid');
const symbols = ['🍎', '🍌', '🍇', '🍓', '🍒', '🍍', '🥝', '🍋'];
let cards = [...symbols, ...symbols];
let flippedCards = [];
let matchedCount = 0;

function shuffle(array) {
    return array.sort(() => Math.random() - 0.5);
}

function createBoard() {
    grid.innerHTML = '';
    shuffle(cards).forEach((symbol) => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.symbol = symbol;
        card.innerText = symbol;
        card.addEventListener('click', flipCard);
        grid.appendChild(card);
    });
}

function flipCard() {
    if (flippedCards.length < 2 && !this.classList.contains('flipped')) {
        this.classList.add('flipped');
        flippedCards.push(this);

        if (flippedCards.length === 2) {
            checkMatch();
        }
    }
}

function checkMatch() {
    const [card1, card2] = flippedCards;
    if (card1.dataset.symbol === card2.dataset.symbol) {
        setTimeout(() => {
            card1.classList.add('matched');
            card2.classList.add('matched');
            matchedCount += 2;
            if (matchedCount === cards.length) alert('You won!');
            flippedCards = [];
        }, 500);
    } else {
        setTimeout(() => {
            card1.classList.remove('flipped');
            card2.classList.remove('flipped');
            flippedCards = [];
        }, 800);
    }
}

function resetGame() {
    matchedCount = 0;
    flippedCards = [];
    createBoard();
}

createBoard();
