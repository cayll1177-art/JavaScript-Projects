// CyberChronos - Precision Digital Clock
let is24Hour = false;
let showRing = true;

const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const millisecondsEl = document.getElementById('milliseconds');
const ampmEl = document.getElementById('ampm');
const dayNameEl = document.getElementById('day-name');
const fullDateEl = document.getElementById('full-date');
const dayOfYearEl = document.getElementById('day-of-year');
const weekNumberEl = document.getElementById('week-number');
const timezoneLabel = document.getElementById('timezone-label');
const formatBtn = document.getElementById('format-btn');
const formatText = document.getElementById('format-text');
const secRingToggle = document.getElementById('sec-ring-toggle');
const secondsRing = document.getElementById('seconds-ring');
const ringContainer = document.getElementById('ring-container');

// Detect Timezone
try {
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
  timezoneLabel.textContent = tz || 'Local Time';
} catch (e) {
  timezoneLabel.textContent = 'Local Time';
}

// Calculate Day of Year
function getDayOfYear(date) {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date - start;
  const oneDay = 1000 * 60 * 60 * 24;
  return Math.floor(diff / oneDay);
}

// Calculate ISO Week Number
function getWeekNumber(date) {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
}

// Circumference of the SVG circle (r = 150 -> 2 * PI * 150 = ~942.47)
const CIRCUMFERENCE = 2 * Math.PI * 150;
secondsRing.style.strokeDasharray = `${CIRCUMFERENCE}`;

function updateClock() {
  const now = new Date();

  let h = now.getHours();
  const m = now.getMinutes();
  const s = now.getSeconds();
  const ms = now.getMilliseconds();

  // Handle 12h vs 24h
  if (!is24Hour) {
    const ampm = h >= 12 ? 'PM' : 'AM';
    ampmEl.textContent = ampm;
    ampmEl.style.display = 'inline-block';
    h = h % 12;
    h = h ? h : 12; // 0 is 12
  } else {
    ampmEl.style.display = 'none';
  }

  hoursEl.textContent = String(h).padStart(2, '0');
  minutesEl.textContent = String(m).padStart(2, '0');
  secondsEl.textContent = String(s).padStart(2, '0');
  millisecondsEl.textContent = '.' + String(ms).padStart(3, '0').slice(0, 2);

  // Smooth ring progress including ms fraction
  const secondsFraction = (s * 1000 + ms) / 60000;
  const offset = CIRCUMFERENCE - (secondsFraction * CIRCUMFERENCE);
  secondsRing.style.strokeDashoffset = offset;

  // Date updates
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  
  dayNameEl.textContent = days[now.getDay()];
  fullDateEl.textContent = `${months[now.getMonth()]} ${String(now.getDate()).padStart(2, '0')}, ${now.getFullYear()}`;
  dayOfYearEl.textContent = '#' + getDayOfYear(now);
  weekNumberEl.textContent = 'W' + getWeekNumber(now);

  requestAnimationFrame(updateClock);
}

// Toggle format
formatBtn.addEventListener('click', () => {
  is24Hour = !is24Hour;
  formatText.textContent = is24Hour ? '24H' : '12H';
  formatBtn.style.transform = 'scale(0.95)';
  setTimeout(() => (formatBtn.style.transform = 'scale(1)'), 150);
});

// Toggle ring visibility
secRingToggle.addEventListener('click', () => {
  showRing = !showRing;
  ringContainer.style.opacity = showRing ? '1' : '0.15';
  ringContainer.style.transition = 'opacity 0.3s ease';
});

// Start loop
requestAnimationFrame(updateClock);
