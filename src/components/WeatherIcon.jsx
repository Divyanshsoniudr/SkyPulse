export default function WeatherIcon({ icon, size = 28 }) {
  const s = size;
  const icons = {
    "clear-day": `<svg viewBox="0 0 64 64" width="${s}" height="${s}" fill="none"><defs><radialGradient id="sg" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#fbbf24"/><stop offset="100%" stop-color="#f59e0b"/></radialGradient><filter id="sgl"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><circle cx="32" cy="32" r="10" fill="url(#sg)" filter="url(#sgl)" opacity="0.95"/><g stroke="#fbbf24" stroke-width="2" stroke-linecap="round" class="animate-[spin_25s_linear_infinite]"><line x1="32" y1="5" x2="32" y2="14" opacity="0.6"/><line x1="32" y1="50" x2="32" y2="59" opacity="0.6"/><line x1="5" y1="32" x2="14" y2="32" opacity="0.6"/><line x1="50" y1="32" x2="59" y2="32" opacity="0.6"/></g></svg>`,
    "clear-night": `<svg viewBox="0 0 64 64" width="${s}" height="${s}" fill="none"><path d="M38 10a22 22 0 1 0 16 38A24 24 0 0 1 38 10z" fill="#94a3b8" opacity="0.9"/><circle cx="18" cy="14" r="1" fill="#e2e8f0" opacity="0.7" class="animate-pulse"/><circle cx="50" cy="18" r="1.2" fill="#e2e8f0" opacity="0.5" class="animate-pulse [animation-delay:0.5s]"/></svg>`,
    "partly-cloudy-day": `<svg viewBox="0 0 64 64" width="${s}" height="${s}" fill="none"><circle cx="22" cy="20" r="9" fill="#fbbf24" opacity="0.8"/><path d="M50 46H20a12 12 0 0 1-2-23.8A15 15 0 0 1 47 30 9 9 0 0 1 50 46z" fill="#cbd5e1" opacity="0.85"/></svg>`,
    "partly-cloudy-night": `<svg viewBox="0 0 64 64" width="${s}" height="${s}" fill="none"><path d="M24 8a14 14 0 0 0 10 24" stroke="#94a3b8" stroke-width="1.5" fill="none" opacity="0.5"/><path d="M50 46H20a12 12 0 0 1-2-23.8A15 15 0 0 1 47 30 9 9 0 0 1 50 46z" fill="#64748b" opacity="0.8"/></svg>`,
    cloudy: `<svg viewBox="0 0 64 64" width="${s}" height="${s}" fill="none"><path d="M50 40H18a11 11 0 0 1-1.5-21.9A14 14 0 0 1 46 26 9 9 0 0 1 50 40z" fill="#94a3b8" opacity="0.85"/><path d="M42 50H14a9 9 0 0 1 0-18h2" fill="#64748b" opacity="0.45"/></svg>`,
    rain: `<svg viewBox="0 0 64 64" width="${s}" height="${s}" fill="none"><path d="M48 28H18a10 10 0 0 1-2-19.9A13 13 0 0 1 45 16 8 8 0 0 1 48 28z" fill="#64748b" opacity="0.85"/><line x1="20" y1="34" x2="17" y2="50" stroke="#38bdf8" stroke-width="2" stroke-linecap="round" class="animate-[rain_1.1s_ease-in_infinite]"/><line x1="32" y1="32" x2="29" y2="52" stroke="#38bdf8" stroke-width="2" stroke-linecap="round" class="animate-[rain_1.1s_ease-in_infinite_0.3s]"/><line x1="44" y1="34" x2="41" y2="50" stroke="#38bdf8" stroke-width="1.5" stroke-linecap="round" class="animate-[rain_1.1s_ease-in_infinite_0.6s]"/></svg>`,
    snow: `<svg viewBox="0 0 64 64" width="${s}" height="${s}" fill="none"><path d="M48 28H18a10 10 0 0 1-2-19.9A13 13 0 0 1 45 16 8 8 0 0 1 48 28z" fill="#94a3b8" opacity="0.8"/><circle cx="22" cy="40" r="2.5" fill="#e2e8f0" opacity="0.85" class="animate-bounce [animation-duration:2s]"/><circle cx="34" cy="44" r="3" fill="#e2e8f0" opacity="0.7" class="animate-bounce [animation-duration:2s] [animation-delay:0.4s]"/><circle cx="44" cy="40" r="2" fill="#e2e8f0" opacity="0.8" class="animate-bounce [animation-duration:2s] [animation-delay:0.8s]"/></svg>`,
    fog: `<svg viewBox="0 0 64 64" width="${s}" height="${s}" fill="none"><line x1="10" y1="24" x2="54" y2="24" stroke="#94a3b8" stroke-width="3" stroke-linecap="round" opacity="0.3"/><line x1="8" y1="34" x2="56" y2="34" stroke="#94a3b8" stroke-width="4" stroke-linecap="round" opacity="0.5"/><line x1="12" y1="44" x2="52" y2="44" stroke="#94a3b8" stroke-width="3" stroke-linecap="round" opacity="0.3"/></svg>`,
    wind: `<svg viewBox="0 0 64 64" width="${s}" height="${s}" fill="none"><path d="M6 20h32a6 6 0 1 0-4-10" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round" opacity="0.85"/><path d="M10 32h36a5 5 0 1 1-3 9" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round" opacity="0.65"/><path d="M14 44h24a4 4 0 1 0-3-7" stroke="#38bdf8" stroke-width="2" stroke-linecap="round" opacity="0.45"/></svg>`,
    thunder: `<svg viewBox="0 0 64 64" width="${s}" height="${s}" fill="none"><path d="M48 26H18a10 10 0 0 1-2-19.9A13 13 0 0 1 45 14 8 8 0 0 1 48 26z" fill="#475569" opacity="0.9"/><polygon points="32,28 25,42 30,42 24,58 42,36 36,36 40,28" fill="#facc15" opacity="0.95" class="animate-pulse"/></svg>`,
  };

  const fallback = {
    "showers-day": "rain",
    "showers-night": "rain",
    "thunder-rain": "thunder",
    "thunder-showers-day": "thunder",
    "thunder-showers-night": "thunder",
    hail: "snow",
    sleet: "snow",
  };
  let key = icon || "clear-day";
  if (!icons[key]) key = fallback[key] || "cloudy";
  const svg = icons[key] || icons["cloudy"];

  return (
    <div className="w-full h-full" dangerouslySetInnerHTML={{ __html: svg }} />
  );
}
