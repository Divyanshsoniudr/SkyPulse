import { BaseWeatherAdapter } from './base-adapter.js';

export class VisualCrossingAdapter extends BaseWeatherAdapter {
    constructor(apiKey) {
        super(apiKey);
        this.baseUrl = 'https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline';
    }

    get name() { return 'visual-crossing'; }

    async getWeather(location, options = {}) {
        const { units = 'metric', date1 = '', date2 = '' } = options;
        const encoded = encodeURIComponent(location);
        let url = `${this.baseUrl}/${encoded}`;
        if (date1 && date2) url += `/${date1}/${date2}`;
        url += `?unitGroup=${units}&include=hours,current,days,alerts&key=${this.apiKey}&contentType=json`;

        const response = await fetch(url);
        const body = await response.text();
        let data;
        try { data = JSON.parse(body); } catch { throw this.buildError(response.status, body); }
        if (!response.ok) throw this.buildError(response.status, body);
        return this.normalize(data);
    }

    normalize(raw) {
        return {
            resolvedAddress: raw.resolvedAddress || raw.address || '',
            alerts: raw.alerts || [],
            currentConditions: raw.currentConditions ? {
                temp: raw.currentConditions.temp,
                feelslike: raw.currentConditions.feelslike,
                humidity: raw.currentConditions.humidity,
                windspeed: raw.currentConditions.windspeed,
                winddir: raw.currentConditions.winddir,
                pressure: raw.currentConditions.pressure,
                precipprob: raw.currentConditions.precipprob,
                precip: raw.currentConditions.precip,
                visibility: raw.currentConditions.visibility,
                dew: raw.currentConditions.dew,
                conditions: raw.currentConditions.conditions,
                icon: raw.currentConditions.icon,
                sunrise: raw.currentConditions.sunrise,
                sunset: raw.currentConditions.sunset,
                uvindex: raw.currentConditions.uvindex,
            } : null,
            days: (raw.days || []).map(day => ({
                datetime: day.datetime,
                tempmax: day.tempmax, tempmin: day.tempmin, temp: day.temp,
                humidity: day.humidity, windspeed: day.windspeed,
                precipprob: day.precipprob, conditions: day.conditions,
                icon: day.icon, sunrise: day.sunrise, sunset: day.sunset,
                moonphase: day.moonphase,
                hours: (day.hours || []).map(h => ({
                    datetime: h.datetime, temp: h.temp, feelslike: h.feelslike,
                    humidity: h.humidity, windspeed: h.windspeed,
                    precipprob: h.precipprob, precip: h.precip,
                    conditions: h.conditions, icon: h.icon,
                })),
            })),
        };
    }

    buildError(status, body) {
        const msg = status === 400 ? 'Location not found.'
            : status === 401 ? 'Invalid API key.'
                : status === 429 ? 'Too many requests. Wait and retry.'
                    : (body?.slice?.(0, 200) || `Weather API error (${status})`);
        const err = new Error(msg);
        err.status = status;
        return err;
    }
}
