// CineVerse - Movies & Series Explorer Engine
const FEATURED_CATALOG = [
  {
    imdbID: 'tt1375666',
    title: 'Inception',
    year: '2010',
    type: 'movie',
    poster: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600&auto=format&fit=crop&q=80',
    rating: '8.8',
    genre: 'Action, Sci-Fi, Adventure',
    plot: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.',
    director: 'Christopher Nolan',
    actors: 'Leonardo DiCaprio, Joseph Gordon-Levitt, Elliot Page',
    runtime: '148 min'
  },
  {
    imdbID: 'tt0816692',
    title: 'Interstellar',
    year: '2014',
    type: 'movie',
    poster: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&auto=format&fit=crop&q=80',
    rating: '8.7',
    genre: 'Adventure, Drama, Sci-Fi',
    plot: 'When Earth becomes uninhabitable in the future, a farmer and ex-NASA pilot, Joseph Cooper, is tasked to pilot a spacecraft, along with a team of researchers, to find a new planet for humans.',
    director: 'Christopher Nolan',
    actors: 'Matthew McConaughey, Anne Hathaway, Jessica Chastain',
    runtime: '169 min'
  },
  {
    imdbID: 'tt0468569',
    title: 'The Dark Knight',
    year: '2008',
    type: 'movie',
    poster: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=600&auto=format&fit=crop&q=80',
    rating: '9.0',
    genre: 'Action, Crime, Drama',
    plot: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.',
    director: 'Christopher Nolan',
    actors: 'Christian Bale, Heath Ledger, Aaron Eckhart',
    runtime: '152 min'
  },
  {
    imdbID: 'tt4574334',
    title: 'Stranger Things',
    year: '2016',
    type: 'series',
    poster: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&auto=format&fit=crop&q=80',
    rating: '8.7',
    genre: 'Drama, Fantasy, Horror',
    plot: 'When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces and one strange little girl.',
    director: 'The Duffer Brothers',
    actors: 'Millie Bobby Brown, Finn Wolfhard, Winona Ryder',
    runtime: '50 min/ep'
  },
  {
    imdbID: 'tt1160419',
    title: 'Dune: Part One',
    year: '2021',
    type: 'movie',
    poster: 'https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?w=600&auto=format&fit=crop&q=80',
    rating: '8.0',
    genre: 'Action, Adventure, Drama',
    plot: 'A noble family becomes embroiled in a war for control over the galaxy\'s most valuable asset while its heir becomes troubled by visions of a dark future.',
    director: 'Denis Villeneuve',
    actors: 'Timothée Chalamet, Rebecca Ferguson, Zendaya',
    runtime: '155 min'
  },
  {
    imdbID: 'tt9362722',
    title: 'Spider-Man: Across the Spider-Verse',
    year: '2023',
    type: 'movie',
    poster: 'https://images.unsplash.com/photo-1635805737707-575885ab0820?w=600&auto=format&fit=crop&q=80',
    rating: '8.7',
    genre: 'Animation, Action, Adventure',
    plot: 'Miles Morales catapults across the Multiverse, where he encounters a team of Spider-People charged with protecting its very existence.',
    director: 'Joaquim Dos Santos, Kemp Powers',
    actors: 'Shameik Moore, Hailee Steinfeld, Oscar Isaac',
    runtime: '140 min'
  }
];

// State
let omdbKey = localStorage.getItem('cineverse_omdb_key') || '';
let watchlist = JSON.parse(localStorage.getItem('cineverse_watchlist')) || [];
let currentDisplayList = [...FEATURED_CATALOG];
let selectedMovie = null;
let currentTypeFilter = 'all';
let isWatchlistView = false;

// DOM Elements
const searchForm = document.getElementById('search-form');
const searchInput = document.getElementById('movie-search-input');
const typeFilterPills = document.querySelectorAll('.filter-pill');
const yearFilter = document.getElementById('year-filter');
const galleryHeading = document.getElementById('gallery-heading');
const statusIndicator = document.getElementById('status-indicator');
const moviesGrid = document.getElementById('movies-grid');
const loadingSpinner = document.getElementById('loading-spinner');
const emptyResults = document.getElementById('empty-results');

const watchlistToggleBtn = document.getElementById('watchlist-toggle-btn');
const watchlistCountEl = document.getElementById('watchlist-count');

