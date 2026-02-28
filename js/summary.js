/* ============================
   summary.js — Weather Summary
   Auto-generated natural language
   description of current conditions.
   ============================ */

function generateWeatherSummary(data) {
    if (!data || !data.currentConditions) return '';

    const cur = data.currentConditions;
    const tUnit = tempUnit();
    const sUnit = speedUnit();
    const parts = [];

    // Temperature feel
    const temp = Math.round(cur.temp);
    if (getUnits() === 'us') {
        if (temp >= 95) parts.push('Extremely hot');
        else if (temp >= 85) parts.push('Hot');
        else if (temp >= 75) parts.push('Warm');
        else if (temp >= 60) parts.push('Mild');
        else if (temp >= 45) parts.push('Cool');
        else if (temp >= 32) parts.push('Cold');
        else parts.push('Freezing');
    } else {
        if (temp >= 35) parts.push('Extremely hot');
        else if (temp >= 30) parts.push('Hot');
        else if (temp >= 24) parts.push('Warm');
        else if (temp >= 15) parts.push('Mild');
        else if (temp >= 7) parts.push('Cool');
        else if (temp >= 0) parts.push('Cold');
        else parts.push('Freezing');
    }

    // Conditions
    const cond = (cur.conditions || '').toLowerCase();
    if (cond.includes('clear') || cond.includes('sunny')) parts[0] += ' and sunny';
    else if (cond.includes('cloud')) parts[0] += ' with clouds';
    else if (cond.includes('rain') || cond.includes('drizzle')) parts[0] += ' with rain';
    else if (cond.includes('snow')) parts[0] += ' with snow';
    else if (cond.includes('fog') || cond.includes('mist')) parts[0] += ' and foggy';
    else if (cond.includes('thunder') || cond.includes('storm')) parts[0] += ' with thunderstorms';
    else if (cond.includes('overcast')) parts[0] += ' and overcast';

    // Wind
    const wind = Math.round(cur.windspeed || 0);
    if (wind > 0) {
        const dir = degreesToCompass(cur.winddir);
        if (wind <= 10) parts.push(`Light breeze from the ${dir}`);
        else if (wind <= 25) parts.push(`Moderate wind from the ${dir} at ${wind} ${sUnit}`);
        else if (wind <= 40) parts.push(`Strong winds from the ${dir} at ${wind} ${sUnit}`);
        else parts.push(`⚠️ Dangerous winds from the ${dir} at ${wind} ${sUnit}`);
    }

    // UV
    const uv = Math.round(cur.uvindex || 0);
    if (uv >= 8) parts.push('UV is very high — stay in shade, use sunscreen');
    else if (uv >= 6) parts.push('UV is high — sunscreen recommended');
    else if (uv >= 3) parts.push('UV is moderate — sunscreen advised for extended outdoor time');

    // Rain
    const rain = Math.round(cur.precipprob || 0);
    if (rain >= 70) parts.push('🌂 High chance of rain — bring an umbrella');
    else if (rain >= 40) parts.push('☂️ Moderate chance of rain — an umbrella might help');

    // Humidity comfort
    const hum = cur.humidity || 0;
    if (hum > 80) parts.push('Humidity is high — it will feel muggy');
    else if (hum < 25) parts.push('Air is very dry — stay hydrated');

    return parts.join('. ') + '.';
}

function degreesToCompass(deg) {
    if (deg == null) return '';
    const dirs = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
    return dirs[Math.round(deg / 22.5) % 16];
}
