const increaseButtonEl = document.querySelector(".counter_button--increase");
const decreaseButtonEl = document.querySelector(".counter_button--decrease");
const resetButtonEl = document.querySelector(".counter_reset-button");
const counterValueEl = document.querySelector(".counter_value");


resetButtonEl.addEventListener("click", function () {
    counterValueEl.textContent = 0;
    counterValueEl.style.color = "red";
});


decreaseButtonEl.addEventListener("click", function () {
    let currentValue = +counterValueEl.textContent;
    let newValue = currentValue > 0 ? currentValue - 1 : 0;
    counterValueEl.textContent = newValue;
    counterValueEl.style.color = newValue > 0 ? "green" : "red";
});


increaseButtonEl.addEventListener("click", function () {
    let currentValue = +counterValueEl.textContent;
    let newValue = currentValue + 1;
    counterValueEl.textContent = newValue;
    counterValueEl.style.color = "green";
});


document.addEventListener("keydown", function(event) {
    if(event.key === "ArrowUp") {
        increaseButtonEl.click();
    } else if(event.key === "ArrowDown") {
        decreaseButtonEl.click();
    } else if(event.key === "r" || event.key === "R") {
        resetButtonEl.click();
    }
});