// Modals
const movieModal = document.getElementById('movie-modal');
const closeMovieModal = document.getElementById('close-movie-modal');
const modalPoster = document.getElementById('modal-poster');
const modalType = document.getElementById('modal-type');
const modalYear = document.getElementById('modal-year');
const modalRating = document.getElementById('modal-rating');
const modalTitle = document.getElementById('modal-title');
const modalGenre = document.getElementById('modal-genre');
const modalPlot = document.getElementById('modal-plot');
const modalDirector = document.getElementById('modal-director');
const modalActors = document.getElementById('modal-actors');
const modalRuntime = document.getElementById('modal-runtime');
const modalWatchlistBtn = document.getElementById('modal-watchlist-btn');

const apiBtn = document.getElementById('api-btn');
const apiModal = document.getElementById('api-modal');
const closeApiModal = document.getElementById('close-api-modal');
const omdbKeyInput = document.getElementById('omdb-key-input');
const saveOmdbKey = document.getElementById('save-omdb-key');
const toastEl = document.getElementById('toast');

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  setTimeout(() => toastEl.classList.remove('show'), 2500);
}

function updateWatchlistCount() {
  watchlistCountEl.textContent = watchlist.length;
}

function renderGrid(movies) {
  moviesGrid.innerHTML = '';
  loadingSpinner.style.display = 'none';

  if (!movies || movies.length === 0) {
    emptyResults.style.display = 'flex';
    return;
  }
  emptyResults.style.display = 'none';

  movies.forEach(movie => {
    const card = document.createElement('div');
    card.className = 'movie-card';
    card.innerHTML = `
      <div class="poster-box">
        <img src="${movie.poster}" alt="${escapeHtml(movie.title)}" onerror="this.src='https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600&auto=format&fit=crop&q=80'">
        <span class="rating-badge">⭐ ${movie.rating || 'N/A'}</span>
      </div>
      <div class="movie-info">
        <h3 class="movie-title">${escapeHtml(movie.title)}</h3>
        <div class="movie-meta">
          <span>${movie.year}</span>
          <span style="text-transform: capitalize;">${movie.type}</span>
        </div>
      </div>
    `;
    card.addEventListener('click', () => openDetailModal(movie));
    moviesGrid.appendChild(card);
  });
}

