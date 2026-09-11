// AuraQuote - Inspiring Quotes Studio
const QUOTES_DATABASE = [
  // Tech
  {
    quote: "The only way to do great work is to love what you do.",
    author: "Steve Jobs",
    category: "tech",
    color: "#ec4899"
  },
  {
    quote: "The best way to predict the future is to invent it.",
    author: "Alan Kay",
    category: "tech",
    color: "#8b5cf6"
  },
  {
    quote: "Talk is cheap. Show me the code.",
    author: "Linus Torvalds",
    category: "tech",
    color: "#06b6d4"
  },
  {
    quote: "The most dangerous phrase in the language is: We've always done it this way.",
    author: "Grace Hopper",
    category: "tech",
    color: "#3b82f6"
  },
  {
    quote: "That brain of mine is something more than merely mortal; as time will show.",
    author: "Ada Lovelace",
    category: "tech",
    color: "#10b981"
  },

  // Philosophy
  {
    quote: "You have power over your mind - not outside events. Realize this, and you will find strength.",
    author: "Marcus Aurelius",
    category: "philosophy",
    color: "#f59e0b"
  },
  {
    quote: "We suffer more often in imagination than in reality.",
    author: "Seneca",
    category: "philosophy",
    color: "#8b5cf6"
  },
  {
    quote: "An unexamined life is not worth living.",
    author: "Socrates",
    category: "philosophy",
    color: "#ec4899"
  },
  {
    quote: "We are what we repeatedly do. Excellence, then, is not an act, but a habit.",
    author: "Aristotle",
    category: "philosophy",
    color: "#06b6d4"
  },

  // Motivation
  {
    quote: "You may encounter many defeats, but you must not be defeated.",
    author: "Maya Angelou",
    category: "motivation",
    color: "#10b981"
  },
  {
    quote: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    author: "Winston Churchill",
    category: "motivation",
    color: "#f59e0b"
  },
  {
    quote: "Believe you can and you're halfway there.",
    author: "Theodore Roosevelt",
    category: "motivation",
    color: "#3b82f6"
  },

  // Science
  {
    quote: "Somewhere, something incredible is waiting to be known.",
    author: "Carl Sagan",
    category: "science",
    color: "#06b6d4"
  },
  {
    quote: "Look deep into nature, and then you will understand everything better.",
    author: "Albert Einstein",
    category: "science",
    color: "#8b5cf6"
  },
  {
    quote: "Nothing in life is to be feared, it is only to be understood. Now is the time to understand more, so that we may fear less.",
    author: "Marie Curie",
    category: "science",
    color: "#ec4899"
  },
  {
    quote: "I would rather have questions that can't be answered than answers that can't be questioned.",
    author: "Richard Feynman",
    category: "science",
    color: "#10b981"
  }
];

// State
let currentCategory = 'all';
let currentQuote = null;
let favorites = JSON.parse(localStorage.getItem('auraquote_favs')) || [];

// DOM Elements
const ambientGlow = document.getElementById('ambient-glow');
const quoteContent = document.getElementById('quote-content');
const quoteTextEl = document.getElementById('quote-text');
const quoteAuthorEl = document.getElementById('quote-author');
const quoteCatBadgeEl = document.getElementById('quote-cat-badge');
const newQuoteBtn = document.getElementById('new-quote-btn');
const catPills = document.querySelectorAll('.cat-pill');
const speakBtn = document.getElementById('speak-btn');
const copyBtn = document.getElementById('copy-btn');
const favBtn = document.getElementById('fav-btn');
const favIcon = document.getElementById('fav-icon');
const twitterBtn = document.getElementById('twitter-btn');
const favDrawerToggle = document.getElementById('fav-drawer-toggle');
const favoritesDrawer = document.getElementById('favorites-drawer');
const closeDrawerBtn = document.getElementById('close-drawer-btn');
const favListEl = document.getElementById('fav-list');
const favCountEl = document.getElementById('fav-count');
const toastEl = document.getElementById('toast');

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  setTimeout(() => toastEl.classList.remove('show'), 2500);
}

function getAvailableQuotes() {
  if (currentCategory === 'all') return QUOTES_DATABASE;
  return QUOTES_DATABASE.filter(q => q.category === currentCategory);
}

