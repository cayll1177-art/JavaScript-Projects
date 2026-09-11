// Lumina - Dynamic Theme System & Matrix Logic
const root = document.documentElement;
const modeBtns = document.querySelectorAll('.mode-btn');
const morphToggleBtn = document.getElementById('morph-toggle-btn');
const timePills = document.querySelectorAll('.t-pill');
const chartBars = document.querySelectorAll('.bar');

const STORAGE_KEY = 'lumina_theme_mode';
let activeMode = localStorage.getItem(STORAGE_KEY) || 'dark';

// System Media Query Listener
const systemMediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

function applyTheme(mode) {
  activeMode = mode;
  localStorage.setItem(STORAGE_KEY, mode);

  let effectiveTheme = mode;
  if (mode === 'system') {
    effectiveTheme = systemMediaQuery.matches ? 'dark' : 'light';
  }

  root.setAttribute('data-theme', effectiveTheme);

  // Update tabs UI
  modeBtns.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.themeVal === mode);
  });
}

// React to OS Theme Changes
systemMediaQuery.addEventListener('change', (e) => {
  if (activeMode === 'system') {
    root.setAttribute('data-theme', e.matches ? 'dark' : 'light');
  }
});

// Mode buttons
modeBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    applyTheme(btn.dataset.themeVal);
  });
});

// Animated Sun/Moon Morphing Switch
morphToggleBtn.addEventListener('click', () => {
  const currentTheme = root.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  applyTheme(newTheme);
});

// Interactive Chart Period Switching
const PERIOD_DATA = {
  day: ['45%', '70%', '90%', '80%', '60%', '75%', '95%'],
  week: ['60%', '85%', '50%', '92%', '78%', '88%', '65%'],
  month: ['30%', '55%', '70%', '60%', '85%', '90%', '100%']
};

timePills.forEach((pill, idx) => {
  pill.addEventListener('click', () => {
    timePills.forEach(p => p.classList.remove('active'));
    pill.classList.add('active');

    const key = pill.textContent.toLowerCase();
    const heights = PERIOD_DATA[key] || PERIOD_DATA.day;

    chartBars.forEach((bar, i) => {
      bar.style.setProperty('--height', heights[i] || '50%');
    });
  });
});

// Initialize on load
applyTheme(activeMode);
