// Aurora Beat - Music Player Engine & Web Audio Synthesizer
const PLAYLIST = [
  {
    title: "Cyber City Horizons",
    artist: "Synthwave Dreams • Aurora Sound",
    duration: 204, // seconds
    color: "#8b5cf6",
    cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&auto=format&fit=crop&q=80",
    chords: [220, 261.63, 329.63, 392.00] // A minor 7th
  },
  {
    title: "Celestial Drift",
    artist: "Cosmic Chill • Nebula Lofi",
    duration: 185,
    color: "#06b6d4",
    cover: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&auto=format&fit=crop&q=80",
    chords: [174.61, 220, 261.63, 329.63] // F Major 7th
  },
  {
    title: "Neon Raindrops",
    artist: "Tokyo Nights • Ambient Chill",
    duration: 220,
    color: "#ec4899",
    cover: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&auto=format&fit=crop&q=80",
    chords: [196.00, 246.94, 293.66, 369.99] // G Major 7th
  },
  {
    title: "Midnight Lo-Fi Coffee",
    artist: "Study Beats • Warm Vinyl",
    duration: 195,
    color: "#f59e0b",
    cover: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=600&auto=format&fit=crop&q=80",
    chords: [146.83, 174.61, 220, 261.63] // D minor 7th
  }
];

// State
let currentIndex = 0;
let isPlaying = false;
let currentTime = 0;
let isShuffle = false;
let repeatMode = 'all'; // 'all', 'one', 'off'
let volume = 0.8;
let isMuted = false;
let playInterval = null;

// DOM Elements
const soundAura = document.getElementById('sound-aura');
const vinylDisc = document.getElementById('vinyl-disc');
const trackCover = document.getElementById('track-cover');
const trackTitle = document.getElementById('track-title');
const trackArtist = document.getElementById('track-artist');
const progressContainer = document.getElementById('progress-container');
const progressFill = document.getElementById('progress-fill');
const currentTimeEl = document.getElementById('current-time');
const totalDurationEl = document.getElementById('total-duration');

const playBtn = document.getElementById('play-btn');
const playIcon = document.getElementById('play-icon');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const shuffleBtn = document.getElementById('shuffle-btn');
const repeatBtn = document.getElementById('repeat-btn');
const volSlider = document.getElementById('vol-slider');
const volMuteBtn = document.getElementById('vol-mute-btn');

const queueToggleBtn = document.getElementById('queue-toggle-btn');
const queueDrawer = document.getElementById('queue-drawer');
const closeQueue = document.getElementById('close-queue');
const queueList = document.getElementById('queue-list');

// Canvas Visualizer
const canvas = document.getElementById('visualizer-canvas');
const ctx = canvas.getContext('2d');

// Web Audio API Ambient Synthesizer
let audioCtx = null;
let masterGain = null;
let synthOscillators = [];

function initWebAudio() {
  if (!audioCtx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioContext();
    masterGain = audioCtx.createGain();
    masterGain.gain.setValueAtTime(volume, audioCtx.currentTime);
    masterGain.connect(audioCtx.destination);
  }
}

function startSynthNotes(chordFrequencies) {
  stopSynthNotes();
  if (!audioCtx) return;

  synthOscillators = chordFrequencies.map((freq, index) => {
    const osc = audioCtx.createOscillator();
    const noteGain = audioCtx.createGain();
    const filter = audioCtx.createBiquadFilter();

    osc.type = index % 2 === 0 ? 'sine' : 'triangle';
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(800, audioCtx.currentTime);

    noteGain.gain.setValueAtTime(0.04, audioCtx.currentTime);

    osc.connect(filter);
    filter.connect(noteGain);
    noteGain.connect(masterGain);

    osc.start();
    return { osc, noteGain };
  });
}

function stopSynthNotes() {
  synthOscillators.forEach(({ osc }) => {
    try { osc.stop(); } catch(e) {}
  });
  synthOscillators = [];
}

