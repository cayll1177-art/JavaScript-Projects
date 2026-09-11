// CyberGlyph - 3D Memory Card Game Logic
const GLYPH_POOL = ['⚡', '🔮', '💎', '🚀', '🛸', '🪐', '🧬', '👾', '🕹️', '🛰️', '🔋', '⚙️', '🛡️', '🎧', '🤖', '🌌', '☄️', '🔥'];

let totalCards = 16;
let pairsCount = 8;
let cards = [];
let flippedCards = [];
let matchedPairs = 0;
let moves = 0;
let timer = null;
let secondsElapsed = 0;
let gameStarted = false;
let lockBoard = false;

// DOM Elements
const cardGrid = document.getElementById('card-grid');
const movesCountEl = document.getElementById('moves-count');
const timerDisplay = document.getElementById('timer-display');
const starsRow = document.getElementById('stars-row');
const matchesCountEl = document.getElementById('matches-count');
const restartGameBtn = document.getElementById('restart-game-btn');
const diffBtns = document.querySelectorAll('.diff-btn');

const winModal = document.getElementById('win-modal');
const winMoves = document.getElementById('win-moves');
const winTime = document.getElementById('win-time');
const winRating = document.getElementById('win-rating');
const modalPlayAgain = document.getElementById('modal-play-again');

function initGame() {
  clearInterval(timer);
  gameStarted = false;
  lockBoard = false;
  secondsElapsed = 0;
  moves = 0;
  matchedPairs = 0;
  flippedCards = [];

  pairsCount = totalCards / 2;
  movesCountEl.textContent = '0';
  timerDisplay.textContent = '00:00';
  matchesCountEl.textContent = `0/${pairsCount}`;
  updateStars();

  winModal.classList.remove('open');
  cardGrid.className = `card-grid grid-${totalCards}`;

  // Select icons for pairs
  const selectedGlyphs = GLYPH_POOL.slice(0, pairsCount);
  const deck = [...selectedGlyphs, ...selectedGlyphs];
  cards = shuffle(deck);

  renderGrid();
}

function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function renderGrid() {
  cardGrid.innerHTML = '';
  cards.forEach((glyph, index) => {
    const card = document.createElement('div');
    card.className = 'memory-card';
    card.dataset.glyph = glyph;
    card.dataset.index = index;

    card.innerHTML = `
      <div class="card-face card-back"></div>
      <div class="card-face card-front">${glyph}</div>
    `;

    card.addEventListener('click', () => handleCardClick(card));
    cardGrid.appendChild(card);
  });
}

function handleCardClick(card) {
  if (lockBoard) return;
  if (card.classList.contains('flipped') || card.classList.contains('matched')) return;

  if (!gameStarted) {
    gameStarted = true;
    startTimer();
  }

  card.classList.add('flipped');
  flippedCards.push(card);

  if (flippedCards.length === 2) {
    moves++;
    movesCountEl.textContent = moves;
    updateStars();
    checkForMatch();
  }
}

function checkForMatch() {
  lockBoard = true;
  const [card1, card2] = flippedCards;
  const isMatch = card1.dataset.glyph === card2.dataset.glyph;

  if (isMatch) {
    card1.classList.add('matched');
    card2.classList.add('matched');
    matchedPairs++;
    matchesCountEl.textContent = `${matchedPairs}/${pairsCount}`;
    flippedCards = [];
    lockBoard = false;

    if (matchedPairs === pairsCount) {
      handleVictory();
    }
  } else {
    card1.classList.add('shake');
    card2.classList.add('shake');

    setTimeout(() => {
      card1.classList.remove('flipped', 'shake');
      card2.classList.remove('flipped', 'shake');
      flippedCards = [];
      lockBoard = false;
    }, 850);
  }
}

function updateStars() {
  const idealMoves = pairsCount + 4;
  let stars = '⭐⭐⭐';

  if (moves > idealMoves * 1.8) {
    stars = '⭐';
  } else if (moves > idealMoves * 1.3) {
    stars = '⭐⭐';
  }

  starsRow.innerHTML = stars.split('').map(s => `<span>${s}</span>`).join('');
}

function startTimer() {
  timer = setInterval(() => {
    secondsElapsed++;
    const mins = String(Math.floor(secondsElapsed / 60)).padStart(2, '0');
    const secs = String(secondsElapsed % 60).padStart(2, '0');
    timerDisplay.textContent = `${mins}:${secs}`;
  }, 1000);
}

function handleVictory() {
  clearInterval(timer);
  triggerVictoryConfetti();

  setTimeout(() => {
    winMoves.textContent = moves;
    winTime.textContent = timerDisplay.textContent;
    winRating.textContent = starsRow.textContent;
    winModal.classList.add('open');
  }, 500);
}

// Confetti Particle Engine
const canvas = document.getElementById('victory-confetti');
const ctx = canvas.getContext('2d');
let confettiParticles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function triggerVictoryConfetti() {
  confettiParticles = [];
  const colors = ['#8b5cf6', '#ec4899', '#06b6d4', '#10b981', '#f59e0b', '#fff'];
  for (let i = 0; i < 150; i++) {
    confettiParticles.push({
      x: canvas.width / 2,
      y: canvas.height / 2,
      vx: (Math.random() - 0.5) * 20,
      vy: (Math.random() - 0.7) * 20,
      size: Math.random() * 8 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 1,
      rotation: Math.random() * 360,
      vRot: (Math.random() - 0.5) * 12,
      gravity: 0.4
    });
  }
  renderConfetti();
}

function renderConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  let active = false;

  confettiParticles.forEach(p => {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += p.gravity;
    p.rotation += p.vRot;
    p.alpha -= 0.007;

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
    requestAnimationFrame(renderConfetti);
  } else {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
}

// Difficulty buttons
diffBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    diffBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    totalCards = parseInt(btn.dataset.grid, 10);
    initGame();
  });
});

restartGameBtn.addEventListener('click', initGame);
modalPlayAgain.addEventListener('click', initGame);

// Start
initGame();
