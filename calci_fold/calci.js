const display = document.querySelector("#display");
const buttons = document.querySelector(".buttons");

let expression = "";

function updateDisplay(value = expression || "0") {
  display.value = value;
}

buttons.addEventListener("click", (event) => {
  const button = event.target.closest("button");

  if (!button) return;

  if (button.dataset.value) {
    const value = button.dataset.value;
    const lastCharacter = expression.slice(-1);

    if ("+-*/".includes(value) && ("+-*/".includes(lastCharacter))) {
      expression = expression.slice(0, -1) + value;
    } else {
      expression += value;
    }

    updateDisplay();
  }

  if (button.dataset.action === "clear") {
    expression = "";
    updateDisplay();
  }

  if (button.dataset.action === "delete") {
    expression = expression.slice(0, -1);
    updateDisplay();
  }

  if (button.dataset.action === "equals") {
    try {
      if (!expression) return;

      const result = Function(`"use strict"; return (${expression})`)();

      expression = String(result);
      updateDisplay();
    } catch {
      expression = "";
      updateDisplay("Error");
    }
  }
});