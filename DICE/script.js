let dice1 = document.querySelector(".dice1");
let dice2 = document.querySelector(".dice2");
let rollButton = document.querySelector("#roll-button");
let total = document.querySelector("#total");
console.log(dice1);
console.log(dice2);
console.log(rollButton);
console.log(total);
rollButton.addEventListener('click', function () {
    console.log("Button-Clicked");
    rollDice();
});
function rollDice(
) {
    dice1.classList.add("rolling");
    dice2.classList.add("rolling");
    let randomNumber1 = Math.floor(Math.random() * 6) + 1;
    let randomNumber2 = Math.floor(Math.random() * 6) + 1;

    dice1.textContent = randomNumber1;
    dice2.textContent = randomNumber2;
    total.textContent = randomNumber1 + randomNumber2;
setTimeout(function () {
    dice1.classList.remove("rolling");
    dice2.classList.remove("rolling");
}, 1000);
};
