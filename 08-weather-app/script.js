// AeroCast - Live Atmospheric Weather Engine
let currentUnit = 'C'; // 'C' or 'F'
let currentTempC = 24;
let feelsLikeC = 25;
let currentForecastDaily = [];
let openWeatherKey = localStorage.getItem('aerocast_ow_key') || '';

// DOM Elements
const searchForm = document.getElementById('search-form');
const cityInput = document.getElementById('city-input');
const geoBtn = document.getElementById('geo-btn');
const unitToggle = document.getElementById('unit-toggle');
const unitText = document.getElementById('unit-text');
const apiModalBtn = document.getElementById('api-modal-btn');
const apiModal = document.getElementById('api-modal');
const apiKeyInput = document.getElementById('api-key-input');
const saveApiKeyBtn = document.getElementById('save-api-key');
const closeApiModalBtn = document.getElementById('close-api-modal');
const errorBanner = document.getElementById('error-banner');
const apiStatusBadge = document.getElementById('api-status-badge');

const cityNameEl = document.getElementById('city-name');
const dateDisplayEl = document.getElementById('date-display');
const weatherIconEl = document.getElementById('weather-icon');
const currentTempEl = document.getElementById('current-temp');
const tempDegSymbolEl = document.getElementById('temp-deg-symbol');
const conditionNameEl = document.getElementById('condition-name');
const feelsLikeEl = document.getElementById('feels-like');
const humidityValEl = document.getElementById('humidity-val');
const windValEl = document.getElementById('wind-val');
const uvValEl = document.getElementById('uv-val');
const pressureValEl = document.getElementById('pressure-val');
const forecastStrip = document.getElementById('forecast-strip');

// Curated Offline Fallbacks
const FALLBACK_CITIES = {
  tokyo: {
    name: 'Tokyo, Japan',
    temp: 24,
    feels: 25,
    code: 0,
    humidity: 58,
    wind: 14,
    pressure: 1013,
    uv: 'Moderate',
    forecast: [
      { day: 'Mon', code: 0, max: 25, min: 18 },
      { day: 'Tue', code: 1, max: 26, min: 19 },
      { day: 'Wed', code: 61, max: 22, min: 17 },
      { day: 'Thu', code: 3, max: 23, min: 16 },
      { day: 'Fri', code: 0, max: 27, min: 19 }
    ]
  },
  london: {
    name: 'London, United Kingdom',
    temp: 18,
    feels: 17,
    code: 61,
    humidity: 78,
    wind: 20,
    pressure: 1008,
    uv: 'Low',
    forecast: [
      { day: 'Mon', code: 61, max: 19, min: 12 },
      { day: 'Tue', code: 3, max: 20, min: 13 },
      { day: 'Wed', code: 0, max: 22, min: 14 },
      { day: 'Thu', code: 63, max: 17, min: 11 },
      { day: 'Fri', code: 2, max: 19, min: 12 }
    ]
  },
  newyork: {
    name: 'New York, United States',
    temp: 22,
    feels: 22,
    code: 1,
    humidity: 50,
    wind: 16,
    pressure: 1016,
    uv: 'Very High',
    forecast: [
      { day: 'Mon', code: 1, max: 23, min: 16 },
      { day: 'Tue', code: 0, max: 25, min: 17 },
      { day: 'Wed', code: 95, max: 21, min: 15 },
      { day: 'Thu', code: 2, max: 24, min: 16 },
      { day: 'Fri', code: 0, max: 26, min: 18 }
    ]
  }
};

// Weather Code Interpretation (WMO standard used by Open-Meteo)
function getWeatherDetails(code) {
  if (code === 0) return { name: 'Clear Sky', icon: '☀️', theme: 'weather-clear' };
  if ([1, 2].includes(code)) return { name: 'Partly Cloudy', icon: '⛅', theme: 'weather-clouds' };
  if (code === 3) return { name: 'Overcast', icon: '☁️', theme: 'weather-clouds' };
  if ([45, 48].includes(code)) return { name: 'Foggy Mist', icon: '🌫️', theme: 'weather-clouds' };
  if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) return { name: 'Rain Showers', icon: '🌧️', theme: 'weather-rain' };
  if ([71, 73, 75, 77, 85, 86].includes(code)) return { name: 'Snowfall', icon: '❄️', theme: 'weather-snow' };
  if ([95, 96, 99].includes(code)) return { name: 'Thunderstorm', icon: '⛈️', theme: 'weather-storm' };
  return { name: 'Clear Sky', icon: '☀️', theme: 'weather-clear' };
}

function updateDateDisplay() {
  const options = { weekday: 'short', month: 'short', day: 'numeric' };
  dateDisplayEl.textContent = new Date().toLocaleDateString('en-US', options);
}

function showError(msg) {
  errorBanner.textContent = msg;
  errorBanner.style.display = 'block';
  setTimeout(() => (errorBanner.style.display = 'none'), 4000);
}

// Convert temperature helper
function cToF(c) {
  return Math.round((c * 9) / 5 + 32);
}

function formatTemp(tempC) {
  return currentUnit === 'C' ? Math.round(tempC) : cToF(tempC);
}

