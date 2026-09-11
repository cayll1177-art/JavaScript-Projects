// OmniCalc - State & Logic
let currentValue = '0';
let previousValue = '';
let currentOperator = null;
let shouldResetScreen = false;
let history = [];

const currentDisplay = document.getElementById('current-display');
const equationDisplay = document.getElementById('equation-display');
const historyPanel = document.getElementById('history-panel');
const historyList = document.getElementById('history-list');
const toggleHistoryBtn = document.getElementById('toggle-history-btn');
const clearHistoryBtn = document.getElementById('clear-history-btn');

function updateDisplay() {
  currentDisplay.textContent = formatNumber(currentValue);
  if (currentOperator !== null) {
    equationDisplay.textContent = `${formatNumber(previousValue)} ${currentOperator}`;
  } else {
    equationDisplay.textContent = '';
  }
}

function formatNumber(numStr) {
  if (!numStr || numStr === 'Error') return numStr || '0';
  const parts = numStr.split('.');
  const integerPart = parseFloat(parts[0]).toLocaleString('en-US');
  return parts.length > 1 ? `${integerPart}.${parts[1]}` : integerPart;
}

function appendNumber(number) {
  if (currentValue === '0' || shouldResetScreen) {
    currentValue = number;
    shouldResetScreen = false;
  } else {
    if (currentValue.length >= 12) return; // Prevent excessive overflow
    currentValue += number;
  }
  updateDisplay();
}

function appendDecimal() {
  if (shouldResetScreen) {
    currentValue = '0.';
    shouldResetScreen = false;
    updateDisplay();
    return;
  }
  if (!currentValue.includes('.')) {
    currentValue += '.';
    updateDisplay();
  }
}

function chooseOperator(operator) {
  if (currentOperator !== null && !shouldResetScreen) {
    calculate();
  }
  previousValue = currentValue;
  currentOperator = operator;
  shouldResetScreen = true;
  updateDisplay();
}

function calculate() {
  if (currentOperator === null || shouldResetScreen) return;
  
  const prev = parseFloat(previousValue);
  const current = parseFloat(currentValue);
  if (isNaN(prev) || isNaN(current)) return;

  let computation;
  switch (currentOperator) {
    case '+':
      computation = prev + current;
      break;
    case '-':
      computation = prev - current;
      break;
    case '×':
      computation = prev * current;
      break;
    case '÷':
      if (current === 0) {
        currentValue = 'Error';
        previousValue = '';
        currentOperator = null;
        shouldResetScreen = true;
        updateDisplay();
        return;
      }
      computation = prev / current;
      break;
    default:
      return;
  }

  // Prevent floating point rounding anomalies like 0.1 + 0.2 = 0.30000000000000004
  const rounded = Math.round(computation * 1e10) / 1e10;
  const equation = `${previousValue} ${currentOperator} ${currentValue}`;
  
  addHistoryItem(equation, rounded);

  currentValue = rounded.toString();
  currentOperator = null;
  previousValue = '';
  shouldResetScreen = true;
  updateDisplay();
}

function clearAll() {
  currentValue = '0';
  previousValue = '';
  currentOperator = null;
  shouldResetScreen = false;
  updateDisplay();
}

function clearEntry() {
  currentValue = '0';
  updateDisplay();
}

function backspace() {
  if (shouldResetScreen) return;
  if (currentValue.length === 1 || currentValue === 'Error') {
    currentValue = '0';
  } else {
    currentValue = currentValue.slice(0, -1);
  }
  updateDisplay();
}

function toggleSign() {
  if (currentValue === '0' || currentValue === 'Error') return;
  currentValue = (parseFloat(currentValue) * -1).toString();
  updateDisplay();
}

// History Functions
function addHistoryItem(eq, res) {
  history.unshift({ eq, res });
  if (history.length > 20) history.pop();
  renderHistory();
}

function renderHistory() {
  if (history.length === 0) {
    historyList.innerHTML = '<div class="empty-hist">No recent calculations</div>';
    return;
  }
  historyList.innerHTML = '';
  history.forEach(item => {
    const div = document.createElement('div');
    div.className = 'history-item';
    div.innerHTML = `
      <div class="hist-eq">${item.eq} =</div>
      <div class="hist-res">${item.res}</div>
    `;
    div.addEventListener('click', () => {
      currentValue = item.res.toString();
      shouldResetScreen = true;
      updateDisplay();
    });
    historyList.appendChild(div);
  });
}

// Event Listeners for Buttons
document.querySelectorAll('.btn[data-number]').forEach(button => {
  button.addEventListener('click', () => {
    appendNumber(button.dataset.number);
  });
});

document.querySelectorAll('.btn[data-operator]').forEach(button => {
  button.addEventListener('click', () => {
    chooseOperator(button.dataset.operator);
  });
});

document.querySelectorAll('.btn[data-action]').forEach(button => {
  button.addEventListener('click', () => {
    const action = button.dataset.action;
    if (action === 'calculate') calculate();
    else if (action === 'all-clear') clearAll();
    else if (action === 'clear-entry') clearEntry();
    else if (action === 'backspace') backspace();
    else if (action === 'toggle-sign') toggleSign();
    else if (action === 'decimal') appendDecimal();
  });
});

// Toggle History Panel
toggleHistoryBtn.addEventListener('click', () => {
  toggleHistoryBtn.classList.toggle('active');
  if (historyPanel.style.display === 'none' || historyPanel.style.display === '') {
    historyPanel.style.display = 'flex';
  } else {
    historyPanel.style.display = 'none';
  }
});

clearHistoryBtn.addEventListener('click', () => {
  history = [];
  renderHistory();
});

// Keyboard Support
window.addEventListener('keydown', (e) => {
  if ((e.key >= '0' && e.key <= '9')) {
    appendNumber(e.key);
  } else if (e.key === '.') {
    appendDecimal();
  } else if (e.key === '=' || e.key === 'Enter') {
    e.preventDefault();
    calculate();
  } else if (e.key === 'Backspace') {
    backspace();
  } else if (e.key === 'Escape') {
    clearAll();
  } else if (e.key === '+') {
    chooseOperator('+');
  } else if (e.key === '-') {
    chooseOperator('-');
  } else if (e.key === '*') {
    chooseOperator('×');
  } else if (e.key === '/') {
    e.preventDefault();
    chooseOperator('÷');
  }
});

updateDisplay();
