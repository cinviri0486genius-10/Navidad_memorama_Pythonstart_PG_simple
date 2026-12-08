// 14 pares iguales con los temas básicos de Python (28 cartas en total)
const items = [
    { id: 1, icon: "📦", name: "Variables" },
    { id: 2, icon: "🔤", name: "Cadenas" },
    { id: 3, icon: "🪆", name: "Anidación" },
    { id: 4, icon: "📏", name: "Indentación" },
    { id: 5, icon: "🔀", name: "if / elif" },
    { id: 6, icon: "🔁", name: "while y for" },
    { id: 7, icon: "⚙️", name: "Funciones" },
    { id: 8, icon: "🎲", name: "time y random" },
    { id: 9, icon: "🐢", name: "Turtle" },
    { id: 10, icon: "🎁", name: "Objetos y Métodos" },
    { id: 11, icon: "🔔", name: "Eventos" },
    { id: 12, icon: "📐", name: "Clases" },
    { id: 13, icon: "🦌", name: "Herencia" },
    { id: 14, icon: "🎮", name: "Pygame" }
];

const gameBoard = document.getElementById('game-board');
const movesDisplay = document.getElementById('moves');
const matchesDisplay = document.getElementById('matches');
const restartBtn = document.getElementById('restart-btn');
const winModal = document.getElementById('win-modal');
const finalMovesDisplay = document.getElementById('final-moves');
const playAgainBtn = document.getElementById('play-again-btn');

let flippedCards = [];
let matchedPairs = 0;
let moves = 0;
let lockBoard = false;

function initGame() {
    gameBoard.innerHTML = '';
    flippedCards = [];
    matchedPairs = 0;
    moves = 0;
    lockBoard = false;
    movesDisplay.textContent = moves;
    matchesDisplay.textContent = matchedPairs;
    winModal.classList.add('hidden');

    // Duplicar los 14 elementos para formar 28 cartas iguales por pareja
    const cardsArray = [...items, ...items];

    // Mezclar cartas
    for (let i = cardsArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [cardsArray[i], cardsArray[j]] = [cardsArray[j], cardsArray[i]];
    }

    cardsArray.forEach(item => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.id = item.id;

        card.innerHTML = `
            <div class="card-inner">
                <div class="card-front">
                    <span class="icon">🐍</span>
                    <span class="label">PyNavidad</span>
                </div>
                <div class="card-back">
                    <div class="emoji-icon">${item.icon}</div>
                    <div class="card-title">${item.name}</div>
                </div>
            </div>
        `;

        card.addEventListener('click', () => flipCard(card));
        gameBoard.appendChild(card);
    });
}

function flipCard(card) {
    if (lockBoard) return;
    if (card === flippedCards[0]) return;
    if (card.classList.contains('matched')) return;

    card.classList.add('flipped');
    flippedCards.push(card);

    if (flippedCards.length === 2) {
        moves++;
        movesDisplay.textContent = moves;
        checkForMatch();
    }
}

function checkForMatch() {
    const [card1, card2] = flippedCards;
    if (card1.dataset.id === card2.dataset.id) {
        card1.classList.add('matched');
        card2.classList.add('matched');
        matchedPairs++;
        matchesDisplay.textContent = matchedPairs;
        flippedCards = [];

        if (matchedPairs === items.length) {
            setTimeout(() => {
                finalMovesDisplay.textContent = moves;
                winModal.classList.remove('hidden');
            }, 500);
        }
    } else {
        lockBoard = true;
        setTimeout(() => {
            card1.classList.remove('flipped');
            card2.classList.remove('flipped');
            flippedCards = [];
            lockBoard = false;
        }, 900);
    }
}

function createSnowflakes() {
    const snowContainer = document.getElementById('snow-container');
    for (let i = 0; i < 30; i++) {
        const flake = document.createElement('div');
        flake.classList.add('snowflake');
        flake.textContent = '❄';
        flake.style.left = Math.random() * 100 + 'vw';
        flake.style.animationDuration = (Math.random() * 5 + 5) + 's';
        flake.style.animationDelay = Math.random() * 5 + 's';
        flake.style.fontSize = (Math.random() * 12 + 10) + 'px';
        snowContainer.appendChild(flake);
    }
}

restartBtn.addEventListener('click', initGame);
playAgainBtn.addEventListener('click', initGame);

createSnowflakes();
initGame();
