const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const carWidth = 50;
const carHeight = 100;
const roadWidth = 200;
const canvasWidth = canvas.width;
const canvasHeight = canvas.height;

let carX = (canvasWidth - carWidth) / 2;
const carY = canvasHeight - carHeight - 20;

const obstacles = [];
const obstacleWidth = 50;
const obstacleHeight = 100;
const obstacleSpeed = 3;
let score = 0;

document.addEventListener('keydown', moveCar);

function moveCar(e) {
    if (e.key === 'ArrowLeft' && carX > (canvasWidth - roadWidth) / 2) {
        carX -= 20;
    }
    if (e.key === 'ArrowRight' && carX < (canvasWidth + roadWidth) / 2 - carWidth) {
        carX += 20;
    }
}

function drawCar() {
    ctx.fillStyle = 'blue';
    ctx.fillRect(carX, carY, carWidth, carHeight);
}

function drawRoad() {
    ctx.fillStyle = 'gray';
    ctx.fillRect((canvasWidth - roadWidth) / 2, 0, roadWidth, canvasHeight);
}

function drawObstacles() {
    ctx.fillStyle = 'red';
    obstacles.forEach(obstacle => {
        ctx.fillRect(obstacle.x, obstacle.y, obstacleWidth, obstacleHeight);
        obstacle.y += obstacleSpeed;

        if (obstacle.y > canvasHeight) {
            obstacles.shift();
            score++;
        }

        if (
            carX < obstacle.x + obstacleWidth &&
            carX + carWidth > obstacle.x &&
            carY < obstacle.y + obstacleHeight &&
            carY + carHeight > obstacle.y
        ) {
            alert(`Game Over! Your score: ${score}`);
            document.location.reload();
        }
    });
}

function createObstacle() {
    const min = (canvasWidth - roadWidth) / 2;
    const max = (canvasWidth + roadWidth) / 2 - obstacleWidth;
    const obstacleX = Math.floor(Math.random() * (max - min + 1)) + min;
    obstacles.push({ x: obstacleX, y: -obstacleHeight });
}

function updateGame() {
    ctx.clearRect(0, 0, canvasWidth, canvasHeight);
    drawRoad();
    drawCar();
    drawObstacles();

    requestAnimationFrame(updateGame);
}

setInterval(createObstacle, 2000);
updateGame();
