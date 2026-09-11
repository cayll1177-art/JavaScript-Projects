// VelocityType - Precision Typing Speed Engine
const DICTIONARIES = {
  words: [
    "algorithm", "system", "interface", "network", "function", "variable", "promise", "component",
    "reactive", "module", "render", "syntax", "dynamic", "database", "element", "property",
    "compute", "client", "server", "stream", "binary", "terminal", "package", "deploy",
    "storage", "quantum", "digital", "process", "memory", "object", "array", "method",
    "structure", "design", "modern", "future", "develop", "compile", "execute", "virtual"
  ],
  code: [
    "const", "data", "=", "await", "fetch('/api/user');", "if", "(data.isValid)", "{",
    "return", "data.filter(x", "=>", "x.active);", "}", "const", "sum", "=", "items.reduce((a,", "b)", "=>", "a", "+", "b,", "0);"
  ],
  quote: [
    "Simplicity", "is", "prerequisite", "for", "reliability.", "Programs", "must", "be",
    "written", "for", "people", "to", "read,", "and", "only", "incidentally", "for",
    "machines", "to", "execute.", "Code", "is", "like", "humor.", "When", "you", "have", "to", "explain", "it,", "it", "is", "bad."
  ]
};

// State
let currentMode = 'words';
let duration = 15;
let timeLeft = 15;
let timer = null;
let testRunning = false;

let wordsArray = [];
let currentWordIndex = 0;
let currentLetterIndex = 0;
let correctChars = 0;
let totalTypedChars = 0;
let errorCount = 0;

// DOM Elements
const wordsWrapper = document.getElementById('words-wrapper');
const hiddenInput = document.getElementById('hidden-input');
const typingBox = document.getElementById('typing-box');

const timeDisplay = document.getElementById('time-display');
const wpmDisplay = document.getElementById('wpm-display');
const accDisplay = document.getElementById('acc-display');
const errorsDisplay = document.getElementById('errors-display');
const pbWpmEl = document.getElementById('pb-wpm');

const configPills = document.querySelectorAll('.config-pill');
const timePills = document.querySelectorAll('.time-pill');
const restartBtn = document.getElementById('restart-btn');

const resultsModal = document.getElementById('results-modal');
const resWpm = document.getElementById('res-wpm');
const resAcc = document.getElementById('res-acc');
const resCpm = document.getElementById('res-cpm');
const resErrors = document.getElementById('res-errors');
const modalRetryBtn = document.getElementById('modal-retry-btn');

function loadPersonalBest() {
  const pb = localStorage.getItem('velocitytype_pb') || 0;
  pbWpmEl.textContent = `${pb} WPM`;
}

function savePersonalBest(wpm) {
  const existing = parseInt(localStorage.getItem('velocitytype_pb') || 0, 10);
  if (wpm > existing) {
    localStorage.setItem('velocitytype_pb', wpm);
    loadPersonalBest();
  }
}

function generateWords() {
  const source = DICTIONARIES[currentMode];
  wordsArray = [];
  // Pick ~60 random items from dictionary
  for (let i = 0; i < 60; i++) {
    const word = source[Math.floor(Math.random() * source.length)];
    wordsArray.push(word);
  }
}

function renderWords() {
  wordsWrapper.innerHTML = '';
  wordsArray.forEach((wordText, wIdx) => {
    const wordEl = document.createElement('span');
    wordEl.className = 'word';
    wordEl.dataset.wordIndex = wIdx;

    wordText.split('').forEach((char, lIdx) => {
      const letterEl = document.createElement('span');
      letterEl.className = 'letter';
      letterEl.dataset.letterIndex = lIdx;
      letterEl.textContent = char;
      wordEl.appendChild(letterEl);
    });

    wordsWrapper.appendChild(wordEl);
  });

  updateCaret();
}

function updateCaret() {
  document.querySelectorAll('.letter.caret').forEach(el => el.classList.remove('caret'));

  const currentWordEl = wordsWrapper.querySelector(`.word[data-word-index="${currentWordIndex}"]`);
  if (!currentWordEl) return;

  const currentLetterEl = currentWordEl.querySelector(`.letter[data-letter-index="${currentLetterIndex}"]`);
  if (currentLetterEl) {
    currentLetterEl.classList.add('caret');
  } else {
    // Caret at end of word
    const lastLetter = currentWordEl.lastElementChild;
    if (lastLetter) {
      lastLetter.classList.add('caret');
    }
  }
}

