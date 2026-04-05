const display = document.querySelector(".display");
const buttons = document.querySelectorAll("button");

let currentInput = "0";
let operator = null;
let firstOperand = null;
let shouldResetDisplay = false;

function updateDisplay() {
display.textContent = currentInput;
}

function handleNumber(num) {
   if (currentInput === "0" || shouldResetDisplay) {
     currentInput = num;
     shouldResetDisplay = false;
   } else {
     currentInput += num;
   }
 }

function handleOperator(op) {
  if (firstOperand !== null && !shouldResetDisplay) {
    calculate();
  } else {
    firstOperand = parseFloat(currentInput);
  }
  operator = op;
  shouldResetDisplay = true;
}

function calculate() {
  let secondOperand = parseFloat(currentInput);
  if (operator === "+") currentInput = (firstOperand + secondOperand).toString();
  else if (operator === "-") currentInput = (firstOperand - secondOperand).toString();
  else if (operator === "x") currentInput = (firstOperand * secondOperand).toString();
  else if (operator === "÷") currentInput = secondOperand !== 0 ? (firstOperand / secondOperand).toString() : "Error";
  firstOperand = null;
  operator = null;
}

function handleSpecial(action) {
  let value = parseFloat(currentInput);
  switch (action) {
    case "CE":
    case "C":
      currentInput = "0";
      firstOperand = null;
      operator = null;
      break;
    case "←":
      currentInput = currentInput.length > 1 ? currentInput.slice(0, -1) : "0";
      break;
    case "+/-":
      currentInput = (value * -1).toString();
      break;
    case "%":
      currentInput = (value / 100).toString();
      break;
    case "⅟x":
      currentInput = value !== 0 ? (1 / value).toString() : "Error";
      break;
    case "x²":
      currentInput = Math.pow(value, 2).toString();
      break;
    case "²√x":
      currentInput = value >= 0 ? Math.sqrt(value).toString() : "Error";
      break;
  }
}

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    if (!isNaN(value) || value === ".") {
      handleNumber(value);
    } else if (["+", "-", "x", "÷"].includes(value)) {
      handleOperator(value);
    } else if (value === "=") {
      calculate();
    } else {
      handleSpecial(value);
    }

    updateDisplay();
  });
});

updateDisplay(); // initialize
