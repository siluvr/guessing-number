const display = document.querySelector("#display");
const input = document.querySelector("#input");
const submitBtn = document.querySelector("#submit-btn");
const resetBtn = document.querySelector("#reset-btn");

function randomNumber() {
    return Math.floor(Math.random() * 26);
}

let correctNumber = randomNumber();
let counter = 0;

function btnClicked() {
    const getInput = Number(input.value);

    if (counter >= 7) {
        return display.textContent = "Game Over!"
    }

    if (getInput == "" || Number.isNaN(Number(input.value)) || getInput < 1 || getInput > 25 || !Number.isInteger(Number(input.value))) {
        return display.textContent = "Enter a number between 1 and 25"
    } else if (getInput > correctNumber) {
        counter++
        display.textContent = "Too High!"
        
    } else if (getInput < correctNumber) {
        counter++
        display.textContent = "Too Low!"
        
    }

    if (getInput === correctNumber) {
        counter++
        display.textContent = "You Won!"
    }  else if (counter >= 7) {
        return display.textContent = "Game Over!"
    }
}

submitBtn.addEventListener("click", btnClicked);
resetBtn.addEventListener("click", () => {
    display.textContent = "";
    counter = 0;
    input.value = "";
    correctNumber = randomNumber()

})

input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        btnClicked();
    }
});