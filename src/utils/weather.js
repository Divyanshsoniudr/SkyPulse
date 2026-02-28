export function formatTime(ts) {
    const d = new Date(ts);
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

export function formatTimeStr(timeStr) {
    if (!timeStr) return '';
    const [h, m] = timeStr.split(':');
    const hour = parseInt(h, 10);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    return `${hour % 12 || 12}:${m} ${ampm}`;
}

export function degreesToCompass(deg) {
    if (deg == null) return '';
    const dirs = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
    return dirs[Math.round(deg / 22.5) % 16];
}

export function moonPhaseInfo(phase) {
    if (phase === 0) return { emoji: '🌑', name: 'New Moon' };
    if (phase < 0.25) return { emoji: '🌒', name: 'Waxing Crescent' };
    if (phase === 0.25) return { emoji: '🌓', name: 'First Quarter' };
    if (phase < 0.5) return { emoji: '🌔', name: 'Waxing Gibbous' };
    if (phase === 0.5) return { emoji: '🌕', name: 'Full Moon' };
    if (phase < 0.75) return { emoji: '🌖', name: 'Waning Gibbous' };
    if (phase === 0.75) return { emoji: '🌗', name: 'Last Quarter' };
    return { emoji: '🌘', name: 'Waning Crescent' };
}

export function uvLabel(uv) {
    if (uv <= 2) return 'Low';
    if (uv <= 5) return 'Moderate';
    if (uv <= 7) return 'High';
    if (uv <= 10) return 'Very High';
    return 'Extreme';
}

export function shorten(text) {
    if (!text) return '';
    return text.replace('Partially cloudy', 'Pt. Cloudy').replace(', Overcast', '').replace(', Partially cloudy', '');
}

export function generateSummary(data, units) {
    if (!data?.currentConditions) return '';
    const cur = data.currentConditions;
    const parts = [];
    const temp = Math.round(cur.temp);
    const isUS = units === 'us';

    // Temperature
    if (isUS ? temp >= 85 : temp >= 30) parts.push('Hot');
    else if (isUS ? temp >= 60 : temp >= 15) parts.push('Mild');
    else if (isUS ? temp >= 32 : temp >= 0) parts.push('Cold');
    else parts.push('Freezing');

    const cond = (cur.conditions || '').toLowerCase();
    if (cond.includes('clear') || cond.includes('sunny')) parts[0] += ' and sunny';
    else if (cond.includes('rain')) parts[0] += ' with rain';
    else if (cond.includes('cloud')) parts[0] += ' with clouds';
    else if (cond.includes('snow')) parts[0] += ' with snow';
    else if (cond.includes('thunder')) parts[0] += ' with thunderstorms';

    const wind = Math.round(cur.windspeed || 0);
    if (wind > 0) {
        const dir = degreesToCompass(cur.winddir);
        if (wind <= 15) parts.push(`Light breeze from the ${dir}`);
        else if (wind <= 30) parts.push(`Moderate wind from the ${dir}`);
        else parts.push(`Strong winds from the ${dir}`);
    }

    const uv = Math.round(cur.uvindex || 0);
    if (uv >= 6) parts.push('UV is high — sunscreen recommended');
    else if (uv >= 3) parts.push('UV is moderate');

    const rain = Math.round(cur.precipprob || 0);
    if (rain >= 60) parts.push('🌂 Bring an umbrella');

    return parts.join('. ') + '.';
}