function formatTime(secs) {
  const m = Math.floor(secs / 60);
  const s = Math.floor(secs % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

function loadTrack(index) {
  currentIndex = index;
  const track = PLAYLIST[currentIndex];

  trackCover.src = track.cover;
  trackTitle.textContent = track.title;
  trackArtist.textContent = track.artist;
  totalDurationEl.textContent = formatTime(track.duration);
  currentTime = 0;
  updateProgressUI();

  // Dynamic Aura & Theme Accent
  soundAura.style.background = `radial-gradient(circle at 50% 50%, ${track.color}25 0%, transparent 65%)`;
  document.documentElement.style.setProperty('--accent', track.color);
  document.documentElement.style.setProperty('--accent-glow', `${track.color}66`);

  renderQueue();

  if (isPlaying) {
    startSynthNotes(track.chords);
  }
}

function updateProgressUI() {
  const track = PLAYLIST[currentIndex];
  currentTimeEl.textContent = formatTime(currentTime);
  const percent = (currentTime / track.duration) * 100;
  progressFill.style.width = `${percent}%`;
}

function togglePlay() {
  initWebAudio();
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }

  isPlaying = !isPlaying;

  if (isPlaying) {
    vinylDisc.classList.add('playing');
    playIcon.innerHTML = '<rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect>';
    startSynthNotes(PLAYLIST[currentIndex].chords);

    clearInterval(playInterval);
    playInterval = setInterval(() => {
      currentTime++;
      const track = PLAYLIST[currentIndex];

      if (currentTime >= track.duration) {
        handleTrackEnd();
      } else {
        updateProgressUI();
      }
    }, 1000);
  } else {
    vinylDisc.classList.remove('playing');
    playIcon.innerHTML = '<polygon points="5 3 19 12 5 21 5 3"></polygon>';
    stopSynthNotes();
    clearInterval(playInterval);
  }
}

function handleTrackEnd() {
  if (repeatMode === 'one') {
    currentTime = 0;
    updateProgressUI();
  } else if (repeatMode === 'all') {
    nextTrack();
  } else {
    if (currentIndex < PLAYLIST.length - 1) {
      nextTrack();
    } else {
      togglePlay(); // Stop
    }
  }
}

function nextTrack() {
  if (isShuffle) {
    let nextIndex;
    do {
      nextIndex = Math.floor(Math.random() * PLAYLIST.length);
    } while (PLAYLIST.length > 1 && nextIndex === currentIndex);
    loadTrack(nextIndex);
  } else {
    loadTrack((currentIndex + 1) % PLAYLIST.length);
  }
}

function prevTrack() {
  if (currentTime > 4) {
    currentTime = 0;
    updateProgressUI();
  } else {
    loadTrack((currentIndex - 1 + PLAYLIST.length) % PLAYLIST.length);
  }
}

// Scrubber seeking
progressContainer.addEventListener('click', (e) => {
  const rect = progressContainer.getBoundingClientRect();
  const clickX = e.clientX - rect.left;
  const ratio = Math.max(0, Math.min(1, clickX / rect.width));
  const track = PLAYLIST[currentIndex];
  currentTime = Math.floor(ratio * track.duration);
  updateProgressUI();
});

// Controls
playBtn.addEventListener('click', togglePlay);
nextBtn.addEventListener('click', nextTrack);
prevBtn.addEventListener('click', prevTrack);

shuffleBtn.addEventListener('click', () => {
  isShuffle = !isShuffle;
  shuffleBtn.classList.toggle('active', isShuffle);
});

repeatBtn.addEventListener('click', () => {
  if (repeatMode === 'all') {
    repeatMode = 'one';
    repeatBtn.classList.add('active');
    repeatBtn.title = 'Repeat One';
  } else if (repeatMode === 'one') {
    repeatMode = 'off';
    repeatBtn.classList.remove('active');
    repeatBtn.title = 'Repeat Off';
  } else {
    repeatMode = 'all';
    repeatBtn.classList.add('active');
    repeatBtn.title = 'Repeat All';
  }
});

// Volume
volSlider.addEventListener('input', (e) => {
  volume = parseFloat(e.target.value);
  if (masterGain && audioCtx) {
    masterGain.gain.setValueAtTime(volume, audioCtx.currentTime);
  }
  isMuted = volume === 0;
});

volMuteBtn.addEventListener('click', () => {
  isMuted = !isMuted;
  if (masterGain && audioCtx) {
    masterGain.gain.setValueAtTime(isMuted ? 0 : volume, audioCtx.currentTime);
  }
  volSlider.value = isMuted ? 0 : volume;
});

// Queue UI
function renderQueue() {
  queueList.innerHTML = '';
  PLAYLIST.forEach((track, i) => {
    const div = document.createElement('div');
    div.className = `queue-item ${i === currentIndex ? 'active' : ''}`;
    div.innerHTML = `
      <img src="${track.cover}" class="qi-img" alt="${track.title}">
      <div class="qi-meta">
        <div class="qi-title">${track.title}</div>
        <div class="qi-artist">${track.artist}</div>
      </div>
      <span style="font-size:0.75rem; color:var(--text-muted);">${formatTime(track.duration)}</span>
    `;
    div.addEventListener('click', () => {
      loadTrack(i);
      if (!isPlaying) togglePlay();
    });
    queueList.appendChild(div);
  });
}

queueToggleBtn.addEventListener('click', () => queueDrawer.classList.add('open'));
closeQueue.addEventListener('click', () => queueDrawer.classList.remove('open'));

// Real-time Canvas Waveform Visualizer
function animateVisualizer() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const bars = 36;
  const barWidth = (canvas.width / bars) - 3;

  for (let i = 0; i < bars; i++) {
    let barHeight = 4;
    if (isPlaying) {
      // Dynamic frequency wave calculation
      const freqNoise = Math.sin(Date.now() * 0.005 + i * 0.4);
      barHeight = Math.max(4, Math.abs(freqNoise) * 38 + Math.random() * 8);
    }
    const x = i * (barWidth + 3);
    const y = canvas.height - barHeight;

    ctx.fillStyle = PLAYLIST[currentIndex].color || '#8b5cf6';
    ctx.beginPath();
    ctx.roundRect(x, y, barWidth, barHeight, 3);
    ctx.fill();
  }

  requestAnimationFrame(animateVisualizer);
}

// Start visualizer animation loop
animateVisualizer();

// Load initial track
loadTrack(0);
