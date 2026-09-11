// Quantum Guess - Logic & Confetti Engine
const DIFF_SETTINGS = {
  easy: { max: 50, attempts: 10 },
  medium: { max: 100, attempts: 7 },
  hard: { max: 200, attempts: 5 }
};

let currentDiff = 'medium';
let targetNumber = 0;
let remainingAttempts = 7;
let totalAttemptsAllowed = 7;
let guesses = [];

// DOM Elements
const diffBtns = document.querySelectorAll('.diff-btn');
const attemptsLeftEl = document.getElementById('attempts-left');
const bestScoreEl = document.getElementById('best-score');
const radarIcon = document.getElementById('radar-icon');
const radarFeedback = document.getElementById('radar-feedback');
const proximityBar = document.getElementById('proximity-bar');
const guessForm = document.getElementById('guess-form');
const guessInput = document.getElementById('guess-input');
const guessChips = document.getElementById('guess-chips');

const gameOverlay = document.getElementById('game-overlay');
const overlayIcon = document.getElementById('overlay-icon');
const overlayTitle = document.getElementById('overlay-title');
const overlayDesc = document.getElementById('overlay-desc');
const playAgainBtn = document.getElementById('play-again-btn');

function initGame() {
  const config = DIFF_SETTINGS[currentDiff];
  targetNumber = Math.floor(Math.random() * config.max) + 1;
  remainingAttempts = config.attempts;
  totalAttemptsAllowed = config.attempts;
  guesses = [];

  attemptsLeftEl.textContent = remainingAttempts;
  radarIcon.textContent = '🔮';
  radarFeedback.textContent = `Pick a number between 1 and ${config.max}`;
  proximityBar.style.width = '0%';
  proximityBar.style.backgroundColor = 'var(--cold)';
  guessInput.value = '';
  guessInput.placeholder = `1 - ${config.max}`;
  guessChips.innerHTML = '<span class="no-chips">No guesses yet</span>';

  loadBestScore();
  gameOverlay.classList.remove('active');
  guessInput.focus();
}

function loadBestScore() {
  const score = localStorage.getItem(`quantum_best_${currentDiff}`);
  bestScoreEl.textContent = score ? `${score} tries` : '--';
}

function saveBestScore(tries) {
  const key = `quantum_best_${currentDiff}`;
  const existing = localStorage.getItem(key);
  if (!existing || tries < parseInt(existing, 10)) {
    localStorage.setItem(key, tries);
    loadBestScore();
  }
}

// Check guess
function handleGuess(guess) {
  const config = DIFF_SETTINGS[currentDiff];

  if (isNaN(guess) || guess < 1 || guess > config.max) {
    radarFeedback.textContent = `Please enter between 1 and ${config.max}!`;
    return;
  }

  if (guesses.some(g => g.num === guess)) {
    radarFeedback.textContent = `You already tried ${guess}!`;
    return;
  }

  remainingAttempts--;
  attemptsLeftEl.textContent = remainingAttempts;

  const diff = Math.abs(targetNumber - guess);
  const isHigh = guess > targetNumber;
  const chipType = isHigh ? 'high' : 'low';
  const chipSymbol = isHigh ? '↑ High' : '↓ Low';

  guesses.push({ num: guess, type: chipType, symbol: chipSymbol });
  renderChips();

  // Check Win
  if (guess === targetNumber) {
    const triesTaken = totalAttemptsAllowed - remainingAttempts;
    saveBestScore(triesTaken);
    proximityBar.style.width = '100%';
    proximityBar.style.backgroundColor = 'var(--success)';
    radarIcon.textContent = '🎉';
    radarFeedback.textContent = `BULLSEYE! ${targetNumber} is correct!`;

    triggerConfetti();
    setTimeout(() => {
      overlayIcon.textContent = '🏆';
      overlayTitle.textContent = 'Quantum Match Found!';
      overlayDesc.textContent = `Superb intuition! You cracked the mystery number in ${triesTaken} ${triesTaken === 1 ? 'attempt' : 'attempts'}.`;
      gameOverlay.classList.add('active');
    }, 600);
    return;
  }

  // Check Lose
  if (remainingAttempts <= 0) {
    radarIcon.textContent = '💥';
    radarFeedback.textContent = `System overloaded! The number was ${targetNumber}.`;
    setTimeout(() => {
      overlayIcon.textContent = '💀';
      overlayTitle.textContent = 'Mission Failed';
      overlayDesc.textContent = `You ran out of attempts! The target number was ${targetNumber}. Better luck next round!`;
      gameOverlay.classList.add('active');
    }, 600);
    return;
  }

  // Proximity evaluation
  const proximityPercent = Math.max(0, 100 - (diff / config.max) * 100);
  proximityBar.style.width = `${proximityPercent}%`;

  if (diff <= 3) {
    proximityBar.style.backgroundColor = 'var(--hot)';
    radarIcon.textContent = '🔥';
    radarFeedback.textContent = `SCORCHING HOT! ${isHigh ? 'Slightly too high' : 'Slightly too low'}`;
  } else if (diff <= 8) {
    proximityBar.style.backgroundColor = 'var(--warm)';
    radarIcon.textContent = '♨️';
    radarFeedback.textContent = `Very Warm! ${isHigh ? 'A bit too high' : 'A bit too low'}`;
  } else if (diff <= 20) {
    proximityBar.style.backgroundColor = '#eab308';
    radarIcon.textContent = '🌤️';
    radarFeedback.textContent = `Lukewarm. ${isHigh ? 'Too high' : 'Too low'}`;
  } else {
    proximityBar.style.backgroundColor = 'var(--cold)';
    radarIcon.textContent = '❄️';
    radarFeedback.textContent = `Freezing cold! ${isHigh ? 'Way too high' : 'Way too low'}`;
  }
}

function renderChips() {
  guessChips.innerHTML = '';
  guesses.forEach(g => {
    const span = document.createElement('span');
    span.className = `chip ${g.type}`;
    span.textContent = `${g.num} (${g.symbol})`;
    guessChips.appendChild(span);
  });
}

// Difficulty buttons
diffBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    diffBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentDiff = btn.dataset.diff;
    initGame();
  });
});

// Submit guess
guessForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const guess = parseInt(guessInput.value, 10);
  handleGuess(guess);
  guessInput.value = '';
});

playAgainBtn.addEventListener('click', initGame);

// Lightweight Canvas Confetti Engine
const canvas = document.getElementById('confetti-canvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function triggerConfetti() {
  particles = [];
  const colors = ['#8b5cf6', '#ec4899', '#06b6d4', '#10b981', '#f59e0b', '#fff'];
  for (let i = 0; i < 120; i++) {
    particles.push({
      x: canvas.width / 2,
      y: canvas.height / 2,
      vx: (Math.random() - 0.5) * 16,
      vy: (Math.random() - 0.8) * 16,
      size: Math.random() * 8 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360,
      vRot: (Math.random() - 0.5) * 10,
      gravity: 0.35,
      alpha: 1
    });
  }
  animateConfetti();
}

function animateConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  let active = false;

  particles.forEach(p => {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += p.gravity;
    p.rotation += p.vRot;
    p.alpha -= 0.008;

    if (p.alpha > 0) {
      active = true;
      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
      ctx.restore();
    }
  });

  if (active) {
    requestAnimationFrame(animateConfetti);
  } else {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
}

// Start on mount
initGame();
