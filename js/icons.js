/* ============================
   icons.js — Premium Weather SVGs
   Multi-layered, animated, with
   gradient fills and glow effects.
   ============================ */

function getWeatherSVG(iconCode, size) {
    const s = size || 28;

    const svgs = {

        /* ---- Clear Day (Sun with pulsing glow + rotating rays) ---- */
        'clear-day': `<svg viewBox="0 0 64 64" width="${s}" height="${s}" fill="none">
      <defs>
        <radialGradient id="sg" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="oklch(0.90 0.18 70)"/>
          <stop offset="100%" stop-color="oklch(0.75 0.16 55)"/>
        </radialGradient>
        <filter id="sgl">
          <feGaussianBlur stdDeviation="3" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>
      <circle cx="32" cy="32" r="10" fill="url(#sg)" filter="url(#sgl)" opacity="0.95"/>
      <circle cx="32" cy="32" r="14" fill="none" stroke="oklch(0.85 0.14 65)" stroke-width="0.5" opacity="0.25" class="icon-sun-pulse"/>
      <g stroke="oklch(0.82 0.16 70)" stroke-width="2" stroke-linecap="round" class="icon-sun">
        <line x1="32" y1="5" x2="32" y2="14" opacity="0.6"/>
        <line x1="32" y1="50" x2="32" y2="59" opacity="0.6"/>
        <line x1="5" y1="32" x2="14" y2="32" opacity="0.6"/>
        <line x1="50" y1="32" x2="59" y2="32" opacity="0.6"/>
        <line x1="12.6" y1="12.6" x2="18.7" y2="18.7" opacity="0.4"/>
        <line x1="45.3" y1="45.3" x2="51.4" y2="51.4" opacity="0.4"/>
        <line x1="12.6" y1="51.4" x2="18.7" y2="45.3" opacity="0.4"/>
        <line x1="45.3" y1="18.7" x2="51.4" y2="12.6" opacity="0.4"/>
      </g>
    </svg>`,

        /* ---- Clear Night (Crescent with stars) ---- */
        'clear-night': `<svg viewBox="0 0 64 64" width="${s}" height="${s}" fill="none">
      <defs>
        <radialGradient id="mg" cx="30%" cy="30%" r="60%">
          <stop offset="0%" stop-color="oklch(0.92 0.04 250)"/>
          <stop offset="100%" stop-color="oklch(0.75 0.06 260)"/>
        </radialGradient>
        <filter id="mgl">
          <feGaussianBlur stdDeviation="2" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>
      <path d="M38 10a22 22 0 1 0 16 38A24 24 0 0 1 38 10z" fill="url(#mg)" filter="url(#mgl)" opacity="0.9"/>
      <circle cx="18" cy="14" r="1" fill="oklch(0.90 0.04 250)" opacity="0.7" class="icon-star-twinkle"/>
      <circle cx="50" cy="18" r="1.2" fill="oklch(0.90 0.04 250)" opacity="0.5" class="icon-star-twinkle" style="animation-delay:0.5s"/>
      <circle cx="12" cy="38" r="0.8" fill="oklch(0.90 0.04 250)" opacity="0.6" class="icon-star-twinkle" style="animation-delay:1s"/>
      <circle cx="46" cy="42" r="0.9" fill="oklch(0.90 0.04 250)" opacity="0.4" class="icon-star-twinkle" style="animation-delay:1.5s"/>
      <circle cx="28" cy="8" r="0.7" fill="oklch(0.90 0.04 250)" opacity="0.5" class="icon-star-twinkle" style="animation-delay:0.8s"/>
    </svg>`,

        /* ---- Partly Cloudy Day (Sun behind layered cloud) ---- */
        'partly-cloudy-day': `<svg viewBox="0 0 64 64" width="${s}" height="${s}" fill="none">
      <defs>
        <radialGradient id="psg" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="oklch(0.90 0.18 70)"/>
          <stop offset="100%" stop-color="oklch(0.75 0.14 55)"/>
        </radialGradient>
        <linearGradient id="pcg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="oklch(0.88 0.02 250)"/>
          <stop offset="100%" stop-color="oklch(0.72 0.03 255)"/>
        </linearGradient>
      </defs>
      <circle cx="22" cy="20" r="9" fill="url(#psg)" opacity="0.8"/>
      <g stroke="oklch(0.82 0.16 70)" stroke-width="1.5" stroke-linecap="round" opacity="0.3" class="icon-sun">
        <line x1="22" y1="4" x2="22" y2="9"/>
        <line x1="7" y1="20" x2="11" y2="20"/>
        <line x1="33" y1="20" x2="37" y2="20"/>
        <line x1="10" y1="8" x2="14" y2="12"/>
        <line x1="30" y1="8" x2="34" y2="12"/>
      </g>
      <path d="M50 46H20a12 12 0 0 1-2-23.8A15 15 0 0 1 47 30 9 9 0 0 1 50 46z" fill="url(#pcg)" opacity="0.85" class="icon-cloud-drift"/>
      <path d="M50 46H20a12 12 0 0 1-2-23.8A15 15 0 0 1 47 30 9 9 0 0 1 50 46z" fill="none" stroke="oklch(0.95 0.01 250)" stroke-width="0.5" opacity="0.3"/>
    </svg>`,

        /* ---- Partly Cloudy Night (Moon behind cloud) ---- */
        'partly-cloudy-night': `<svg viewBox="0 0 64 64" width="${s}" height="${s}" fill="none">
      <defs>
        <linearGradient id="ncg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="oklch(0.78 0.03 260)"/>
          <stop offset="100%" stop-color="oklch(0.60 0.04 265)"/>
        </linearGradient>
      </defs>
      <path d="M24 8a14 14 0 0 0 10 24" stroke="oklch(0.82 0.05 250)" stroke-width="1.5" fill="none" opacity="0.5"/>
      <circle cx="20" cy="16" r="6" fill="oklch(0.85 0.04 250)" opacity="0.35"/>
      <path d="M50 46H20a12 12 0 0 1-2-23.8A15 15 0 0 1 47 30 9 9 0 0 1 50 46z" fill="url(#ncg)" opacity="0.8" class="icon-cloud-drift"/>
      <circle cx="14" cy="10" r="0.8" fill="oklch(0.90 0.04 250)" opacity="0.6" class="icon-star-twinkle"/>
      <circle cx="50" cy="14" r="0.6" fill="oklch(0.90 0.04 250)" opacity="0.4" class="icon-star-twinkle" style="animation-delay:0.7s"/>
    </svg>`,

        /* ---- Cloudy (Stacked layered clouds with depth) ---- */
        'cloudy': `<svg viewBox="0 0 64 64" width="${s}" height="${s}" fill="none">
      <defs>
        <linearGradient id="cg1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="oklch(0.70 0.02 255)"/>
          <stop offset="100%" stop-color="oklch(0.55 0.03 260)"/>
        </linearGradient>
        <linearGradient id="cg2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="oklch(0.60 0.02 255)"/>
          <stop offset="100%" stop-color="oklch(0.45 0.03 260)"/>
        </linearGradient>
      </defs>
      <path d="M42 50H14a9 9 0 0 1 0-18h2a10 10 0 0 1 18-4h1a7 7 0 0 1 7 7v1a7 7 0 0 1-0 14z" fill="url(#cg2)" opacity="0.5" class="icon-cloud-drift" style="animation-delay:0.5s"/>
      <path d="M50 40H18a11 11 0 0 1-1.5-21.9A14 14 0 0 1 46 26 9 9 0 0 1 50 40z" fill="url(#cg1)" opacity="0.85" class="icon-cloud-drift"/>
      <path d="M50 40H18" stroke="oklch(0.80 0.01 250)" stroke-width="0.3" opacity="0.2"/>
    </svg>`,

        /* ---- Rain (Cloud with animated streaks + splashes) ---- */
        'rain': `<svg viewBox="0 0 64 64" width="${s}" height="${s}" fill="none">
      <defs>
        <linearGradient id="rcg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="oklch(0.58 0.05 250)"/>
          <stop offset="100%" stop-color="oklch(0.42 0.06 255)"/>
        </linearGradient>
        <linearGradient id="rdg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="oklch(0.72 0.16 240)"/>
          <stop offset="100%" stop-color="oklch(0.55 0.12 245)" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <path d="M48 28H18a10 10 0 0 1-2-19.9A13 13 0 0 1 45 16 8 8 0 0 1 48 28z" fill="url(#rcg)" opacity="0.85"/>
      <line x1="20" y1="34" x2="17" y2="50" stroke="url(#rdg)" stroke-width="2" stroke-linecap="round" class="icon-rain-drop"/>
      <line x1="28" y1="32" x2="25" y2="52" stroke="url(#rdg)" stroke-width="2" stroke-linecap="round" class="icon-rain-drop" style="animation-delay:0.2s"/>
      <line x1="36" y1="34" x2="33" y2="50" stroke="url(#rdg)" stroke-width="2" stroke-linecap="round" class="icon-rain-drop" style="animation-delay:0.4s"/>
      <line x1="44" y1="33" x2="41" y2="49" stroke="url(#rdg)" stroke-width="1.5" stroke-linecap="round" class="icon-rain-drop" style="animation-delay:0.6s"/>
      <circle cx="17" cy="52" r="1" fill="oklch(0.68 0.14 240)" opacity="0" class="icon-rain-splash"/>
      <circle cx="33" cy="52" r="1" fill="oklch(0.68 0.14 240)" opacity="0" class="icon-rain-splash" style="animation-delay:0.4s"/>
    </svg>`,

        /* ---- Snow (Cloud with floating crystalline dots) ---- */
        'snow': `<svg viewBox="0 0 64 64" width="${s}" height="${s}" fill="none">
      <defs>
        <linearGradient id="scg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="oklch(0.68 0.02 255)"/>
          <stop offset="100%" stop-color="oklch(0.55 0.03 260)"/>
        </linearGradient>
        <filter id="sfl">
          <feGaussianBlur stdDeviation="0.8" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>
      <path d="M48 28H18a10 10 0 0 1-2-19.9A13 13 0 0 1 45 16 8 8 0 0 1 48 28z" fill="url(#scg)" opacity="0.8"/>
      <circle cx="20" cy="38" r="2.5" fill="oklch(0.92 0.03 250)" filter="url(#sfl)" opacity="0.85" class="icon-snow-float"/>
      <circle cx="32" cy="42" r="3" fill="oklch(0.92 0.03 250)" filter="url(#sfl)" opacity="0.7" class="icon-snow-float" style="animation-delay:0.3s"/>
      <circle cx="44" cy="38" r="2" fill="oklch(0.92 0.03 250)" filter="url(#sfl)" opacity="0.8" class="icon-snow-float" style="animation-delay:0.6s"/>
      <circle cx="26" cy="50" r="1.8" fill="oklch(0.92 0.03 250)" filter="url(#sfl)" opacity="0.6" class="icon-snow-float" style="animation-delay:0.9s"/>
      <circle cx="38" cy="52" r="2.2" fill="oklch(0.92 0.03 250)" filter="url(#sfl)" opacity="0.5" class="icon-snow-float" style="animation-delay:1.2s"/>
    </svg>`,

        /* ---- Fog (Layered horizontal streaks with depth) ---- */
        'fog': `<svg viewBox="0 0 64 64" width="${s}" height="${s}" fill="none">
      <defs>
        <linearGradient id="fgg" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="oklch(0.65 0.02 255)" stop-opacity="0"/>
          <stop offset="30%" stop-color="oklch(0.65 0.02 255)"/>
          <stop offset="70%" stop-color="oklch(0.65 0.02 255)"/>
          <stop offset="100%" stop-color="oklch(0.65 0.02 255)" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <line x1="6" y1="18" x2="58" y2="18" stroke="url(#fgg)" stroke-width="3" stroke-linecap="round" opacity="0.25" class="icon-fog-drift"/>
      <line x1="10" y1="26" x2="54" y2="26" stroke="url(#fgg)" stroke-width="3.5" stroke-linecap="round" opacity="0.45" class="icon-fog-drift" style="animation-delay:0.3s"/>
      <line x1="8" y1="34" x2="56" y2="34" stroke="url(#fgg)" stroke-width="4" stroke-linecap="round" opacity="0.6" class="icon-fog-drift" style="animation-delay:0.6s"/>
      <line x1="12" y1="42" x2="52" y2="42" stroke="url(#fgg)" stroke-width="3.5" stroke-linecap="round" opacity="0.45" class="icon-fog-drift" style="animation-delay:0.9s"/>
      <line x1="16" y1="50" x2="48" y2="50" stroke="url(#fgg)" stroke-width="3" stroke-linecap="round" opacity="0.25" class="icon-fog-drift" style="animation-delay:1.2s"/>
    </svg>`,

        /* ---- Wind (Flowing curves with speed lines) ---- */
        'wind': `<svg viewBox="0 0 64 64" width="${s}" height="${s}" fill="none">
      <defs>
        <linearGradient id="wg" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="oklch(0.72 0.10 220)" stop-opacity="0"/>
          <stop offset="50%" stop-color="oklch(0.72 0.10 220)"/>
          <stop offset="100%" stop-color="oklch(0.72 0.10 220)" stop-opacity="0.3"/>
        </linearGradient>
      </defs>
      <path d="M6 20h32a6 6 0 1 0-4-10" stroke="url(#wg)" stroke-width="2.5" stroke-linecap="round" opacity="0.85" class="icon-wind-flow"/>
      <path d="M10 32h36a5 5 0 1 1-3 9" stroke="url(#wg)" stroke-width="2.5" stroke-linecap="round" opacity="0.65" class="icon-wind-flow" style="animation-delay:0.3s"/>
      <path d="M14 44h24a4 4 0 1 0-3-7" stroke="url(#wg)" stroke-width="2" stroke-linecap="round" opacity="0.45" class="icon-wind-flow" style="animation-delay:0.6s"/>
      <line x1="8" y1="52" x2="28" y2="52" stroke="oklch(0.72 0.10 220)" stroke-width="1" stroke-linecap="round" opacity="0.2" stroke-dasharray="3 5"/>
    </svg>`,

        /* ---- Thunder (Dark cloud with electric bolt + flash) ---- */
        'thunder': `<svg viewBox="0 0 64 64" width="${s}" height="${s}" fill="none">
      <defs>
        <linearGradient id="tcg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="oklch(0.40 0.04 275)"/>
          <stop offset="100%" stop-color="oklch(0.25 0.06 280)"/>
        </linearGradient>
        <filter id="bfl">
          <feGaussianBlur stdDeviation="2" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>
      <path d="M48 26H18a10 10 0 0 1-2-19.9A13 13 0 0 1 45 14 8 8 0 0 1 48 26z" fill="url(#tcg)" opacity="0.9"/>
      <polygon points="32,28 25,42 30,42 24,58 42,36 36,36 40,28" fill="oklch(0.90 0.18 85)" filter="url(#bfl)" opacity="0.95" class="icon-bolt-flash"/>
      <line x1="20" y1="54" x2="18" y2="60" stroke="oklch(0.65 0.14 240)" stroke-width="1.5" stroke-linecap="round" opacity="0.4" class="icon-rain-drop"/>
      <line x1="44" y1="52" x2="42" y2="60" stroke="oklch(0.65 0.14 240)" stroke-width="1.5" stroke-linecap="round" opacity="0.3" class="icon-rain-drop" style="animation-delay:0.4s"/>
    </svg>`,
    };

    const fallback = {
        'showers-day': 'rain', 'showers-night': 'rain',
        'thunder-rain': 'thunder', 'thunder-showers-day': 'thunder', 'thunder-showers-night': 'thunder',
        'hail': 'snow', 'sleet': 'snow', 'freezingrain': 'rain',
    };

    let key = iconCode || 'clear-day';
    if (!svgs[key]) key = fallback[key] || 'cloudy';
    return svgs[key] || svgs['cloudy'];
}
