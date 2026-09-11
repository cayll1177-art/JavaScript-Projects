// Master Hub Directory of all 15 JavaScript Projects
const PROJECTS = [
  // Beginner Level (1-5)
  {
    id: "01",
    folder: "01-digital-clock",
    title: "Digital Clock",
    subtitle: "CyberChronos Precision Clock",
    level: "beginner",
    icon: "⏰",
    description: "Real-time digital clock with 12/24-hour toggling, milliseconds precision, glowing seconds progress ring, and calendar analytics.",
    tags: ["Date API", "requestAnimationFrame", "SVG Progress", "Timezones"]
  },
  {
    id: "02",
    folder: "02-todo-list",
    title: "To-Do List App",
    subtitle: "TaskFlow Pro",
    level: "beginner",
    icon: "✅",
    description: "Smart task manager with priorities, due dates, categories, live progress bar, search filtering, and LocalStorage persistence.",
    tags: ["CRUD", "LocalStorage", "Array Methods", "Filtering"]
  },
  {
    id: "03",
    folder: "03-simple-calculator",
    title: "Simple Calculator",
    subtitle: "OmniCalc Glass",
    level: "beginner",
    icon: "➗",
    description: "Fluent glassmorphism calculator with standard operations, full keyboard support, precision floating math, and interactive calculation tape history.",
    tags: ["Math Engine", "Keyboard Events", "History Ribbon", "State Machine"]
  },
  {
    id: "04",
    folder: "04-quiz-app",
    title: "Quiz App",
    subtitle: "BrainPulse Trivia",
    level: "beginner",
    icon: "🧠",
    description: "Timed multiple-choice knowledge quest with 15s per-question countdown, streak bonuses, instant feedback, and rank achievements.",
    tags: ["Timer Engine", "Streak Multiplier", "Dynamic Scoring", "State Machine"]
  },
  {
    id: "05",
    folder: "05-age-calculator",
    title: "Age Calculator",
    subtitle: "ChronoAge Precision",
    level: "beginner",
    icon: "🗓️",
    description: "Exact age breakdown in years, months, days, total hours & minutes, with upcoming birthday countdown and Zodiac sign detection.",
    tags: ["Date Math", "Leap Years", "Roll-up Counters", "Zodiac Engine"]
  },

  // Intermediate Level (6-10)
  {
    id: "06",
    folder: "06-form-validator",
    title: "Form Validator",
    subtitle: "AuthShield Real-Time Validator",
    level: "intermediate",
    icon: "📋",
    description: "Reactive auth registration form with real-time regex validation, dynamic password strength entropy bar, criteria checklist, and shake animation.",
    tags: ["RegEx", "DOM Events", "Strength Bar", "Input Masking"]
  },
  {
    id: "07",
    folder: "07-number-guessing-game",
    title: "Number Guessing Game",
    subtitle: "Quantum Guess Arena",
    level: "intermediate",
    icon: "🔢",
    description: "Proximity radar guessing challenge across 3 difficulty tiers with thermal heat gauge feedback, guess history chips, and confetti celebration.",
    tags: ["Algorithms", "Canvas Confetti", "Game Loop", "High Scores"]
  },
  {
    id: "08",
    folder: "08-weather-app",
    title: "Weather App (API)",
    subtitle: "AeroCast Atmospheric Station",
    level: "intermediate",
    icon: "🔄",
    description: "Live weather station using Open-Meteo & OpenWeather APIs, GPS auto-detect, 5-day forecast strip, and dynamic weather-driven theme switching.",
    tags: ["Fetch API", "Async/Await", "Geolocation", "Dynamic Themes"]
  },
  {
    id: "09",
    folder: "09-quotes-generator",
    title: "Quotes Generator",
    subtitle: "AuraQuote Studio",
    level: "intermediate",
    icon: "📜",
    description: "Curated quotes forge with category filters, Web Speech API speech synthesis (voice readout), clipboard copying, and favorites bookmarks drawer.",
    tags: ["Speech Synthesis", "Clipboard API", "Ambient Themes", "Bookmarks"]
  },
  {
    id: "10",
    folder: "10-dark-mode-toggle",
    title: "Dark Mode Toggle",
    subtitle: "Lumina Theme Matrix",
    level: "intermediate",
    icon: "💡",
    description: "System-aware Light / Dark / Auto theme controller with animated sun-to-moon morphing button and a complete analytics dashboard showcase.",
    tags: ["CSS Variables", "matchMedia API", "Zero-FOUC", "Dashboard UI"]
  },

  // Advanced Level (11-15)
  {
    id: "11",
    folder: "11-movie-search-app",
    title: "Movie Search App",
    subtitle: "CineVerse Cinema Explorer",
    level: "advanced",
    icon: "🎞️",
    description: "Cinematic movie & TV explorer powered by OMDb and live search API with movie posters, synopsis, cast details, and personal watchlist.",
    tags: ["OMDb API", "Live Search", "Modal UI", "Watchlist Queue"]
  },
  {
    id: "12",
    folder: "12-typing-speed-test",
    title: "Typing Speed Test",
    subtitle: "VelocityType Pro",
    level: "advanced",
    icon: "⚙️",
    description: "MonkeyType-inspired high-precision typing test with live WPM, CPM, accuracy tracking, character caret highlighting, and personal best saving.",
    tags: ["Real-time WPM", "Keydown Listeners", "Caret Physics", "Analytics"]
  },
  {
    id: "13",
    folder: "13-product-filter-ui",
    title: "Product Filter UI",
    subtitle: "AeroStore Catalog Engine",
    level: "advanced",
    icon: "🛍️",
    description: "Multi-facet e-commerce catalog featuring search, multi-category selection, dual price slider, rating filter, sorting, quick view, and cart drawer.",
    tags: ["Multi-filtering", "Sorting Algorithms", "Cart State", "Drawer UI"]
  },
  {
    id: "14",
    folder: "14-music-player",
    title: "Music Player",
    subtitle: "Aurora Beat Soundscape",
    level: "advanced",
    icon: "🎵",
    description: "Feature-rich audio player with spinning vinyl disc, Web Audio API synthesizer chords, live frequency visualizer canvas, seek scrubber, and queue.",
    tags: ["Web Audio API", "Canvas Visualizer", "Audio Synthesis", "Playlist Queue"]
  },
  {
    id: "15",
    folder: "15-memory-card-game",
    title: "Memory Card Game",
    subtitle: "CyberGlyph 3D Match",
    level: "advanced",
    icon: "🧠",
    description: "3D perspective card flip memory game across 3 grid sizes (4x4, 4x5, 6x6) with move tracking, timer, star rating, and victory confetti burst.",
    tags: ["3D CSS Flips", "Fisher-Yates Shuffle", "Particle Physics", "Game State"]
  }
];

