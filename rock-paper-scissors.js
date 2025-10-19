const score = JSON.parse(localStorage.getItem('score')) || {wins: 0, losses: 0, ties: 0};

updateScoreElement();

function playGame(playerMove) {
  removeResetScoreMsg();
  const computerMove = pickComputerMove();
  const result = decideResult(playerMove, computerMove);
  updateScore(result);
  showResult(playerMove, computerMove, result, score);
}

function pickComputerMove() {
  const randomNumber = Math.random();
  let computerMove = '';

  if (randomNumber >= 0 && randomNumber < 1/3) 
    computerMove = 'rock';
  else if (randomNumber >= 1/3 && randomNumber < 2/3) 
    computerMove = 'paper'   
  else if (randomNumber >= 2/3 && randomNumber < 1) 
    computerMove = 'scissors'

  return computerMove;
}

function decideResult(playerMove, computerMove) {
  if (playerMove === 'rock') {
    if (computerMove === 'rock') 
      return 'Tie.';
    else if (computerMove === 'paper') 
      return 'You lose.';
    else if (computerMove === 'scissors') 
      return 'You win.';
  }
  else if (playerMove === 'paper') {
    if (computerMove === 'rock') 
      return 'You win.';
    else if (computerMove === 'paper') 
      return 'Tie.';
    else if (computerMove === 'scissors') 
      return 'You lose.';
  }
  else if (playerMove === 'scissors') {
    if (computerMove === 'rock') 
      return 'You lose.';
    else if (computerMove === 'paper') 
      return 'You win.';
    else if (computerMove === 'scissors') 
      return 'Tie.';
  }
}

function updateScore(result) {
  // update score
  if (result === 'You win.') {
    score.wins++;
  } else if (result === 'You lose.') {
    score.losses++;
  } else if (result === 'Tie.') {
    score.ties++;
  }
  // save updated score to local storage
  // convert score to str as local storage supports only strings
  localStorage.setItem('score', JSON.stringify(score));
  updateScoreElement();
}

function updateScoreElement() {
  document.querySelector('.js-score')
    .innerHTML = `Wins: ${score.wins}, Losses: ${score.losses}, Ties: ${score.ties}`;
}

function showResult(playerMove, computerMove, result, score) {
  // display result
  document.querySelector('.js-result')
    .innerHTML = result;

  // display moves
  document.querySelector('.js-moves')
    .innerHTML = 
    `You
    <img src = "images/${playerMove}-emoji.png" class = "move-icon"> 
    <img src = "images/${computerMove}-emoji.png" class = "move-icon"> 
    Computer`;
}

function resetScore() {
  score.wins = 0;
  score.losses = 0;
  score.ties = 0;
  localStorage.removeItem('score');
  updateScoreElement();
  document.querySelector('.js-reset-score-message')
    .innerHTML = 'Score was reset.';
}

function removeResetScoreMsg() {
  const msg = document.querySelector('.js-reset-score-message')
  if (msg.innerHTML)
    msg.innerHTML = '';

}