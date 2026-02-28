const UNITS_KEY = 'skypulse_units';

export function getUnits() {
    return localStorage.getItem(UNITS_KEY) || 'metric';
}

export function setUnits(u) {
    localStorage.setItem(UNITS_KEY, u);
}

export async function fetchWeather(location, units = 'metric') {
    const today = new Date();
    const d1 = new Date(today); d1.setDate(d1.getDate() - 1);
    const d2 = new Date(today); d2.setDate(d2.getDate() + 8);
    const date1 = d1.toISOString().split('T')[0];
    const date2 = d2.toISOString().split('T')[0];

    const params = new URLSearchParams({ location, units, date1, date2 });
    const res = await fetch(`/api/weather?${params}`);
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to fetch weather');
    return data;
}

export async function fetchGeocode(q) {
    const res = await fetch(`/api/geocode?q=${encodeURIComponent(q)}`);
    return res.json();
}