function getRandomQuote() {
  const pool = getAvailableQuotes();
  let nextQuote;
  do {
    nextQuote = pool[Math.floor(Math.random() * pool.length)];
  } while (pool.length > 1 && currentQuote && nextQuote.quote === currentQuote.quote);

  return nextQuote;
}

function renderQuote(q) {
  currentQuote = q;

  // Fade transition
  quoteContent.classList.add('fade');
  setTimeout(() => {
    quoteTextEl.textContent = q.quote;
    quoteAuthorEl.textContent = q.author;
    quoteCatBadgeEl.textContent = q.category;

    // Update dynamic ambient theme
    document.documentElement.style.setProperty('--accent', q.color);
    document.documentElement.style.setProperty('--accent-glow', `${q.color}59`);
    ambientGlow.style.background = `radial-gradient(circle at 50% 50%, ${q.color}25 0%, transparent 65%)`;

    checkIsFavorite();
    quoteContent.classList.remove('fade');
  }, 250);
}

function checkIsFavorite() {
  const isFav = favorites.some(f => f.quote === currentQuote.quote);
  if (isFav) {
    favBtn.classList.add('active-fav');
    favIcon.setAttribute('fill', 'currentColor');
  } else {
    favBtn.classList.remove('active-fav');
    favIcon.setAttribute('fill', 'none');
  }
}

function toggleFavorite() {
  if (!currentQuote) return;
  const index = favorites.findIndex(f => f.quote === currentQuote.quote);
  if (index >= 0) {
    favorites.splice(index, 1);
    showToast('Removed from favorites');
  } else {
    favorites.push(currentQuote);
    showToast('Saved to favorites! ❤️');
  }
  localStorage.setItem('auraquote_favs', JSON.stringify(favorites));
  checkIsFavorite();
  updateFavoritesList();
}

function updateFavoritesList() {
  favCountEl.textContent = favorites.length;
  if (favorites.length === 0) {
    favListEl.innerHTML = '<div class="empty-favs">No saved quotes yet.</div>';
    return;
  }
  favListEl.innerHTML = '';
  favorites.forEach((item, index) => {
    const div = document.createElement('div');
    div.className = 'fav-item';
    div.innerHTML = `
      <p class="fav-item-quote">"${item.quote}"</p>
      <span class="fav-item-author">— ${item.author}</span>
      <button class="remove-fav-btn" onclick="removeFavorite(${index})" title="Remove">✕</button>
    `;
    favListEl.appendChild(div);
  });
}

window.removeFavorite = function(index) {
  favorites.splice(index, 1);
  localStorage.setItem('auraquote_favs', JSON.stringify(favorites));
  checkIsFavorite();
  updateFavoritesList();
  showToast('Removed from favorites');
};

// Text to speech
speakBtn.addEventListener('click', () => {
  if (!('speechSynthesis' in window)) {
    showToast('Speech synthesis not supported on this browser.');
    return;
  }
  window.speechSynthesis.cancel(); // Stop any pending speech
  const speech = new SpeechSynthesisUtterance(`${currentQuote.quote} by ${currentQuote.author}`);
  speech.rate = 0.95;
  speech.pitch = 1;
  window.speechSynthesis.speak(speech);
  showToast('Reading quote aloud...');
});

// Copy to clipboard
copyBtn.addEventListener('click', () => {
  const text = `"${currentQuote.quote}" — ${currentQuote.author}`;
  navigator.clipboard.writeText(text).then(() => {
    showToast('Copied to clipboard!');
  }).catch(() => {
    showToast('Failed to copy');
  });
});

// Share on Twitter / X
twitterBtn.addEventListener('click', () => {
  const tweetText = `"${currentQuote.quote}" — ${currentQuote.author}`;
  const tweetUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(tweetText)}`;
  window.open(tweetUrl, '_blank');
});

// Category switching
catPills.forEach(pill => {
  pill.addEventListener('click', () => {
    catPills.forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
    currentCategory = pill.dataset.cat;
    renderQuote(getRandomQuote());
  });
});

// Next quote
newQuoteBtn.addEventListener('click', () => {
  renderQuote(getRandomQuote());
});

// Favorites Drawer
favBtn.addEventListener('click', toggleFavorite);
favDrawerToggle.addEventListener('click', () => {
  favoritesDrawer.classList.add('open');
});
closeDrawerBtn.addEventListener('click', () => {
  favoritesDrawer.classList.remove('open');
});

// Initialize on mount
updateFavoritesList();
renderQuote(getRandomQuote());
