/* ============================
   ui.js — DOM Rendering (Fast)
   Pure rendering logic.
   Dependencies: icons.js, theme.js,
   utils.js, summary.js, precip-chart.js
   ============================ */

/* ---------- Cached Element Refs ---------- */
const $ = (id) => document.getElementById(id);

const els = {
  welcome: $('welcome-screen'),
  weather: $('weather-content'),
  loading: $('loading-overlay'),
  errorWrap: $('error-container'),
  errorMsg: $('error-message'),
  address: $('resolved-address'),
  temp: $('current-temp'),
  unit: document.querySelector('.current-unit'),
  condition: $('current-condition'),
  feelslike: $('current-feelslike'),
  iconBox: $('current-icon-container'),
  wind: $('stat-wind-value'),
  rain: $('stat-rain-value'),
  humidity: $('stat-humidity-value'),
  pressure: $('stat-pressure-value'),
  sunrise: $('stat-sunrise-value'),
  uv: $('stat-uv-value'),
  winddir: $('stat-winddir-value'),
  visibility: $('stat-visibility-value'),
  dewpoint: $('stat-dewpoint-value'),
  moon: $('stat-moon-value'),
  timeline: $('hourly-timeline'),
  daily: $('daily-forecast'),
  ambientBg: $('ambient-bg'),
  unitLabel: $('unit-label'),
  alerts: $('alerts-container'),
  summary: $('weather-summary'),
};

let errorTimer = null;

/* ---------- Show / Hide ---------- */
function showLoading() { els.loading.classList.remove('hidden'); }
function hideLoading() { els.loading.classList.add('hidden'); }

function showError(message) {
  clearTimeout(errorTimer);
  els.errorMsg.textContent = message;
  els.errorWrap.classList.remove('hidden');
  errorTimer = setTimeout(() => els.errorWrap.classList.add('hidden'), 6000);
}

function hideError() {
  clearTimeout(errorTimer);
  els.errorWrap.classList.add('hidden');
}

/* ---------- Update Unit Label ---------- */
function updateUnitLabel() {
  if (els.unitLabel) {
    els.unitLabel.textContent = getUnits() === 'us' ? '°F' : '°C';
  }
}

/* ---------- Main Render ---------- */
function renderWeather(data) {
  els.welcome.classList.add('hidden');
  els.weather.classList.remove('hidden');

  const cur = data.currentConditions;
  const tUnit = tempUnit();
  const sUnit = speedUnit();
  const visUnit = getUnits() === 'us' ? 'mi' : 'km';

  requestAnimationFrame(() => {
    // --- Core ---
    els.address.textContent = data.resolvedAddress || data.address || '—';
    els.temp.textContent = cur ? Math.round(cur.temp) : '—';
    if (els.unit) els.unit.textContent = tUnit;
    els.condition.textContent = cur ? cur.conditions : '—';
    els.feelslike.textContent = cur ? `Feels like ${Math.round(cur.feelslike)}${tUnit}` : `Feels like —${tUnit}`;
    els.iconBox.innerHTML = cur ? getWeatherSVG(cur.icon, 120) : '';

    // --- Original Stats ---
    els.wind.textContent = cur ? `${Math.round(cur.windspeed)} ${sUnit}` : `— ${sUnit}`;
    els.rain.textContent = cur?.precipprob != null ? `${Math.round(cur.precipprob)}%` : '— %';
    els.humidity.textContent = cur ? `${Math.round(cur.humidity)}%` : '— %';
    els.pressure.textContent = cur ? `${Math.round(cur.pressure)} hPa` : '— hPa';

    // --- Sunrise / Sunset ---
    if (cur?.sunrise && cur?.sunset) {
      els.sunrise.textContent = `${formatTimeStr(cur.sunrise)} – ${formatTimeStr(cur.sunset)}`;
    } else {
      els.sunrise.textContent = '—';
    }

    // --- UV Index ---
    if (cur?.uvindex != null) {
      const uv = Math.round(cur.uvindex);
      const uvLabel = uv <= 2 ? 'Low' : uv <= 5 ? 'Moderate' : uv <= 7 ? 'High' : uv <= 10 ? 'Very High' : 'Extreme';
      els.uv.textContent = `${uv} · ${uvLabel}`;
    } else {
      els.uv.textContent = '—';
    }

    // --- Wind Direction ---
    if (cur?.winddir != null) {
      const compass = degreesToCompass(cur.winddir);
      els.winddir.textContent = `${compass} (${Math.round(cur.winddir)}°)`;
    } else {
      els.winddir.textContent = '—';
    }

    // --- Visibility ---
    if (cur?.visibility != null) {
      els.visibility.textContent = `${Math.round(cur.visibility * 10) / 10} ${visUnit}`;
    } else {
      els.visibility.textContent = '—';
    }

    // --- Dew Point ---
    if (cur?.dew != null) {
      els.dewpoint.textContent = `${Math.round(cur.dew)}${tUnit}`;
    } else {
      els.dewpoint.textContent = '—';
    }

    // --- Moon Phase ---
    if (data.days && data.days[0]?.moonphase != null) {
      const phase = data.days[0].moonphase;
      const { emoji, name } = moonPhaseInfo(phase);
      els.moon.textContent = `${emoji} ${name}`;
    } else {
      els.moon.textContent = '—';
    }

    // --- Weather Alerts ---
    renderAlerts(data.alerts);

    // --- Weather Summary ---
    const summaryText = generateWeatherSummary(data);
    if (summaryText) {
      els.summary.textContent = summaryText;
      els.summary.classList.remove('hidden');
    } else {
      els.summary.classList.add('hidden');
    }

    // --- Sub-renders ---
    updateAmbient(cur?.icon || 'clear-day');
    buildPrecipChart(data);
    buildTimeline(data);
    buildDailyForecast(data);
  });
}

