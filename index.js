let minNum = 1;
let maxNum = 100;
let randomNum = Math.floor(Math.random() * (maxNum - minNum + 1)) + minNum;

const guessInput = document.getElementById("guessInput");
const submit = document.getElementById("submit");
const message = document.getElementById("message");
const restart = document.getElementById("restart");

    
let attempts = 0;
const maxAttempts = 10; 

guessInput.addEventListener("keypress", function(event){
    if(event.key === "Enter"){
        submit.click();
    }
});

submit.onclick = function() {
    let guess = parseInt(guessInput.value.trim());

    if(guess < minNum || guess > maxNum || isNaN(guess)) {
        message.textContent = "Please enter a valid number within the specified range.";
    }else if(guess === randomNum) {
        message.textContent = `Congratulations!🎉 You guessed the correct number ${randomNum}.`;
        submit.disabled = true;
        endGame();
    }else {
        attempts++;
        if(attempts >= maxAttempts) {
            message.textContent = `Game over! The correct number was ${randomNum}.`;
            endGame();
            submit.disabled = true;
        } else {
            if(guess < randomNum) {
                message.innerHTML = `Too low! Try higher <br><br> <strong>Attempts left: ${maxAttempts - attempts} </strong>`;
            } else {
                message.innerHTML = `Too high! Try lower <br><br> <strong>Attempts left: ${maxAttempts - attempts} </strong>`;
            }
        }
    }
    guessInput.value = "";
    guessInput.focus();
}   
function endGame() {
    guessInput.disabled = true;
    submit.disabled = true;
    restart.style.display = "inline-block";
}
restart.onclick = function(){
    location.reload();
}
