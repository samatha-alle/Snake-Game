const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const scoreElement = document.getElementById("score");
const finalScoreElement = document.getElementById("finalScore");
const gameOverElement = document.getElementById("gameOver");
const restartBtn = document.getElementById("restartBtn");

const box = 20;
const canvasSize = 400;

let snake = [
    { x: 9 * box, y: 10 * box }
];

let direction = "RIGHT";

let food = {
    x: Math.floor(Math.random() * 19 + 1) * box,
    y: Math.floor(Math.random() * 19 + 1) * box
};

let score = 0;
let game;

// Draw Snake
function drawSnake() {

    for (let i = 0; i < snake.length; i++) {

        // Snake Head
        if (i === 0) {
            ctx.font = "20px Arial";
            ctx.fillText("🐍", snake[i].x, snake[i].y + 18);
        }

        // Snake Body
        else {
            ctx.font = "18px Arial";
            ctx.fillText("", snake[i].x, snake[i].y + 18);
        }
    }
}

// Draw Food
function drawFood() {

    ctx.font = "20px Arial";
    ctx.fillText("🍎", food.x, food.y + 18);
}

// Controls
window.addEventListener("keydown", changeDirection);

function changeDirection(event) {
    const key = event.keyCode;

    if (key === 37 && direction !== "RIGHT") {
        direction = "LEFT";
    }
    else if (key === 38 && direction !== "DOWN") {
        direction = "UP";
    }
    else if (key === 39 && direction !== "LEFT") {
        direction = "RIGHT";
    }
    else if (key === 40 && direction !== "UP") {
        direction = "DOWN";
    }
}

// Collision Detection
function collision(head, array) {
    for (let i = 0; i < array.length; i++) {
        if (head.x === array[i].x && head.y === array[i].y) {
            return true;
        }
    }
    return false;
}

// Main Draw Function
function draw() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawSnake();
    drawFood();

    let snakeX = snake[0].x;
    let snakeY = snake[0].y;

    // Move Direction
    if (direction === "LEFT") snakeX -= box;
    if (direction === "UP") snakeY -= box;
    if (direction === "RIGHT") snakeX += box;
    if (direction === "DOWN") snakeY += box;

    // Eat Food
    if (snakeX === food.x && snakeY === food.y) {
        score++;
        scoreElement.innerText = score;

        food = {
            x: Math.floor(Math.random() * 19 + 1) * box,
            y: Math.floor(Math.random() * 19 + 1) * box
        };
    }
    else {
        snake.pop();
    }

    const newHead = {
        x: snakeX,
        y: snakeY
    };

    // Wall Collision
    if (
        snakeX < 0 ||
        snakeY < 0 ||
        snakeX >= canvasSize ||
        snakeY >= canvasSize ||
        collision(newHead, snake)
    ) {
        clearInterval(game);
        gameOverElement.classList.remove("d-none");
        finalScoreElement.innerText = score;

        return;
    }

    snake.unshift(newHead);
}

// Restart Game
restartBtn.addEventListener("click", restartGame);

function restartGame() {

    snake = [
        { x: 9 * box, y: 10 * box }
    ];
    direction = "RIGHT";

    food = {
        x: Math.floor(Math.random() * 19 + 1) * box,
        y: Math.floor(Math.random() * 19 + 1) * box
    };

    score = 0;
    scoreElement.innerText = score;

    gameOverElement.classList.add("d-none");

    clearInterval(game);
    game = setInterval(draw, 180);
}

// Start Game
game = setInterval(draw, 180);
