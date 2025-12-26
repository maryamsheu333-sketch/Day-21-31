const gridContainer = document.getElementById('game-grid');
const movesDisplay = document.getElementById('moves');
const restartBtn = document.getElementById('restart');

// 1. Game Data (8 pairs of emojis)
const icons = ['🔥', '⭐', '🍀', '💎', '🍎', '🌈', '🍕', '🚀'];
const gameIcons = [...icons, ...icons]; // Duplicate to create pairs

// 2. State Variables
let hasFlippedCard = false;
let lockBoard = false;
let firstCard, secondCard;
let moves = 0;
let matchedPairs = 0;

// 3. Shuffle function (Fisher-Yates)
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// 4. Create Card Elements
function createBoard() {
    gridContainer.innerHTML = '';
    const shuffledIcons = shuffle(gameIcons);
    
    shuffledIcons.forEach(icon => {
        const card = document.createElement('div');
        card.classList.add('memory-card');
        card.dataset.icon = icon;
        
        card.innerHTML = `
            <div class="card-inner">
                <div class="front">❓</div>
                <div class="back">${icon}</div>
            </div>
        `;
        
        card.addEventListener('click', flipCard);
        gridContainer.appendChild(card);
    });
}

// 5. Card Flip Logic
function flipCard() {
    if (lockBoard) return;
    if (this === firstCard) return; // Prevent clicking same card twice

    this.classList.add('flip');

    if (!hasFlippedCard) {
        // First click
        hasFlippedCard = true;
        firstCard = this;
        return;
    }

    // Second click
    secondCard = this;
    moves++;
    movesDisplay.textContent = moves;
    checkForMatch();
}

// 6. Check for Match
function checkForMatch() {
    let isMatch = firstCard.dataset.icon === secondCard.dataset.icon;
    isMatch ? disableCards() : unflipCards();
}

function disableCards() {
    matchedPairs++;
    resetBoard();
    if (matchedPairs === icons.length) {
        setTimeout(() => alert(`You won in ${moves} moves!`), 500);
    }
}

function unflipCards() {
    lockBoard = true;
    setTimeout(() => {
        firstCard.classList.remove('flip');
        secondCard.classList.remove('flip');
        resetBoard();
    }, 1000);
}

function resetBoard() {
    [hasFlippedCard, lockBoard] = [false, false];
    [firstCard, secondCard] = [null, null];
}

function restartGame() {
    moves = 0;
    matchedPairs = 0;
    movesDisplay.textContent = 0;
    hasFlippedCard = false;
    lockBoard = false;
    createBoard();
}

// Initial Call
restartBtn.addEventListener('click', restartGame);
createBoard();