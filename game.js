document.addEventListener("DOMContentLoaded", () => {
    const startScreen = document.querySelector('.start_screen');
    const gameScreen = document.querySelector('.game_screen');

    document.getElementById('playBtn').addEventListener('click', () => {
        startScreen.style.display = 'none';
        gameScreen.style.display = 'block';
    });

    const playerScore = document.querySelector('#playerScore');
    const computerScore = document.querySelector('#computerScore');
    const playerImg = document.querySelector('#playerImg');
    const computerImg = document.querySelector('#computerImg');
    const resultText = document.querySelector('#resultText');

    document.getElementById('reset').addEventListener('click', () => {
        playerScore.textContent = 0;
        computerScore.textContent = 0;
        playerImg.src = '';
        computerImg.src = '';
        resultText.textContent = 'RESULT';
    });

    function computerChoice() {
        const choices = ['rock', 'paper', 'scissors'];
        return choices[Math.floor(Math.random() * 3)];
    }

    document.getElementById('rockBtn').addEventListener('click', () => {
        const playerChoice = 'rock';
        const compChoice = computerChoice();

        playerImg.src = 'rock.png';
        computerImg.src = `${computerChoice()}.png`;

        const winner = chooseWinner(playerChoice, compChoice);
        updateScore(winner);
    });
    document.getElementById('scissorsBtn').addEventListener('click', () => {
        const playerChoice = 'scissors';
        const compChoice = computerChoice();

        playerImg.src = 'scissors.png';
        computerImg.src = `${computerChoice()}.png`;

        const winner = chooseWinner(playerChoice, compChoice);
        updateScore(winner);
    });
    document.getElementById('paperBtn').addEventListener('click', () => {
        const playerChoice = 'paper';
        const compChoice = computerChoice();

        playerImg.src = 'paper.png';
        computerImg.src = `${computerChoice()}.png`;

        const winner = chooseWinner(playerChoice, compChoice);
        updateScore(winner);
    });

    function chooseWinner(playerChoice, computerChoice) {
        if (playerChoice == computerChoice)
            return 'draw';
        if (
            (playerChoice == 'rock' && computerChoice === 'scissors') ||
            (playerChoice == 'paper' && computerChoice === 'rock') ||
            (playerChoice == 'scissors' && computerChoice === 'paper')
        )
            return 'player';
        return 'computer';
    }
    function updateScore(winner) {
        if (winner == 'player') {
            playerScore.textContent = parseInt(playerScore.textContent) + 1;
            resultText.textContent = "PLAYER WON ! 🎉";
        }
        else if (winner == 'computer') {
            computerScore.textContent = parseInt(computerScore.textContent) + 1;
            resultText.textContent = "COMPUTER WON ! 🎉";
        }
        else if (winner == 'draw') {
            playerScore.textContent = parseInt(playerScore.textContent) + 1;
            computerScore.textContent = parseInt(computerScore.textContent) + 1;
            resultText.textContent = "DRAW !";
        }
    }


})