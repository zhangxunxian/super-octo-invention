const gameBoard = document.getElementById('game-board');
const startButton = document.getElementById('start-button');
const pauseButton = document.getElementById('pause-button');

const ROWS = 20;
const COLS = 10;
let gameInterval;

// Initialize the game board
gameBoard.style.gridTemplateRows = `repeat(${ROWS}, 1fr)`;
gameBoard.style.gridTemplateColumns = `repeat(${COLS}, 1fr)`;

function createBoard() {
    for (let i = 0; i < ROWS * COLS; i++) {
        const cell = document.createElement('div');
        cell.classList.add('cell');
        gameBoard.appendChild(cell);
    }
}

function startGame() {
    console.log('Game started');
    gameInterval = setInterval(() => {
        // Game logic goes here
    }, 500);
}

function pauseGame() {
    console.log('Game paused');
    clearInterval(gameInterval);
}

startButton.addEventListener('click', startGame);
pauseButton.addEventListener('click', pauseGame);

createBoard();