// State
let currentLevel = 'all';
let searchQuery = '';

// DOM Elements
const projectsGrid = document.getElementById('projects-grid');
const emptyState = document.getElementById('empty-state');
const tabBtns = document.querySelectorAll('.tab-btn');
const searchInput = document.getElementById('hub-search');
const themeBtn = document.getElementById('theme-btn');
const themeIcon = document.getElementById('theme-icon');

// Theme Toggle
const storedTheme = localStorage.getItem('hub_theme') || 'dark';
document.documentElement.setAttribute('data-theme', storedTheme);

themeBtn.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('hub_theme', next);
});

// Render Projects
function renderProjects() {
  const filtered = PROJECTS.filter(proj => {
    const matchesLevel = currentLevel === 'all' || proj.level === currentLevel;
    const query = searchQuery.toLowerCase();
    const matchesSearch = 
      proj.title.toLowerCase().includes(query) ||
      proj.subtitle.toLowerCase().includes(query) ||
      proj.description.toLowerCase().includes(query) ||
      proj.tags.some(t => t.toLowerCase().includes(query));

    return matchesLevel && matchesSearch;
  });

  projectsGrid.innerHTML = '';

  if (filtered.length === 0) {
    emptyState.style.display = 'flex';
    return;
  }
  emptyState.style.display = 'none';

  filtered.forEach(p => {
    const card = document.createElement('div');
    card.className = 'proj-card';
    card.innerHTML = `
      <div class="card-top">
        <div class="icon-box">${p.icon}</div>
        <div class="card-badges">
          <span class="id-badge">#${p.id}</span>
          <span class="tier-pill ${p.level}">${p.level}</span>
        </div>
      </div>

      <div class="card-body">
        <h3 class="proj-title">${p.title}</h3>
        <p class="proj-desc">${p.description}</p>
        <div class="tag-list">
          ${p.tags.map(tag => `<span class="tech-tag">${tag}</span>`).join('')}
        </div>
      </div>

      <div class="card-footer">
        <span class="folder-path">${p.folder}/</span>
        <a href="./${p.folder}/index.html" class="launch-btn">
          <span>Launch App</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
        </a>
      </div>
    `;
    projectsGrid.appendChild(card);
  });
}

// Level tabs
tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    tabBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentLevel = btn.dataset.level;
    renderProjects();
  });
});

// Search input
searchInput.addEventListener('input', (e) => {
  searchQuery = e.target.value.trim();
  renderProjects();
});

// Init
renderProjects();
