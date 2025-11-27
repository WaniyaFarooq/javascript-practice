
let score = JSON.parse(localStorage.getItem('score')) || {
    wins: 0,
    loses: 0,
    ties: 0
};

function updateScore() {
    document.querySelector('.js-score').innerHTML = `
Total wins: ${score.wins} ,
Total loses: ${score.loses} ,
Total ties :${score.ties} 

`;
}

updateScore();

/*if (!score){
score = {
   wins : 0,
   loses : 0,
    ties : 0
};
}*/
let ComputerMove = '';
function pickComputerMove() {

    const randomNumber = Math.random();
    if (randomNumber >= 0 && randomNumber < 1 / 3) { ComputerMove = 'Rock' }
    else if (randomNumber >= 1 / 3 && randomNumber < 2 / 3) { ComputerMove = 'Paper' }
    if (randomNumber >= 2 / 3 && randomNumber < 1) { ComputerMove = 'scissors' }

    return ComputerMove;
}
function playgame(p1) {
    ComputerMove = pickComputerMove();

    let result = '';
    if (p1 === "scissors") {
        if (ComputerMove === 'Rock') {
            result = ' You lose. ';
            score.loses++;
        }
        if (ComputerMove === 'scissors') {
            result = ' Tie. ';
            score.ties++;
        }
        if (ComputerMove === 'Paper') {
            result = ' You won. ';
            score.wins++;
        }
    }
    else if (p1 === "Rock") {
        if (ComputerMove === 'Rock') {
            result = ' Tie ';
            score.ties++;
        }
        if (ComputerMove === 'scissors') {
            result = ' You won ';
            score.wins++;
        }
        if (ComputerMove === 'Paper') {
            result = ' You lose. ';
            score.loses++;
        }
    }
    else if (p1 === "Paper") {
        if (ComputerMove === 'Rock') {
            result = ' You won. ';
            score.wins++;
        }
        if (ComputerMove === 'scissors') {
            result = ' You lose. ';
            score.loses++;
        }
        if (ComputerMove === 'Paper') {
            result = ' Tie. ';
            score.ties++;
        }
    }

    localStorage.setItem('score', JSON.stringify(score));


    updateScore();
    document.querySelector('.js-result').innerHTML = result;
    document.querySelector('.js-moves').innerHTML = `You picked   -  <img src="/imgs/${p1}-emoji.png" class="move-icon"
            alt="${p1}"> Computer picked  <img src="/imgs/${ComputerMove}-emoji.png" class="move-icon"
            alt="${ComputerMove}">`



}
let i;
function autoplay() {

    const autobtn = document.querySelector('.js-auto-btn');
    if (!autobtn.classList.contains('js-off')) {
        autobtn.classList.add('js-off');
        autobtn.innerHTML = 'Stop Playing';
        i = setInterval(function () {
            const c = pickComputerMove();
            playgame(c)
        }, 1000);

    }
    else {
        autobtn.classList.remove('js-off');
        autobtn.innerHTML = 'Auto Play';
        clearInterval(i);
        i = null;
    }
}

const e = document.querySelector('.js-rock-btn');
e.addEventListener('click', () => playgame('Rock'));
document.body.addEventListener('keydown', (event) => {
    if (event.key === 'r') {
        playgame('Rock');
    }
    else if (event.key === 'p') {
        playgame('Paper');
    }
    else if (event.key === 's') {
        playgame('scissors');
    }
    else if(event.key === 'a')
        autoplay();
});

const f = document.querySelector('.js-scissor-btn');
f.addEventListener('click', () => playgame('scissors'));


const g = document.querySelector('.js-paper-btn');
g.addEventListener('click', () => playgame('Paper'));

document.querySelector('.js-auto-btn').addEventListener('click', () => autoplay());

document.querySelector('.reset-btn').addEventListener('click',() =>
{
   

    document.querySelector('.confirmation-message').innerHTML = `Are you sure you want to reset the score?
     <button class="yes-btn" >Yes</button>  <button class="no-btn" >NO</button>`

     document.querySelector('.yes-btn').addEventListener('click',()=>{
 document.querySelector('.confirmation-message').innerHTML = ``;
score.loses = 0;
score.wins = 0;
score.ties = 0;
localStorage.removeItem('score');
updateScore();
});
document.querySelector('.no-btn').addEventListener('click',()=>{
 document.querySelector('.confirmation-message').innerHTML = ``;
});
})

