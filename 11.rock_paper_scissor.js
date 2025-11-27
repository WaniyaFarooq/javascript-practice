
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
    document.querySelector('.js-moves').innerHTML = `You picked   -  <img src="/imgs/${p1}-emoji.png" class="move-icon" alt="${p1}"> Computer picked  <img src="/imgs/${ComputerMove}-emoji.png" class="move-icon" alt="${ComputerMove}">`


}
