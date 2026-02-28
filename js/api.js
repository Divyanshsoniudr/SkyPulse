/* ============================
   api.js — Weather API Client
   Calls the local proxy server
   (API key stays server-side)
   ============================ */

// Unit preference (read from localStorage, default metric)
let currentUnits = localStorage.getItem('skypulse_units') || 'metric';

function getUnits() { return currentUnits; }
function setUnits(u) { currentUnits = u; localStorage.setItem('skypulse_units', u); }

/**
 * Fetch weather data for a location via our proxy.
 * The proxy at /api/weather forwards requests to
 * Visual Crossing and keeps the API key hidden.
 *
 * @param {string} location — city name, address, or "lat,lon"
 * @returns {Promise<object>} parsed JSON response
 */
async function fetchWeather(location) {
    if (!location || !location.trim()) {
        throw new Error('Please enter a location.');
    }

    // Build date range: yesterday → today + 7 days (for hourly + daily)
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(today.getDate() - 1);
    const nextWeek = new Date(today);
    nextWeek.setDate(today.getDate() + 7);

    const formatDate = (d) => d.toISOString().split('T')[0];

    const params = new URLSearchParams({
        location: location.trim(),
        date1: formatDate(yesterday),
        date2: formatDate(nextWeek),
        units: currentUnits,
    });

    const response = await fetch(`/api/weather?${params}`);
    const data = await response.json();

    if (!response.ok) {
        const message = data.error || `Weather data unavailable (Error ${response.status}).`;
        throw new Error(message);
    }

    return data;
}
