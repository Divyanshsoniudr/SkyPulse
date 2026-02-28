/* ============================
   app.js — Main Orchestrator
   with autocomplete, unit toggle,
   recent searches, and favorites
   ============================ */

let currentLocation = '';
let activeIndex = -1;

const RECENT_KEY = 'skypulse_recent';
const FAVS_KEY = 'skypulse_favorites';
const MAX_RECENT = 8;
const MAX_FAVS = 6;

/* ---------- DOM References ---------- */
const searchForm = document.getElementById('search-form');
const locationInput = document.getElementById('location-input');
const geoBtn = document.getElementById('geo-btn');
const refreshBtn = document.getElementById('refresh-btn');
const suggestionsEl = document.getElementById('suggestions');
const unitToggle = document.getElementById('unit-toggle');
const favsSection = document.getElementById('favorites-section');
const favsGrid = document.getElementById('favorites-grid');

/* ---------- Debounce ---------- */
function debounce(fn, ms) {
    let timer;
    return (...args) => {
        clearTimeout(timer);
        timer = setTimeout(() => fn(...args), ms);
    };
}

/* ---------- Init ---------- */
document.addEventListener('DOMContentLoaded', () => {
    updateUnitLabel();
    tryGeolocation();
    loadFavorites();

    searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        hideSuggestions();
        const location = locationInput.value.trim();
        if (location) loadWeather(location);
    });

    geoBtn.addEventListener('click', () => tryGeolocation());

    refreshBtn.addEventListener('click', () => {
        if (currentLocation) {
            refreshBtn.classList.add('spinning');
            loadWeather(currentLocation).finally(() => {
                setTimeout(() => refreshBtn.classList.remove('spinning'), 600);
            });
        }
    });

    unitToggle.addEventListener('click', () => {
        const newUnit = getUnits() === 'metric' ? 'us' : 'metric';
        setUnits(newUnit);
        updateUnitLabel();
        if (currentLocation) loadWeather(currentLocation);
        loadFavorites(); // refresh fav cards with new units
    });

    locationInput.addEventListener('input', debounce(onInputChange, 300));

    locationInput.addEventListener('focus', () => {
        locationInput.select();
        const q = locationInput.value.trim();
        if (q.length < 2) showRecentSearches();
    });

    locationInput.addEventListener('keydown', onInputKeydown);

    document.addEventListener('click', (e) => {
        if (!searchForm.contains(e.target) && !suggestionsEl.contains(e.target)) {
            hideSuggestions();
        }
    });
});

/* ---------- Autocomplete ---------- */
async function onInputChange() {
    const q = locationInput.value.trim();
    if (q.length < 2) {
        showRecentSearches();
        return;
    }

    try {
        const res = await fetch(`/api/geocode?q=${encodeURIComponent(q)}`);
        const data = await res.json();
        if (!Array.isArray(data) || data.length === 0) {
            hideSuggestions();
            return;
        }
        showSuggestions(data);
    } catch {
        hideSuggestions();
    }
}

function showSuggestions(places) {
    activeIndex = -1;
    const frag = document.createDocumentFragment();
    const seen = new Set();

    for (const place of places) {
        const name = extractName(place);
        const detail = extractDetail(place);
        const key = name + detail;
        if (seen.has(key)) continue;
        seen.add(key);

        const li = document.createElement('li');
        li.className = 'suggestion-item';
        li.setAttribute('role', 'option');
        li.innerHTML = `
      <svg class="suggestion-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
        <circle cx="12" cy="10" r="3"/>
      </svg>
      <div class="suggestion-text">
        <span class="suggestion-name">${escapeHtml(name)}</span>
        <span class="suggestion-detail">${escapeHtml(detail)}</span>
      </div>
    `;

        li.addEventListener('click', () => {
            locationInput.value = name;
            hideSuggestions();
            loadWeather(name);
        });

        frag.appendChild(li);
    }

    suggestionsEl.replaceChildren(frag);
    suggestionsEl.classList.remove('hidden');
}

function hideSuggestions() {
    suggestionsEl.classList.add('hidden');
    suggestionsEl.replaceChildren();
    activeIndex = -1;
}

/* ---------- Recent Searches ---------- */
function getRecentSearches() {
    try { return JSON.parse(localStorage.getItem(RECENT_KEY)) || []; }
    catch { return []; }
}

function saveRecentSearch(name) {
    let recent = getRecentSearches();
    recent = recent.filter(r => r.toLowerCase() !== name.toLowerCase());
    recent.unshift(name);
    if (recent.length > MAX_RECENT) recent = recent.slice(0, MAX_RECENT);
    localStorage.setItem(RECENT_KEY, JSON.stringify(recent));
}

function showRecentSearches() {
    const recent = getRecentSearches();
    if (recent.length === 0) { hideSuggestions(); return; }

    activeIndex = -1;
    const frag = document.createDocumentFragment();

    const header = document.createElement('li');
    header.className = 'suggestion-header';
    header.textContent = 'Recent Searches';
    frag.appendChild(header);

    for (const name of recent) {
        const li = document.createElement('li');
        li.className = 'suggestion-item';
        li.setAttribute('role', 'option');
        li.innerHTML = `
      <svg class="suggestion-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
      </svg>
      <div class="suggestion-text"><span class="suggestion-name">${escapeHtml(name)}</span></div>
    `;
        li.addEventListener('click', () => {
            locationInput.value = name;
            hideSuggestions();
            loadWeather(name);
        });
        frag.appendChild(li);
    }

    suggestionsEl.replaceChildren(frag);
    suggestionsEl.classList.remove('hidden');
}

