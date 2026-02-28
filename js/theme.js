/* ============================
   theme.js — Ambient Background
   Dynamic theme based on weather.
   ============================ */

function updateAmbient(iconCode) {
    const themes = {
        'clear-day': { a1: 'oklch(0.18 0.08 55)', a2: 'oklch(0.14 0.06 35)', a3: 'oklch(0.12 0.04 40)', accent: 'oklch(0.78 0.14 70)' },
        'clear-night': { a1: 'oklch(0.12 0.04 270)', a2: 'oklch(0.10 0.05 290)', a3: 'oklch(0.08 0.03 260)', accent: 'oklch(0.72 0.14 250)' },
        'partly-cloudy-day': { a1: 'oklch(0.16 0.04 240)', a2: 'oklch(0.14 0.05 260)', a3: 'oklch(0.12 0.03 250)', accent: 'oklch(0.74 0.08 240)' },
        'partly-cloudy-night': { a1: 'oklch(0.11 0.03 270)', a2: 'oklch(0.09 0.04 280)', a3: 'oklch(0.08 0.02 260)', accent: 'oklch(0.70 0.12 250)' },
        'cloudy': { a1: 'oklch(0.14 0.01 260)', a2: 'oklch(0.12 0.01 260)', a3: 'oklch(0.10 0.01 260)', accent: 'oklch(0.65 0.04 250)' },
        'rain': { a1: 'oklch(0.13 0.05 240)', a2: 'oklch(0.10 0.06 250)', a3: 'oklch(0.08 0.04 245)', accent: 'oklch(0.68 0.14 240)' },
        'snow': { a1: 'oklch(0.16 0.02 250)', a2: 'oklch(0.14 0.03 260)', a3: 'oklch(0.12 0.02 255)', accent: 'oklch(0.80 0.06 250)' },
        'fog': { a1: 'oklch(0.15 0.01 260)', a2: 'oklch(0.13 0.01 260)', a3: 'oklch(0.11 0.01 260)', accent: 'oklch(0.60 0.03 250)' },
        'wind': { a1: 'oklch(0.14 0.04 220)', a2: 'oklch(0.11 0.04 230)', a3: 'oklch(0.09 0.03 225)', accent: 'oklch(0.72 0.10 220)' },
        'thunder': { a1: 'oklch(0.11 0.06 300)', a2: 'oklch(0.08 0.07 310)', a3: 'oklch(0.06 0.04 290)', accent: 'oklch(0.65 0.14 300)' },
    };

    let key = 'clear-day';
    if (iconCode) {
        if (iconCode.includes('thunder') || iconCode.includes('storm')) key = 'thunder';
        else if (iconCode.includes('snow') || iconCode.includes('sleet') || iconCode.includes('ice')) key = 'snow';
        else if (iconCode.includes('rain') || iconCode.includes('shower')) key = 'rain';
        else if (iconCode.includes('fog')) key = 'fog';
        else if (iconCode.includes('wind')) key = 'wind';
        else if (iconCode === 'cloudy' || iconCode === 'overcast') key = 'cloudy';
        else if (iconCode.includes('cloudy')) key = iconCode.includes('night') ? 'partly-cloudy-night' : 'partly-cloudy-day';
        else if (iconCode.includes('night') || iconCode.includes('clear-night')) key = 'clear-night';
        else key = 'clear-day';
    }

    const t = themes[key] || themes['clear-day'];
    const root = document.documentElement.style;
    root.setProperty('--ambient-1', t.a1);
    root.setProperty('--ambient-2', t.a2);
    root.setProperty('--ambient-3', t.a3);
    root.setProperty('--clr-accent', t.accent);
    root.setProperty('--clr-accent-glow', t.accent.replace(')', ' / 0.22)'));
}