/* ---------- Moon Phase Helper ---------- */
function moonPhaseInfo(phase) {
  // phase: 0 = new, 0.5 = full
  if (phase === 0) return { emoji: '🌑', name: 'New Moon' };
  if (phase < 0.25) return { emoji: '🌒', name: 'Waxing Crescent' };
  if (phase === 0.25) return { emoji: '🌓', name: 'First Quarter' };
  if (phase < 0.5) return { emoji: '🌔', name: 'Waxing Gibbous' };
  if (phase === 0.5) return { emoji: '🌕', name: 'Full Moon' };
  if (phase < 0.75) return { emoji: '🌖', name: 'Waning Gibbous' };
  if (phase === 0.75) return { emoji: '🌗', name: 'Last Quarter' };
  return { emoji: '🌘', name: 'Waning Crescent' };
}

/* ---------- Weather Alerts ---------- */
function renderAlerts(alerts) {
  if (!alerts || alerts.length === 0) {
    els.alerts.classList.add('hidden');
    els.alerts.replaceChildren();
    return;
  }

  const frag = document.createDocumentFragment();

  for (const alert of alerts) {
    const div = document.createElement('div');
    div.className = 'alert-card';

    const type = (alert.event || '').toLowerCase();
    let icon = '⚠️';
    if (type.includes('thunder') || type.includes('storm')) icon = '⛈️';
    else if (type.includes('flood')) icon = '🌊';
    else if (type.includes('wind')) icon = '💨';
    else if (type.includes('heat')) icon = '🌡️';
    else if (type.includes('cold') || type.includes('freeze') || type.includes('frost')) icon = '🥶';
    else if (type.includes('snow') || type.includes('blizzard')) icon = '❄️';
    else if (type.includes('tornado')) icon = '🌪️';
    else if (type.includes('fog')) icon = '🌫️';

    div.innerHTML =
      `<div class="alert-header">` +
      `<span class="alert-icon">${icon}</span>` +
      `<span class="alert-event">${alert.event || 'Weather Alert'}</span>` +
      `</div>` +
      `<p class="alert-desc">${alert.description ? alert.description.slice(0, 200) + (alert.description.length > 200 ? '...' : '') : ''}</p>`;

    frag.appendChild(div);
  }

  els.alerts.replaceChildren(frag);
  els.alerts.classList.remove('hidden');
}

