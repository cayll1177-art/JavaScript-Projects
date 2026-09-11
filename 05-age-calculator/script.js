// ChronoAge - Precise Age Engine
const dobInput = document.getElementById('dob-input');
const calcBtn = document.getElementById('calc-btn');
const errorMsg = document.getElementById('error-msg');
const resultsWrapper = document.getElementById('results-wrapper');

const resYears = document.getElementById('res-years');
const resMonths = document.getElementById('res-months');
const resDays = document.getElementById('res-days');
const nextBdayCountdown = document.getElementById('next-bday-countdown');
const zodiacSignEl = document.getElementById('zodiac-sign');
const birthWeekdayEl = document.getElementById('birth-weekday');
const totalDaysEl = document.getElementById('total-days');
const totalHoursEl = document.getElementById('total-hours');
const totalMinutesEl = document.getElementById('total-minutes');

// Set max date to today
const today = new Date();
const yyyy = today.getFullYear();
const mm = String(today.getMonth() + 1).padStart(2, '0');
const dd = String(today.getDate()).padStart(2, '0');
dobInput.max = `${yyyy}-${mm}-${dd}`;

// Set sample default date for a welcoming first impression
dobInput.value = '2000-01-15';

function calculateAge() {
  errorMsg.textContent = '';
  const val = dobInput.value;

  if (!val) {
    errorMsg.textContent = 'Please choose a valid birth date.';
    return;
  }

  const birthDate = new Date(val + 'T00:00:00');
  const now = new Date();

  if (birthDate > now) {
    errorMsg.textContent = 'Birth date cannot be in the future!';
    return;
  }

  // Exact calendar difference calculation
  let years = now.getFullYear() - birthDate.getFullYear();
  let months = now.getMonth() - birthDate.getMonth();
  let days = now.getDate() - birthDate.getDate();

  if (days < 0) {
    months--;
    // Days in previous month
    const prevMonthLastDay = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
    days += prevMonthLastDay;
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  // Total elapsed time in milliseconds
  const diffTime = now.getTime() - birthDate.getTime();
  const totalDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  const totalHours = Math.floor(diffTime / (1000 * 60 * 60));
  const totalMinutes = Math.floor(diffTime / (1000 * 60));

  // Next birthday calculation
  let nextBday = new Date(now.getFullYear(), birthDate.getMonth(), birthDate.getDate());
  if (now > nextBday) {
    nextBday.setFullYear(now.getFullYear() + 1);
  }
  const daysUntilNext = Math.ceil((nextBday - now) / (1000 * 60 * 60 * 24));

  // Weekday of birth
  const weekdays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const bornWeekday = weekdays[birthDate.getDay()];

  // Zodiac Sign
  const zodiac = getZodiac(birthDate.getMonth() + 1, birthDate.getDate());

  // Roll-up counter animations
  animateValue(resYears, 0, years, 800);
  animateValue(resMonths, 0, months, 800);
  animateValue(resDays, 0, days, 800);

  totalDaysEl.textContent = totalDays.toLocaleString();
  totalHoursEl.textContent = totalHours.toLocaleString();
  totalMinutesEl.textContent = totalMinutes.toLocaleString();

  birthWeekdayEl.textContent = bornWeekday;
  zodiacSignEl.textContent = zodiac;

  if (daysUntilNext === 0 || (birthDate.getMonth() === now.getMonth() && birthDate.getDate() === now.getDate())) {
    nextBdayCountdown.textContent = '🎉 Today! Happy Birthday!';
  } else {
    nextBdayCountdown.textContent = `In ${daysUntilNext} days`;
  }
}

function animateValue(element, start, end, duration) {
  let startTimestamp = null;
  const step = (timestamp) => {
    if (!startTimestamp) startTimestamp = timestamp;
    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
    element.textContent = Math.floor(progress * (end - start) + start);
    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  };
  window.requestAnimationFrame(step);
}

function getZodiac(month, day) {
  const signs = [
    { sign: 'Capricorn ♑', startMonth: 12, startDay: 22, endMonth: 1, endDay: 19 },
    { sign: 'Aquarius ♒', startMonth: 1, startDay: 20, endMonth: 2, endDay: 18 },
    { sign: 'Pisces ♓', startMonth: 2, startDay: 19, endMonth: 3, endDay: 20 },
    { sign: 'Aries ♈', startMonth: 3, startDay: 21, endMonth: 4, endDay: 19 },
    { sign: 'Taurus ♉', startMonth: 4, startDay: 20, endMonth: 5, endDay: 20 },
    { sign: 'Gemini ♊', startMonth: 5, startDay: 21, endMonth: 6, endDay: 20 },
    { sign: 'Cancer ♋', startMonth: 6, startDay: 21, endMonth: 7, endDay: 22 },
    { sign: 'Leo ♌', startMonth: 7, startDay: 23, endMonth: 8, endDay: 22 },
    { sign: 'Virgo ♍', startMonth: 8, startDay: 23, endMonth: 9, endDay: 22 },
    { sign: 'Libra ♎', startMonth: 9, startDay: 23, endMonth: 10, endDay: 22 },
    { sign: 'Scorpio ♏', startMonth: 10, startDay: 23, endMonth: 11, endDay: 21 },
    { sign: 'Sagittarius ♐', startMonth: 11, startDay: 22, endMonth: 12, endDay: 21 }
  ];

  for (let z of signs) {
    if (
      (month === z.startMonth && day >= z.startDay) ||
      (month === z.endMonth && day <= z.endDay)
    ) {
      return z.sign;
    }
  }
  return 'Capricorn ♑';
}

calcBtn.addEventListener('click', calculateAge);
dobInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') calculateAge();
});

// Run initial calculate on mount
calculateAge();