/* ---------- Favorites ---------- */
function getFavorites() {
    try { return JSON.parse(localStorage.getItem(FAVS_KEY)) || []; }
    catch { return []; }
}

function saveFavorite(name) {
    let favs = getFavorites();
    if (favs.some(f => f.toLowerCase() === name.toLowerCase())) return false;
    favs.push(name);
    if (favs.length > MAX_FAVS) favs = favs.slice(0, MAX_FAVS);
    localStorage.setItem(FAVS_KEY, JSON.stringify(favs));
    return true;
}

function removeFavorite(name) {
    let favs = getFavorites();
    favs = favs.filter(f => f.toLowerCase() !== name.toLowerCase());
    localStorage.setItem(FAVS_KEY, JSON.stringify(favs));
}

function isFavorite(name) {
    return getFavorites().some(f => f.toLowerCase() === name.toLowerCase());
}

async function loadFavorites() {
    const favs = getFavorites();
    if (favs.length === 0) {
        favsSection.classList.add('hidden');
        return;
    }

    favsSection.classList.remove('hidden');
    favsGrid.innerHTML = '<div class="fav-loading">Loading favorites…</div>';

    const frag = document.createDocumentFragment();

    // Fetch all favorite cities in parallel
    const results = await Promise.allSettled(
        favs.map(city => fetchWeather(city).then(data => ({ city, data })))
    );

    for (const result of results) {
        if (result.status !== 'fulfilled') continue;
        const { city, data } = result.value;
        const cur = data.currentConditions;
        if (!cur) continue;

        const card = document.createElement('div');
        card.className = 'fav-card';

        card.innerHTML =
            `<button class="fav-remove" title="Remove from favorites" data-city="${escapeHtml(city)}">×</button>` +
            `<div class="fav-icon">${getWeatherSVG(cur.icon, 28)}</div>` +
            `<div class="fav-info">` +
            `<span class="fav-city">${escapeHtml(data.resolvedAddress ? data.resolvedAddress.split(',')[0] : city)}</span>` +
            `<span class="fav-temp">${Math.round(cur.temp)}${tempUnit()}</span>` +
            `</div>` +
            `<span class="fav-condition">${shorten(cur.conditions)}</span>`;

        card.addEventListener('click', (e) => {
            if (e.target.classList.contains('fav-remove')) {
                removeFavorite(city);
                loadFavorites();
                return;
            }
            locationInput.value = city;
            loadWeather(city);
        });

        frag.appendChild(card);
    }

    // Add "add" button
    const addCard = document.createElement('div');
    addCard.className = 'fav-card fav-add-card';
    addCard.innerHTML = `<span class="fav-add-icon">+</span><span class="fav-add-text">Add Current</span>`;
    addCard.addEventListener('click', () => {
        if (currentLocation) {
            const resolved = document.getElementById('resolved-address').textContent;
            if (saveFavorite(resolved || currentLocation)) {
                loadFavorites();
            }
        }
    });
    frag.appendChild(addCard);

    favsGrid.replaceChildren(frag);
}

/* ---------- Keyboard Nav ---------- */
function onInputKeydown(e) {
    const items = suggestionsEl.querySelectorAll('.suggestion-item');
    if (!items.length || suggestionsEl.classList.contains('hidden')) return;

    if (e.key === 'ArrowDown') {
        e.preventDefault();
        activeIndex = (activeIndex + 1) % items.length;
        highlightItem(items);
    } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        activeIndex = (activeIndex - 1 + items.length) % items.length;
        highlightItem(items);
    } else if (e.key === 'Enter' && activeIndex >= 0) {
        e.preventDefault();
        items[activeIndex].click();
    } else if (e.key === 'Escape') {
        hideSuggestions();
    }
}

function highlightItem(items) {
    items.forEach((item, i) => item.classList.toggle('active', i === activeIndex));
}

/* ---------- Helpers ---------- */
function extractName(place) {
    const addr = place.address || {};
    return addr.city || addr.town || addr.village || addr.county || place.display_name.split(',')[0] || '';
}

function extractDetail(place) {
    const addr = place.address || {};
    const parts = [];
    if (addr.state) parts.push(addr.state);
    if (addr.country) parts.push(addr.country);
    return parts.join(', ') || place.display_name || '';
}

function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

/* ---------- Load Weather ---------- */
async function loadWeather(location) {
    hideError();
    showLoading();

    try {
        const data = await fetchWeather(location);
        currentLocation = location;
        const resolved = data.resolvedAddress || location;
        locationInput.value = resolved;
        saveRecentSearch(resolved);
        renderWeather(data);
    } catch (err) {
        showError(err.message || 'Something went wrong. Please try again.');
    } finally {
        hideLoading();
    }
}

/* ---------- Geolocation ---------- */
function tryGeolocation() {
    if (!navigator.geolocation) return;

    navigator.geolocation.getCurrentPosition(
        (position) => {
            const { latitude, longitude } = position.coords;
            loadWeather(`${latitude.toFixed(4)},${longitude.toFixed(4)}`);
        },
        (err) => {
            console.log('Geolocation not available:', err.message);
            locationInput.focus();
        },
        { enableHighAccuracy: false, timeout: 8000, maximumAge: 300000 }
    );
}
