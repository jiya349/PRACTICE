let welcomescreen = document.querySelector(".welcome-screen");
let startButton = document.querySelector("#start-button");
let gameScreen = document.querySelector(".game-screen");
let options = document.querySelectorAll(".options .emoji");
let gameOptions = ["Rock", "Paper", "Scissors"];
let result = document.querySelector("#result");

startButton.addEventListener("click", () => {
    welcomescreen.style.display = "none";
    gameScreen.style.display = "block";
});
options.forEach(function (button) {
    button.addEventListener("click", function () {
        let playerChoice = button.dataset.option;
        console.log("Player:", playerChoice);
        let random = Math.floor(Math.random() * 3);
        let computerChoice = gameOptions[random];

        console.log("Computer:", computerChoice);
        if (playerChoice === computerChoice) {
            result.innerText = "It's a Draw!";

        } else if (
            (playerChoice === "Rock" && computerChoice === "Scissors") ||
            (playerChoice === "Paper" && computerChoice === "Rock") ||
            (playerChoice === "Scissors" && computerChoice === "Paper")
        ) {
            result.innerText = "You Win!";

        } else {
            result.innerText = "Computer Wins!";
        }
    });
});
console.log(computerChoice);