/* ---------- Build 48h Timeline ---------- */
function buildTimeline(data) {
  const now = Date.now();
  const hours = [];

  if (data.days) {
    for (const day of data.days) {
      if (!day.hours) continue;
      for (const h of day.hours) {
        hours.push({
          ts: new Date(`${day.datetime}T${h.datetime}`).getTime(),
          temp: h.temp,
          icon: h.icon,
          conditions: h.conditions,
        });
      }
    }
  }

  hours.sort((a, b) => a.ts - b.ts);

  let nowIdx = 0;
  let minDelta = Infinity;
  for (let i = 0; i < hours.length; i++) {
    const d = Math.abs(hours[i].ts - now);
    if (d < minDelta) { minDelta = d; nowIdx = i; }
  }

  const start = Math.max(0, nowIdx - 24);
  const end = Math.min(hours.length, nowIdx + 25);
  const window = hours.slice(start, end);

  const frag = document.createDocumentFragment();
  const nowFloor = nowIdx - start;

  for (let i = 0; i < window.length; i++) {
    const h = window[i];
    const isNow = i === nowFloor;
    const isPast = h.ts < now && !isNow;

    const card = document.createElement('div');
    card.className = 'hour-card' + (isNow ? ' is-now' : '') + (isPast ? ' is-past' : '');

    card.innerHTML =
      `<span class="hour-time">${isNow ? 'Now' : formatTime(h.ts)}</span>` +
      `<div class="hour-icon">${getWeatherSVG(h.icon, 26)}</div>` +
      `<span class="hour-temp">${Math.round(h.temp)}°</span>` +
      `<span class="hour-condition">${shorten(h.conditions)}</span>`;

    frag.appendChild(card);
  }

  els.timeline.replaceChildren(frag);
  staggerReveal(els.timeline, '.hour-card', 25);

  requestAnimationFrame(() => {
    const nowCard = els.timeline.querySelector('.is-now');
    if (nowCard) nowCard.scrollIntoView({ inline: 'center', behavior: 'smooth', block: 'nearest' });
  });
}

/* ---------- Build 7-Day Forecast ---------- */
function buildDailyForecast(data) {
  if (!data.days || data.days.length < 2) {
    els.daily.replaceChildren();
    return;
  }

  const frag = document.createDocumentFragment();
  const today = new Date().toISOString().split('T')[0];
  const sUnit = speedUnit();

  const days = data.days.filter(d => d.datetime >= today).slice(0, 7);

  for (let i = 0; i < days.length; i++) {
    const d = days[i];
    const date = new Date(d.datetime + 'T00:00:00');
    const dayName = i === 0 ? 'Today' : date.toLocaleDateString('en', { weekday: 'short' });
    const dateStr = date.toLocaleDateString('en', { month: 'short', day: 'numeric' });

    const card = document.createElement('div');
    card.className = 'day-card';

    card.innerHTML =
      `<span class="day-name">${dayName}</span>` +
      `<span class="day-date">${dateStr}</span>` +
      `<div class="day-icon">${getWeatherSVG(d.icon, 32)}</div>` +
      `<div class="day-temps">` +
      `<span class="day-high">${Math.round(d.tempmax)}°</span>` +
      `<span class="day-low">${Math.round(d.tempmin)}°</span>` +
      `</div>` +
      `<span class="day-condition">${shorten(d.conditions)}</span>` +
      `<div class="day-detail">` +
      `<span>💧 ${Math.round(d.precipprob || 0)}%</span>` +
      `<span>💨 ${Math.round(d.windspeed)} ${sUnit}</span>` +
      `</div>`;

    frag.appendChild(card);
  }

  els.daily.replaceChildren(frag);
  staggerReveal(els.daily, '.day-card', 60);
}

/* ---------- Stagger Reveal ---------- */
function staggerReveal(container, selector, delayMs) {
  requestAnimationFrame(() => {
    let delay = 0;
    container.querySelectorAll(selector).forEach(el => {
      setTimeout(() => el.classList.add('visible'), delay);
      delay += delayMs;
    });
  });
}
