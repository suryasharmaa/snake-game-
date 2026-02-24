const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');

// Set canvas size based on screen size
function resizeCanvas() {
    const size = Math.min(window.innerWidth - 40, window.innerHeight - 200);
    canvas.width = size;
    canvas.height = size;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// Game constants
const gridSize = 20;
const tileCount = canvas.width / gridSize;
let speed = 7;

// Game variables
let snake = [
    { x: 10, y: 10 }
];
let food = { x: 15, y: 15 };
let dx = 0;
let dy = 0;
let score = 0;
let gameLoop;
let gameStarted = false;

// Mobile controls
const leftBtn = document.getElementById('leftBtn');
const rightBtn = document.getElementById('rightBtn');
const upBtn = document.getElementById('upBtn');
const downBtn = document.getElementById('downBtn');

leftBtn.addEventListener('touchstart', () => {
    if (dx === 0) {
        dx = -1;
        dy = 0;
    }
});

rightBtn.addEventListener('touchstart', () => {
    if (dx === 0) {
        dx = 1;
        dy = 0;
    }
});

upBtn.addEventListener('touchstart', () => {
    if (dy === 0) {
        dx = 0;
        dy = -1;
    }
});

downBtn.addEventListener('touchstart', () => {
    if (dy === 0) {
        dx = 0;
        dy = 1;
    }
});

// Keyboard controls
document.addEventListener('keydown', (e) => {
    if (!gameStarted) {
        gameStarted = true;
        startGame();
    }
    
    switch(e.key) {
        case 'ArrowLeft':
            if (dx === 0) {
                dx = -1;
                dy = 0;
            }
            break;
        case 'ArrowRight':
            if (dx === 0) {
                dx = 1;
                dy = 0;
            }
            break;
        case 'ArrowUp':
            if (dy === 0) {
                dx = 0;
                dy = -1;
            }
            break;
        case 'ArrowDown':
            if (dy === 0) {
                dx = 0;
                dy = 1;
            }
            break;
    }
});

function startGame() {
    if (gameLoop) clearInterval(gameLoop);
    gameLoop = setInterval(update, 1000 / speed);
}

function update() {
    // Move snake
    const head = { x: snake[0].x + dx, y: snake[0].y + dy };
    snake.unshift(head);

    // Check if snake ate food
    if (head.x === food.x && head.y === food.y) {
        score += 10;
        scoreElement.textContent = `Score: ${score}`;
        generateFood();
        // Increase speed every 50 points
        if (score % 50 === 0) {
            speed += 1;
            clearInterval(gameLoop);
            gameLoop = setInterval(update, 1000 / speed);
        }
    } else {
        snake.pop();
    }

    // Check for collisions
    if (isCollision()) {
        gameOver();
        return;
    }

    draw();
}

function isCollision() {
    const head = snake[0];
    
    // Wall collision
    if (head.x < 0 || head.x >= tileCount || head.y < 0 || head.y >= tileCount) {
        return true;
    }
    
    // Self collision
    for (let i = 1; i < snake.length; i++) {
        if (head.x === snake[i].x && head.y === snake[i].y) {
            return true;
        }
    }
    
    return false;
}

function generateFood() {
    food = {
        x: Math.floor(Math.random() * tileCount),
        y: Math.floor(Math.random() * tileCount)
    };
    
    // Make sure food doesn't spawn on snake
    for (let segment of snake) {
        if (food.x === segment.x && food.y === segment.y) {
            generateFood();
            break;
        }
    }
}

function draw() {
    // Clear canvas
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw snake
    ctx.fillStyle = '#4CAF50';
    snake.forEach(segment => {
        ctx.fillRect(segment.x * gridSize, segment.y * gridSize, gridSize - 2, gridSize - 2);
    });

    // Draw food
    ctx.fillStyle = 'red';
    ctx.fillRect(food.x * gridSize, food.y * gridSize, gridSize - 2, gridSize - 2);
}

function gameOver() {
    clearInterval(gameLoop);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.75)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = 'white';
    ctx.font = '30px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Game Over!', canvas.width / 2, canvas.height / 2);
    ctx.font = '20px Arial';
    ctx.fillText(`Final Score: ${score}`, canvas.width / 2, canvas.height / 2 + 40);
    ctx.fillText('Press any arrow key to restart', canvas.width / 2, canvas.height / 2 + 80);
    
    // Reset game state
    snake = [{ x: 10, y: 10 }];
    dx = 0;
    dy = 0;
    score = 0;
    speed = 7;
    scoreElement.textContent = `Score: ${score}`;
    generateFood();
    gameStarted = false;
}

// Initial draw
draw(); 