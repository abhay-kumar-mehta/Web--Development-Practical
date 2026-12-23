const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");
const resultBox = document.getElementById("result-box");
const resultText = document.getElementById("result-text");
const clearBtn = document.getElementById("clear-btn");
const opButtons = document.querySelectorAll(".btn-op");

function showResult(message, isError = false) {
    resultText.textContent = message;
    resultBox.classList.toggle("error", isError);
}

function calculate(operation) {
    const raw1 = num1Input.value.trim();
    const raw2 = num2Input.value.trim();

    if (raw1 === "" || raw2 === "") {
        showResult("Please enter both numbers.", true);
        return;
    }

    const a = Number(raw1);
    const b = Number(raw2);

    if (Number.isNaN(a) || Number.isNaN(b)) {
        showResult("Please enter valid numeric values.", true);
        return;
    }

    let answer;
    let symbol;

    switch (operation) {
        case "add":
            answer = a + b;
            symbol = "+";
            break;
        case "subtract":
            answer = a - b;
            symbol = "−";
            break;
        case "multiply":
            answer = a * b;
            symbol = "×";
            break;
        case "divide":
            if (b === 0) {
                showResult("Cannot divide by zero.", true);
                return;
            }
            answer = a / b;
            symbol = "÷";
            break;
        default:
            showResult("Unknown operation.", true);
            return;
    }

    const formatted = Number.isInteger(answer) ? answer : Number(answer.toFixed(6));
    showResult(`${a} ${symbol} ${b} = ${formatted}`, false);
}

opButtons.forEach((button) => {
    button.addEventListener("click", () => {
        calculate(button.dataset.op);
    });
});

clearBtn.addEventListener("click", () => {
    num1Input.value = "";
    num2Input.value = "";
    showResult("—", false);
    num1Input.focus();
});
