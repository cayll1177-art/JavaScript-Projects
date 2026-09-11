// BrainPulse Trivia - Questions & Gameplay Engine
const QUESTIONS = [
  {
    category: "JavaScript",
    question: "What does `typeof NaN` evaluate to in JavaScript?",
    options: ["\"number\"", "\"NaN\"", "\"undefined\"", "\"object\""],
    answer: 0,
    explanation: "In IEEE 754 floating-point specification and JavaScript, NaN represents 'Not-a-Number', but its primitive type is indeed a number!"
  },
  {
    category: "Web APIs",
    question: "Which Web API method is best suited for smooth 60fps animations?",
    options: ["setInterval()", "requestAnimationFrame()", "setTimeout()", "setImmediate()"],
    answer: 1,
    explanation: "requestAnimationFrame notifies the browser before the next repaint, synchronizing updates with the display refresh rate for buttery smoothness."
  },
  {
    category: "JavaScript",
    question: "Which array method creates a new array with all elements that pass a test?",
    options: ["map()", "filter()", "reduce()", "forEach()"],
    answer: 1,
    explanation: "filter() returns a brand-new array containing only the elements that evaluate to truthy inside the callback function."
  },
  {
    category: "Modern CSS",
    question: "Which modern CSS pseudo-class acts as a 'parent selector'?",
    options: [":parent", ":has()", ":is()", ":where()"],
    answer: 1,
    explanation: "The :has() relational selector allows styling an element based on the presence of specified descendant or sibling elements."
  },
  {
    category: "Asynchronous JS",
    question: "What is the initial state of a freshly instantiated Promise?",
    options: ["resolved", "fulfilled", "pending", "settled"],
    answer: 2,
    explanation: "A Promise starts in the 'pending' state and transitions to either 'fulfilled' or 'rejected'."
  },
  {
    category: "Data Structures",
    question: "Which ES6 data structure only stores unique values of any type?",
    options: ["Set", "Map", "WeakMap", "Object"],
    answer: 0,
    explanation: "A Set is a collection of distinct values where duplicate entries are automatically discarded."
  },
  {
    category: "DOM & Events",
    question: "What does `event.stopPropagation()` accomplish?",
    options: [
      "Prevents the default browser action",
      "Stops the event from bubbling up the DOM tree",
      "Removes the event listener permanently",
      "Cancels script execution"
    ],
    answer: 1,
    explanation: "stopPropagation() stops the event from dispatching further along the capture and bubbling phases."
  },
  {
    category: "Web Performance",
    question: "What does the Core Web Vital metric 'LCP' stand for?",
    options: [
      "Largest Contentful Paint",
      "Lazy Component Processing",
      "Layout Cumulative Penalty",
      "Linear Cache Protocol"
    ],
    answer: 0,
    explanation: "LCP (Largest Contentful Paint) measures perceived load speed by reporting render time of the largest image or text block."
  }
];

// State
let currentIndex = 0;
let score = 0;
let streak = 0;
let maxStreak = 0;
let timer = null;
let timeLeft = 15;
const QUESTION_DURATION = 15;

// DOM Elements
const startScreen = document.getElementById('start-screen');
const questionScreen = document.getElementById('question-screen');
const resultsScreen = document.getElementById('results-screen');
const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');

const questionNumberEl = document.getElementById('question-number');
const quizProgressBar = document.getElementById('quiz-progress-bar');
const currentScoreEl = document.getElementById('current-score');
const timeLeftEl = document.getElementById('time-left');
const timerIndicator = document.getElementById('timer-indicator');
const questionCategoryEl = document.getElementById('question-category');
const streakTagEl = document.getElementById('streak-tag');
const questionTitleEl = document.getElementById('question-title');
const optionsContainer = document.getElementById('options-container');
const explanationBox = document.getElementById('explanation-box');
const explanationText = document.getElementById('explanation-text');

// Results elements
const resultEmojiEl = document.getElementById('result-emoji');
const resultTitleEl = document.getElementById('result-title');
const resultRankEl = document.getElementById('result-rank');
const finalScoreText = document.getElementById('final-score-text');
const finalPercent = document.getElementById('final-percent');
const correctCountEl = document.getElementById('correct-count');
const wrongCountEl = document.getElementById('wrong-count');
const maxStreakEl = document.getElementById('max-streak');

// SVG Ring Circumference (r=13 -> 2*PI*13 = ~81.68)
const TIMER_CIRCUMFERENCE = 2 * Math.PI * 13;
timerIndicator.style.strokeDasharray = `${TIMER_CIRCUMFERENCE}`;

function startQuiz() {
  currentIndex = 0;
  score = 0;
  streak = 0;
  maxStreak = 0;
  currentScoreEl.textContent = '0';
  
  startScreen.classList.remove('active');
  resultsScreen.classList.remove('active');
  questionScreen.classList.add('active');

  loadQuestion();
}

