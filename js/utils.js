/* ============================
   utils.js — Shared Helpers
   Pure functions, no DOM access.
   ============================ */

/** Format timestamp → "HH:MM" */
function formatTime(ts) {
    const d = new Date(ts);
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

/** Format API time string "HH:MM:SS" → "H:MM AM/PM" */
function formatTimeStr(timeStr) {
    if (!timeStr) return '';
    const [h, m] = timeStr.split(':');
    const hour = parseInt(h, 10);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const h12 = hour % 12 || 12;
    return `${h12}:${m} ${ampm}`;
}

/** Shorten condition labels for compact cards */
function shorten(text) {
    if (!text) return '';
    return text
        .replace('Partially cloudy', 'Pt. Cloudy')
        .replace(', Overcast', '')
        .replace(', Partially cloudy', '')
        .replace('Rain, ', '');
}

/** Get temperature unit string */
function tempUnit() { return getUnits() === 'us' ? '°F' : '°C'; }

/** Get speed unit string */
function speedUnit() { return getUnits() === 'us' ? 'mph' : 'km/h'; }