function escapeHtml(str) {
  return String(str).replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function openDetailModal(movie) {
  selectedMovie = movie;
  modalPoster.src = movie.poster;
  modalType.textContent = movie.type;
  modalYear.textContent = movie.year;
  modalRating.textContent = `⭐ ${movie.rating || 'N/A'}`;
  modalTitle.textContent = movie.title;
  modalGenre.textContent = movie.genre || 'Cinema';
  modalPlot.textContent = movie.plot || 'No synopsis available for this entry.';
  modalDirector.textContent = movie.director || 'N/A';
  modalActors.textContent = movie.actors || 'N/A';
  modalRuntime.textContent = movie.runtime || 'N/A';

  updateModalWatchlistButton();
  movieModal.classList.add('open');
}

function updateModalWatchlistButton() {
  if (!selectedMovie) return;
  const isSaved = watchlist.some(m => m.imdbID === selectedMovie.imdbID);
  if (isSaved) {
    modalWatchlistBtn.textContent = '✓ In Watchlist (Remove)';
    modalWatchlistBtn.style.background = '#334155';
  } else {
    modalWatchlistBtn.textContent = '+ Add to Watchlist';
    modalWatchlistBtn.style.background = 'var(--accent)';
  }
}

modalWatchlistBtn.addEventListener('click', () => {
  if (!selectedMovie) return;
  const index = watchlist.findIndex(m => m.imdbID === selectedMovie.imdbID);
  if (index >= 0) {
    watchlist.splice(index, 1);
    showToast('Removed from watchlist');
  } else {
    watchlist.push(selectedMovie);
    showToast('Added to watchlist! 🍿');
  }
  localStorage.setItem('cineverse_watchlist', JSON.stringify(watchlist));
  updateWatchlistCount();
  updateModalWatchlistButton();

  if (isWatchlistView) {
    renderGrid(watchlist);
  }
});

closeMovieModal.addEventListener('click', () => {
  movieModal.classList.remove('open');
});

// Search handling (OMDb or TVMaze fallback)
async function performSearch(query) {
  isWatchlistView = false;
  galleryHeading.textContent = `Results for "${query}"`;
  moviesGrid.innerHTML = '';
  emptyResults.style.display = 'none';
  loadingSpinner.style.display = 'flex';

  // 1. If user supplied OMDb API Key
  if (omdbKey) {
    try {
      statusIndicator.textContent = '🔑 OMDb API Live';
      const typeParam = currentTypeFilter !== 'all' ? `&type=${currentTypeFilter}` : '';
      const yearParam = yearFilter.value ? `&y=${yearFilter.value}` : '';
      const res = await fetch(`https://www.omdbapi.com/?apikey=${omdbKey}&s=${encodeURIComponent(query)}${typeParam}${yearParam}`);
      const data = await res.json();
      if (data.Response === 'True') {
        const results = data.Search.map(item => ({
          imdbID: item.imdbID,
          title: item.Title,
          year: item.Year,
          type: item.Type,
          poster: item.Poster !== 'N/A' ? item.Poster : 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600&auto=format&fit=crop&q=80',
          rating: '7.8',
          genre: 'Featured',
          plot: 'View details to see complete plot synopsis.',
          director: 'Various',
          actors: 'Ensemble Cast',
          runtime: 'Feature Length'
        }));
        renderGrid(results);
        return;
      }
    } catch (e) {
      console.warn('OMDb failed, using TVMaze fallback', e);
    }
  }

  // 2. Fallback to free public TVMaze Search API
  try {
    statusIndicator.textContent = '⚡ Live TVMaze & Archive';
    const res = await fetch(`https://api.tvmaze.com/search/shows?q=${encodeURIComponent(query)}`);
    const data = await res.json();
    if (data && data.length > 0) {
      const results = data.map(entry => {
        const show = entry.show;
        const cleanPlot = show.summary ? show.summary.replace(/<[^>]*>?/gm, '') : 'No synopsis available.';
        return {
          imdbID: show.id.toString(),
          title: show.name,
          year: show.premiered ? show.premiered.slice(0, 4) : '2022',
          type: show.type === 'Scripted' ? 'series' : 'movie',
          poster: show.image ? show.image.medium : 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600&auto=format&fit=crop&q=80',
          rating: show.rating && show.rating.average ? show.rating.average.toString() : '7.9',
          genre: show.genres.join(', ') || 'Drama',
          plot: cleanPlot,
          director: show.network ? show.network.name : 'HBO / Netflix',
          actors: 'Primary Cast',
          runtime: `${show.averageRuntime || 60} min`
        };
      });
      renderGrid(results);
      return;
    }
  } catch (err) {
    console.warn('Network search error, querying local catalog');
  }

  // 3. Fallback to local catalog
  const filtered = FEATURED_CATALOG.filter(m => m.title.toLowerCase().includes(query.toLowerCase()));
  renderGrid(filtered);
}

// Search form submit
searchForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const q = searchInput.value.trim();
  if (q) performSearch(q);
});

// Filter pills
typeFilterPills.forEach(pill => {
  pill.addEventListener('click', () => {
    typeFilterPills.forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
    currentTypeFilter = pill.dataset.type;
    const query = searchInput.value.trim();
    if (query) {
      performSearch(query);
    } else {
      const filtered = currentTypeFilter === 'all' 
        ? FEATURED_CATALOG 
        : FEATURED_CATALOG.filter(m => m.type === currentTypeFilter);
      renderGrid(filtered);
    }
  });
});

// Watchlist toggle view
watchlistToggleBtn.addEventListener('click', () => {
  isWatchlistView = !isWatchlistView;
  if (isWatchlistView) {
    galleryHeading.textContent = 'My Watchlist';
    renderGrid(watchlist);
  } else {
    galleryHeading.textContent = 'Trending & Featured';
    renderGrid(FEATURED_CATALOG);
  }
});

// API Key Modal
apiBtn.addEventListener('click', () => {
  omdbKeyInput.value = omdbKey;
  apiModal.classList.add('open');
});

closeApiModal.addEventListener('click', () => {
  apiModal.classList.remove('open');
});

saveOmdbKey.addEventListener('click', () => {
  omdbKey = omdbKeyInput.value.trim();
  localStorage.setItem('cineverse_omdb_key', omdbKey);
  apiModal.classList.remove('open');
  showToast(omdbKey ? 'OMDb Key Saved!' : 'Reverted to Free Live Search');
});

// Initialize on mount
updateWatchlistCount();
renderGrid(FEATURED_CATALOG);