function loadQuestion() {
  clearInterval(timer);
  explanationBox.style.display = 'none';
  nextBtn.disabled = true;

  const currentQ = QUESTIONS[currentIndex];
  questionNumberEl.textContent = `Q ${currentIndex + 1}/${QUESTIONS.length}`;
  quizProgressBar.style.width = `${((currentIndex + 1) / QUESTIONS.length) * 100}%`;
  questionCategoryEl.textContent = currentQ.category;
  streakTagEl.textContent = `🔥 ${streak}x Streak`;
  questionTitleEl.textContent = currentQ.question;

  optionsContainer.innerHTML = '';
  const prefixes = ['A', 'B', 'C', 'D'];

  currentQ.options.forEach((optText, index) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.innerHTML = `
      <span class="option-prefix">${prefixes[index]}</span>
      <span class="option-text">${optText}</span>
    `;
    btn.addEventListener('click', () => handleAnswer(index));
    optionsContainer.appendChild(btn);
  });

  startTimer();
}

function startTimer() {
  timeLeft = QUESTION_DURATION;
  timeLeftEl.textContent = timeLeft;
  timerIndicator.style.strokeDashoffset = '0';
  timerIndicator.style.stroke = 'var(--accent)';

  timer = setInterval(() => {
    timeLeft--;
    timeLeftEl.textContent = timeLeft;

    const offset = TIMER_CIRCUMFERENCE - (timeLeft / QUESTION_DURATION) * TIMER_CIRCUMFERENCE;
    timerIndicator.style.strokeDashoffset = offset;

    if (timeLeft <= 5) {
      timerIndicator.style.stroke = 'var(--danger)';
    }

    if (timeLeft <= 0) {
      clearInterval(timer);
      handleTimeout();
    }
  }, 1000);
}

function handleAnswer(selectedIndex) {
  clearInterval(timer);
  const currentQ = QUESTIONS[currentIndex];
  const allOptionBtns = optionsContainer.querySelectorAll('.option-btn');

  allOptionBtns.forEach(btn => btn.disabled = true);

  if (selectedIndex === currentQ.answer) {
    // Correct
    allOptionBtns[selectedIndex].classList.add('correct');
    streak++;
    if (streak > maxStreak) maxStreak = streak;

    const pointsEarned = 100 + (streak * 20);
    score += pointsEarned;
    currentScoreEl.textContent = score;
    streakTagEl.textContent = `🔥 ${streak}x Streak! (+${pointsEarned})`;
  } else {
    // Wrong
    allOptionBtns[selectedIndex].classList.add('wrong');
    allOptionBtns[currentQ.answer].classList.add('correct');
    streak = 0;
    streakTagEl.textContent = `🔥 0x Streak`;
  }

  // Show explanation
  explanationText.textContent = currentQ.explanation;
  explanationBox.style.display = 'block';

  nextBtn.disabled = false;
}

function handleTimeout() {
  const currentQ = QUESTIONS[currentIndex];
  const allOptionBtns = optionsContainer.querySelectorAll('.option-btn');
  allOptionBtns.forEach(btn => btn.disabled = true);
  allOptionBtns[currentQ.answer].classList.add('correct');
  
  streak = 0;
  streakTagEl.textContent = `⏰ Time's Up!`;
  explanationText.textContent = currentQ.explanation;
  explanationBox.style.display = 'block';

  nextBtn.disabled = false;
}

function handleNext() {
  currentIndex++;
  if (currentIndex < QUESTIONS.length) {
    loadQuestion();
  } else {
    showResults();
  }
}

function showResults() {
  questionScreen.classList.remove('active');
  resultsScreen.classList.add('active');

  const total = QUESTIONS.length;
  // Estimate correct by analyzing score or tracking
  const correct = Math.round((score / (total * 120)) * total);
  const clampedCorrect = Math.min(Math.max(correct, 0), total);
  const wrong = total - clampedCorrect;
  const percentage = Math.round((clampedCorrect / total) * 100);

  finalScoreText.textContent = `${clampedCorrect}/${total}`;
  finalPercent.textContent = `${percentage}% Accuracy`;
  correctCountEl.textContent = clampedCorrect;
  wrongCountEl.textContent = wrong;
  maxStreakEl.textContent = `${maxStreak}x`;

  if (percentage >= 85) {
    resultEmojiEl.textContent = '👑';
    resultTitleEl.textContent = 'Grandmaster Genius!';
    resultRankEl.textContent = 'Legendary Senior Architect';
  } else if (percentage >= 60) {
    resultEmojiEl.textContent = '⚡';
    resultTitleEl.textContent = 'Impressive Skills!';
    resultRankEl.textContent = 'Proficient Web Engineer';
  } else {
    resultEmojiEl.textContent = '🌱';
    resultTitleEl.textContent = 'Good Effort!';
    resultRankEl.textContent = 'Aspiring Developer';
  }
}

// Event Listeners
startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', handleNext);
restartBtn.addEventListener('click', startQuiz);