function startTimer() {
  testRunning = true;
  timer = setInterval(() => {
    timeLeft--;
    timeDisplay.textContent = timeLeft;
    updateTelemetry();

    if (timeLeft <= 0) {
      endTest();
    }
  }, 1000);
}

function updateTelemetry() {
  const elapsedMinutes = (duration - timeLeft) / 60;
  if (elapsedMinutes > 0) {
    const wpm = Math.round((correctChars / 5) / elapsedMinutes);
    wpmDisplay.textContent = wpm;

    const acc = totalTypedChars > 0 ? Math.round((correctChars / totalTypedChars) * 100) : 100;
    accDisplay.textContent = `${acc}%`;
  }
  errorsDisplay.textContent = errorCount;
}

function endTest() {
  clearInterval(timer);
  testRunning = false;

  const elapsedMinutes = duration / 60;
  const finalWpm = Math.round((correctChars / 5) / elapsedMinutes);
  const finalAcc = totalTypedChars > 0 ? Math.round((correctChars / totalTypedChars) * 100) : 100;
  const finalCpm = Math.round(correctChars / elapsedMinutes);

  savePersonalBest(finalWpm);

  resWpm.textContent = finalWpm;
  resAcc.textContent = `${finalAcc}%`;
  resCpm.textContent = finalCpm;
  resErrors.textContent = errorCount;

  resultsModal.classList.add('open');
}

function resetTest() {
  clearInterval(timer);
  testRunning = false;
  timeLeft = duration;
  timeDisplay.textContent = timeLeft;
  wpmDisplay.textContent = '0';
  accDisplay.textContent = '100%';
  errorsDisplay.textContent = '0';

  currentWordIndex = 0;
  currentLetterIndex = 0;
  correctChars = 0;
  totalTypedChars = 0;
  errorCount = 0;

  generateWords();
  renderWords();
  resultsModal.classList.remove('open');
  hiddenInput.value = '';
  hiddenInput.focus();
}

// Typing input handler
window.addEventListener('keydown', (e) => {
  if (resultsModal.classList.contains('open')) return;
  if (e.key === 'Tab') {
    e.preventDefault();
    resetTest();
    return;
  }

  // Focus input automatically
  hiddenInput.focus();

  if (!testRunning && e.key.length === 1 && !e.ctrlKey && !e.metaKey) {
    startTimer();
  }

  const currentWordText = wordsArray[currentWordIndex];
  if (!currentWordText) return;

  const currentWordEl = wordsWrapper.querySelector(`.word[data-word-index="${currentWordIndex}"]`);

  if (e.key === ' ') {
    e.preventDefault();
    if (currentLetterIndex > 0) {
      currentWordIndex++;
      currentLetterIndex = 0;
      updateCaret();
    }
    return;
  }

  if (e.key === 'Backspace') {
    if (currentLetterIndex > 0) {
      currentLetterIndex--;
      const letterEl = currentWordEl.querySelector(`.letter[data-letter-index="${currentLetterIndex}"]`);
      if (letterEl) {
        letterEl.classList.remove('correct', 'wrong');
      }
      updateCaret();
    }
    return;
  }

  if (e.key.length === 1 && !e.ctrlKey && !e.metaKey) {
    totalTypedChars++;
    const targetChar = currentWordText[currentLetterIndex];
    const letterEl = currentWordEl.querySelector(`.letter[data-letter-index="${currentLetterIndex}"]`);

    if (letterEl) {
      if (e.key === targetChar) {
        letterEl.classList.add('correct');
        correctChars++;
      } else {
        letterEl.classList.add('wrong');
        errorCount++;
      }
      currentLetterIndex++;
      updateCaret();
    }
  }
});

// Focus when clicking typing box
typingBox.addEventListener('click', () => hiddenInput.focus());

// Pill selectors
configPills.forEach(pill => {
  pill.addEventListener('click', () => {
    configPills.forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
    currentMode = pill.dataset.type;
    resetTest();
  });
});

timePills.forEach(pill => {
  pill.addEventListener('click', () => {
    timePills.forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
    duration = parseInt(pill.dataset.time, 10);
    resetTest();
  });
});

restartBtn.addEventListener('click', resetTest);
modalRetryBtn.addEventListener('click', resetTest);

// Initialize
loadPersonalBest();
resetTest();
