const playBoard = document.querySelector(".play-board");
const scoreElement = document.querySelector(".score");
const highScoreElement = document.querySelector(".high-score");

let gameOver = false;
let foodX  , foodY ;
let snakeX = 5,snakeY = 10;
let snakeBody = [];
let velocityX = 0, velocityY = 0;
let setIntervalId;
let score = 0;

// Getting high score form the local storage
let highScore = localStorage.getItem("high-Score") || 0;

const changeFoodPosition = () => {
    //Passing a random 0 - 30 value as food position
    foodX = Math.floor(Math.random()* 30) +1;
    foodY = Math.floor(Math.random()* 30) +1;
}
const handleGameOver = () => {
    //Clearing the timer and reloading the page on game over
    clearInterval(setIntervalId);
    alert("Game Over! Press OK to replay...");
    location.reload();
}
const changeDirection = (e) =>{
    // Changing velocity value based on key press
    if (e.key === "ArrowUp"){
        velocityX = 0;
        velocityY = -1;
    }else if(e.key ==="ArrowDown" && velocityY != -1){
        velocityX = 0;
        velocityY = 1;

    }
    else if(e.key ==="ArrowLeft"&& velocityX !=1){
        velocityX = -1;
        velocityY = 0;
    }
    else if(e.key ==="ArrowRight"&& velocityY !=1){
        velocityX = 1;
        velocityY = 0;
    } 
    
         
}

const initGame = () =>{
    if(gameOver) return handleGameOver();
    let htmlMarkup = `<div class="food"style="grid-area:${foodY}/${foodX}"></div>`;

    // Checking if the snake hit the food
    if(snakeX === foodX && snakeY === foodY){
        changeFoodPosition();
        snakeBody.push([foodX,foodY]);// Pushing food position to snake body array
        score++; // increment score by 1

        highScore = score >= highScore ? score : highScore;
        localStorage.setItem("high-score",highScore);
        scoreElement.innerText =`Score: ${score}`;
        highScoreElement.innerText = `High Score: ${highScore}`;
    }
    for (let i = snakeBody.length -1; i > 0; i--){
        // Shifting forward the values of the elements in the snake body by one
        snakeBody[i] = snakeBody[i - 1];
    }    
    
    snakeBody[0] = [snakeX,snakeY]; // Setting first element of snake body to current snake position

    // Updating the snake's head position based on the current velocity
    snakeX += velocityX;
    snakeY += velocityY;
    
    // Chacking if the snake's head is out of wall, if so setting gameOver to true
    if(snakeX <= 0 || snakeX > 30 ||snakeY <= 0 ||snakeX > 30){
        gameOver = true;
    }     

for(let i = 0; i < snakeBody. length;i++){
    // Adding a dir for each part of the snake's body
    htmlMarkup += `<div class="head"style="grid-area:${snakeBody[i][1]}/${snakeBody[i][0]}"></div>`;
    // Checking if the snake head hit the body, if so set gameOver to true
    if(i !== 0 && snakeBody[0][1] === snakeBody[i][1] && snakeBody[0][0] === snakeBody[i][0]) {
        gameOver = true;
    }
}
if(score === 5){
    htmlMarkup += `<div class="star" style="grid-area:2/15; font-size:22px;">⭐</div>`;
}
if (score === 7){
    alert("🎉 Congratulations! You Win 🎉");
    gameOver = true;
    clearInterval(setIntervalId);
}

    playBoard.innerHTML = htmlMarkup;
};

changeFoodPosition();
setIntervalId = setInterval(initGame,250);
document.addEventListener("keydown", changeDirection);