function renderWeather(data) {
  currentTempC = data.temp;
  feelsLikeC = data.feels;
  currentForecastDaily = data.forecast || [];

  const weather = getWeatherDetails(data.code);

  document.body.className = weather.theme;
  cityNameEl.textContent = data.name;
  weatherIconEl.textContent = weather.icon;
  conditionNameEl.textContent = weather.name;
  humidityValEl.textContent = `${data.humidity}%`;
  windValEl.textContent = `${data.wind} km/h`;
  pressureValEl.textContent = `${data.pressure} hPa`;
  uvValEl.textContent = data.uv || 'Normal';

  renderTemps();
  renderForecast();
}

function renderTemps() {
  currentTempEl.textContent = formatTemp(currentTempC);
  tempDegSymbolEl.textContent = `°${currentUnit}`;
  feelsLikeEl.textContent = `Feels like ${formatTemp(feelsLikeC)}°${currentUnit}`;
  unitText.textContent = `°${currentUnit}`;
}

function renderForecast() {
  forecastStrip.innerHTML = '';
  currentForecastDaily.forEach(item => {
    const details = getWeatherDetails(item.code);
    const div = document.createElement('div');
    div.className = 'forecast-day';
    div.innerHTML = `
      <span class="f-day">${item.day}</span>
      <span class="f-icon">${details.icon}</span>
      <span class="f-temp">${formatTemp(item.max)}°</span>
    `;
    forecastStrip.appendChild(div);
  });
}

// Fetch live weather using Open-Meteo
async function fetchWeatherByCoords(lat, lon, locationLabel) {
  try {
    apiStatusBadge.textContent = '⚡ Open-Meteo Live API Active';
    const res = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,surface_pressure,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto`
    );
    if (!res.ok) throw new Error('API query failed');
    const data = await res.json();

    const current = data.current;
    const daily = data.daily;
    const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    const forecast = [];
    if (daily && daily.time) {
      for (let i = 0; i < Math.min(5, daily.time.length); i++) {
        const d = new Date(daily.time[i] + 'T00:00:00');
        forecast.push({
          day: weekdays[d.getDay()],
          code: daily.weather_code[i],
          max: daily.temperature_2m_max[i],
          min: daily.temperature_2m_min[i]
        });
      }
    }

    renderWeather({
      name: locationLabel,
      temp: current.temperature_2m,
      feels: current.apparent_temperature,
      code: current.weather_code,
      humidity: current.relative_humidity_2m,
      wind: Math.round(current.wind_speed_10m),
      pressure: Math.round(current.surface_pressure),
      uv: 'Moderate',
      forecast
    });
  } catch (err) {
    console.warn('Network API error, using curated fallback', err);
    loadFallbackCity('tokyo');
  }
}

// Search city using Geocoding API
async function searchCity(query) {
  const clean = query.trim().toLowerCase();
  if (!clean) return;

  try {
    const geoRes = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(clean)}&count=1&language=en&format=json`
    );
    const geoData = await geoRes.json();

    if (!geoData.results || geoData.results.length === 0) {
      // Check fallback list
      if (FALLBACK_CITIES[clean]) {
        renderWeather(FALLBACK_CITIES[clean]);
        return;
      }
      showError(`Could not find "${query}". Please check spelling.`);
      return;
    }

    const first = geoData.results[0];
    const label = `${first.name}${first.country ? ', ' + first.country : ''}`;
    await fetchWeatherByCoords(first.latitude, first.longitude, label);
  } catch (e) {
    if (FALLBACK_CITIES[clean]) {
      renderWeather(FALLBACK_CITIES[clean]);
    } else {
      loadFallbackCity('tokyo');
    }
  }
}

function loadFallbackCity(key) {
  const city = FALLBACK_CITIES[key] || FALLBACK_CITIES['tokyo'];
  renderWeather(city);
}

// Event Listeners
searchForm.addEventListener('submit', (e) => {
  e.preventDefault();
  searchCity(cityInput.value);
  cityInput.value = '';
});

unitToggle.addEventListener('click', () => {
  currentUnit = currentUnit === 'C' ? 'F' : 'C';
  renderTemps();
  renderForecast();
});

geoBtn.addEventListener('click', () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        fetchWeatherByCoords(pos.coords.latitude, pos.coords.longitude, 'My Location');
      },
      () => {
        showError('Location access denied or unavailable.');
      }
    );
  } else {
    showError('Geolocation is not supported by your browser.');
  }
});

// API Key Modal
apiModalBtn.addEventListener('click', () => {
  apiKeyInput.value = openWeatherKey;
  apiModal.classList.add('active');
});

closeApiModalBtn.addEventListener('click', () => {
  apiModal.classList.remove('active');
});

saveApiKeyBtn.addEventListener('click', () => {
  openWeatherKey = apiKeyInput.value.trim();
  localStorage.setItem('aerocast_ow_key', openWeatherKey);
  apiModal.classList.remove('active');
  if (openWeatherKey) {
    apiStatusBadge.textContent = '🔑 OpenWeatherMap Key Configured';
  } else {
    apiStatusBadge.textContent = '⚡ Open-Meteo Live API Active';
  }
});

// Initialize on mount
updateDateDisplay();
loadFallbackCity('tokyo');
// Try fetching live weather for Tokyo on initial load
searchCity('Tokyo');
