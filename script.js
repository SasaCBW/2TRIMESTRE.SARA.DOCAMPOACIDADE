const game = document.getElementById("game");
const player = document.getElementById("player");
const scoreText = document.getElementById("score");
const message = document.getElementById("message");

let score = 0;
let playerX = 280;
let gameOver = false;

document.addEventListener("keydown", (e) => {

    if(gameOver) return;

    if(e.key === "ArrowLeft" && playerX > 0){
        playerX -= 25;
    }

    if(e.key === "ArrowRight" && playerX < 560){
        playerX += 25;
    }

    player.style.left = playerX + "px";
});

function createItem(){

    if(gameOver) return;

    const item = document.createElement("div");

    const foods = ["🍅","🌽","🥕","🍎","🥔"];

    item.innerHTML = foods[Math.floor(Math.random()*foods.length)];

    item.classList.add("item");

    item.style.left = Math.random()*560 + "px";
    item.style.top = "0px";

    game.appendChild(item);

    let pos = 0;

    const fall = setInterval(()=>{

        if(gameOver){
            clearInterval(fall);
            return;
        }

        pos += 4;
        item.style.top = pos + "px";

        const itemRect = item.getBoundingClientRect();
        const playerRect = player.getBoundingClientRect();

        if(
            itemRect.left < playerRect.right &&
            itemRect.right > playerRect.left &&
            itemRect.top < playerRect.bottom &&
            itemRect.bottom > playerRect.top
        ){
            score++;
            scoreText.innerHTML = "Pontos: " + score;
            item.remove();
            clearInterval(fall);
        }

        if(pos > 500){
            item.remove();
            clearInterval(fall);
        }

    },20);
}

function createObstacle(){

    if(gameOver) return;

    const obs = document.createElement("div");

    obs.innerHTML = "🪨";

    obs.classList.add("obstacle");

    obs.style.left = Math.random()*560 + "px";
    obs.style.top = "0px";

    game.appendChild(obs);

    let pos = 0;

    const fall = setInterval(()=>{

        if(gameOver){
            clearInterval(fall);
            return;
        }

        pos += 5;
        obs.style.top = pos + "px";

        const obsRect = obs.getBoundingClientRect();
        const playerRect = player.getBoundingClientRect();

        if(
            obsRect.left < playerRect.right &&
            obsRect.right > playerRect.left &&
            obsRect.top < playerRect.bottom &&
            obsRect.bottom > playerRect.top
        ){
            gameOver = true;
            message.innerHTML =
            "🚜 Fim de Jogo! Você entregou " +
            score +
            " alimentos para a cidade!";
        }

        if(pos > 500){
            obs.remove();
            clearInterval(fall);
        }

    },20);
}

setInterval(createItem, 1000);
setInterval(createObstacle, 2200);
