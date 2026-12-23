const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");
const resultEl = document.getElementById("result");
const errorEl = document.getElementById("error");
const historyList = document.getElementById("history-list");
const themeButtons = document.querySelectorAll(".theme-btn");

let history = [];

// Switch and save dark theme
themeButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const selectedTheme = btn.dataset.theme;
    document.documentElement.setAttribute("data-theme", selectedTheme);
    themeButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    localStorage.setItem("calc-theme", selectedTheme);
  });
});

// Load saved theme on startup
const savedTheme = localStorage.getItem("calc-theme");
if (savedTheme) {
  document.documentElement.setAttribute("data-theme", savedTheme);
  themeButtons.forEach((b) => {
    b.classList.toggle("active", b.dataset.theme === savedTheme);
  });
}

function formatNumber(value) {
  return Number.isInteger(value) ? value.toString() : parseFloat(value.toFixed(6)).toString();
}

function calculate(operation) {
  errorEl.textContent = "";

  const val1 = num1Input.value.trim();
  const val2 = num2Input.value.trim();

  if (val1 === "" || val2 === "") {
    resultEl.textContent = "—";
    errorEl.textContent = "Please enter both numbers.";
    return;
  }

  const a = parseFloat(val1);
  const b = parseFloat(val2);

  if (isNaN(a) || isNaN(b)) {
    resultEl.textContent = "—";
    errorEl.textContent = "Invalid number input.";
    return;
  }

  let res;
  let symbol;

  switch (operation) {
    case "add":
      res = a + b;
      symbol = "+";
      break;
    case "subtract":
      res = a - b;
      symbol = "−";
      break;
    case "multiply":
      res = a * b;
      symbol = "×";
      break;
    case "divide":
      if (b === 0) {
        resultEl.textContent = "Undefined";
        errorEl.textContent = "Cannot divide by zero.";
        return;
      }
      res = a / b;
      symbol = "÷";
      break;
    default:
      return;
  }

  const formattedResult = formatNumber(res);
  resultEl.textContent = formattedResult;
  addToHistory(`${a} ${symbol} ${b}`, formattedResult);
}

function addToHistory(expression, result) {
  history.unshift({ expression, result });
  if (history.length > 5) history.pop();
  renderHistory();
}

function renderHistory() {
  if (history.length === 0) {
    historyList.innerHTML = '<li class="empty-history">No calculations yet.</li>';
    return;
  }

  historyList.innerHTML = history
    .map(
      (item) =>
        `<li><span>${item.expression}</span><strong>= ${item.result}</strong></li>`
    )
    .join("");
}

function clearAll() {
  num1Input.value = "";
  num2Input.value = "";
  resultEl.textContent = "—";
  errorEl.textContent = "";
  num1Input.focus();
}

function clearHistory() {
  history = [];
  renderHistory();
}
