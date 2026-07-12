const displayText = document.getElementById("display-text");
const buttons = document.querySelectorAll(".btn");

let currentValue = "0";
let previousValue = null;
let pendingOperator = null;
let shouldResetDisplay = false;

function updateDisplay() {
  displayText.textContent = currentValue;
}

function inputDigit(digit) {
  if (currentValue === "0" || shouldResetDisplay) {
    currentValue = digit;
    shouldResetDisplay = false;
  } else {
    currentValue += digit;
  }
}

function inputDecimal() {
  if (shouldResetDisplay) {
    currentValue = "0.";
    shouldResetDisplay = false;
    return;
  }
  if (!currentValue.includes(".")) {
    currentValue += ".";
  }
}

function clearAll() {
  currentValue = "0";
  previousValue = null;
  pendingOperator = null;
  shouldResetDisplay = false;
}

function negate() {
  currentValue = (parseFloat(currentValue) * -1).toString();
}

function percent() {
  currentValue = (parseFloat(currentValue) / 100).toString();
}

function calculate(a, b, operator) {
  switch (operator) {
    case "add":
      return a + b;
    case "subtract":
      return a - b;
    case "multiply":
      return a * b;
    case "divide":
      return b === 0 ? 0 : a / b;
    default:
      return b;
  }
}

function handleOperator(operator) {
  const inputValue = parseFloat(currentValue);

  if (pendingOperator && !shouldResetDisplay) {
    const result = calculate(previousValue, inputValue, pendingOperator);
    currentValue = trimResult(result);
    previousValue = result;
  } else {
    previousValue = inputValue;
  }

  pendingOperator = operator;
  shouldResetDisplay = true;
}

function handleEquals() {
  if (pendingOperator === null || previousValue === null) return;
  const inputValue = parseFloat(currentValue);
  const result = calculate(previousValue, inputValue, pendingOperator);
  currentValue = trimResult(result);
  previousValue = null;
  pendingOperator = null;
  shouldResetDisplay = true;
}

function trimResult(num) {
  return parseFloat(num.toFixed(8)).toString();
}

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.dataset.value;
    const action = button.dataset.action;

    if (value !== undefined) {
      if (value === ".") {
        inputDecimal();
      } else {
        inputDigit(value);
      }
    } else if (action) {
      switch (action) {
        case "clear":
          clearAll();
          break;
        case "negate":
          negate();
          break;
        case "percent":
          percent();
          break;
        case "add":
        case "subtract":
        case "multiply":
        case "divide":
          handleOperator(action);
          break;
        case "equals":
          handleEquals();
          break;
      }
    }

    updateDisplay();
  });
});
