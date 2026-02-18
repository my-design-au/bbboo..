const canvas = document.getElementById("pongCanvas");
const ctx = canvas.getContext("2d");

const ball = { x: 300, y: 200, dx: 4, dy: 4, radius: 10 };
const paddleHeight = 80, paddleWidth = 10;
const leftPaddle = { x: 10, y: 160, score: 0 };
const rightPaddle = { x: 580, y: 160, score: 0 };

let upPressed = false, downPressed = false;
let wPressed = false, sPressed = false;

document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp") upPressed = true;
    if (e.key === "ArrowDown") downPressed = true;
    if (e.key === "w") wPressed = true;
    if (e.key === "s") sPressed = true;
});

document.addEventListener("keyup", (e) => {
    if (e.key === "ArrowUp") upPressed = false;
    if (e.key === "ArrowDown") downPressed = false;
    if (e.key === "w") wPressed = false;
    if (e.key === "s") sPressed = false;
});

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw Ball
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI*2);
    ctx.fillStyle = "white";
    ctx.fill();
    ctx.closePath();

    // Draw Paddles
    ctx.fillRect(leftPaddle.x, leftPaddle.y, paddleWidth, paddleHeight);
    ctx.fillRect(rightPaddle.x, rightPaddle.y, paddleWidth, paddleHeight);

    // Draw Scores
    ctx.font = "32px Courier New";
    ctx.fillText(leftPaddle.score, 150, 50);
    ctx.fillText(rightPaddle.score, 450, 50);

    // Move Ball
    ball.x += ball.dx;
    ball.y += ball.dy;

    // Wall Bounce
    if (ball.y + ball.radius > canvas.height || ball.y - ball.radius < 0) ball.dy *= -1;

    // Paddle Collision
    if (ball.x - ball.radius < leftPaddle.x + paddleWidth && ball.y > leftPaddle.y && ball.y < leftPaddle.y + paddleHeight) ball.dx *= -1;
    if (ball.x + ball.radius > rightPaddle.x && ball.y > rightPaddle.y && ball.y < rightPaddle.y + paddleHeight) ball.dx *= -1;

    // Scoring
    if (ball.x < 0) { rightPaddle.score++; resetBall(); }
    if (ball.x > canvas.width) { leftPaddle.score++; resetBall(); }

    // Move Paddles
    if (wPressed && leftPaddle.y > 0) leftPaddle.y -= 5;
    if (sPressed && leftPaddle.y < canvas.height - paddleHeight) leftPaddle.y += 5;
    if (upPressed && rightPaddle.y > 0) rightPaddle.y -= 5;
    if (downPressed && rightPaddle.y < canvas.height - paddleHeight) rightPaddle.y += 5;

    requestAnimationFrame(draw);
}

function resetBall() {
    ball.x = 300; ball.y = 200;
    ball.dx *= -1;
}

draw();
