
const screen = document.querySelector(".screen");
const buttons = document.querySelectorAll(".calc-button");

let currentInput = "0";
let previousInput = "";
let operator = "";

function updateScreen() {
    screen.textContent = currentInput;
}

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.textContent.trim();

        if (!isNaN(value)) {
            // যদি সংখ্যা হয়
            if (currentInput === "0") {
                currentInput = value;
            } else {
                currentInput += value;
            }
        } else if (value === "C") {
            // সব clear
            currentInput = "0";
            previousInput = "";
            operator = "";
        } else if (value === "←") {
            // শেষ সংখ্যা মুছে ফেলা
            currentInput = currentInput.slice(0, -1);
            if (currentInput === "") currentInput = "0";
        } else if (value === "=") {
            // হিসাব করা
            if (operator && previousInput !== "") {
                currentInput = calculate(previousInput, currentInput, operator);
                operator = "";
                previousInput = "";
            }
        } else {
            // অপারেটর (+ - × ÷)
            if (operator && previousInput !== "") {
                currentInput = calculate(previousInput, currentInput, operator);
            }
            operator = value;
            previousInput = currentInput;
            currentInput = "0";
        }

        updateScreen();
    });
});

function calculate(num1, num2, operator) {
    const a = parseFloat(num1);
    const b = parseFloat(num2);

    switch (operator) {
        case "+":
            return (a + b).toString();
        case "−":
        case "-":
            return (a - b).toString();
        case "×":
        case "*":
            return (a * b).toString();
        case "÷":
        case "/":
            return b !== 0 ? (a / b).toString() : "Error";
        default:
            return num2;
    }
}

// শুরুতে স্ক্রিনে 0 দেখাবে
updateScreen();