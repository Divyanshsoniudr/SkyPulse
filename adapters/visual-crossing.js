/* ============================
   adapters/visual-crossing.js
   Visual Crossing Weather API adapter.
   Normalizes VC responses to the
   standard schema defined in base-adapter.
   ============================ */

const BaseWeatherAdapter = require('./base-adapter');

class VisualCrossingAdapter extends BaseWeatherAdapter {
    constructor(apiKey) {
        super(apiKey);
        this.baseUrl = 'https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline';
    }

    get name() { return 'visual-crossing'; }

    async getWeather(location, options = {}) {
        const { units = 'metric', date1 = '', date2 = '' } = options;

        const encodedLocation = encodeURIComponent(location);
        let apiUrl = `${this.baseUrl}/${encodedLocation}`;
        if (date1 && date2) {
            apiUrl += `/${date1}/${date2}`;
        }
        apiUrl += `?unitGroup=${units}&include=hours,current,days,alerts&key=${this.apiKey}&contentType=json`;

        const response = await fetch(apiUrl);
        const body = await response.text();

        // Validate response
        let data;
        try {
            data = JSON.parse(body);
        } catch {
            throw this.buildError(response.status, body);
        }

        if (!response.ok) {
            throw this.buildError(response.status, body);
        }

        // Visual Crossing response is already very close to our standard schema.
        // The key difference: we return it as-is since our schema was modeled on VC.
        // If we swap to another provider, THAT adapter would transform differently.
        return this.normalize(data);
    }

    /**
     * Normalize VC response to standard schema.
     * Currently near-passthrough since schema was designed around VC.
     * Other adapters would do heavier transforms here.
     */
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
                icon: this.normalizeIcon(raw.currentConditions.icon),
                sunrise: raw.currentConditions.sunrise,
                sunset: raw.currentConditions.sunset,
                uvindex: raw.currentConditions.uvindex,
            } : null,
            days: (raw.days || []).map(day => ({
                datetime: day.datetime,
                tempmax: day.tempmax,
                tempmin: day.tempmin,
                temp: day.temp,
                humidity: day.humidity,
                windspeed: day.windspeed,
                precipprob: day.precipprob,
                conditions: day.conditions,
                icon: this.normalizeIcon(day.icon),
                sunrise: day.sunrise,
                sunset: day.sunset,
                moonphase: day.moonphase,
                hours: (day.hours || []).map(h => ({
                    datetime: h.datetime,
                    temp: h.temp,
                    feelslike: h.feelslike,
                    humidity: h.humidity,
                    windspeed: h.windspeed,
                    precipprob: h.precipprob,
                    precip: h.precip,
                    conditions: h.conditions,
                    icon: this.normalizeIcon(h.icon),
                })),
            })),
        };
    }

    /**
     * Normalize VC icon codes to standard set.
     * VC icons are already clean, but this ensures consistency.
     */
    normalizeIcon(vcIcon) {
        const map = {
            'clear-day': 'clear-day',
            'clear-night': 'clear-night',
            'partly-cloudy-day': 'partly-cloudy-day',
            'partly-cloudy-night': 'partly-cloudy-night',
            'cloudy': 'cloudy',
            'rain': 'rain',
            'showers-day': 'rain',
            'showers-night': 'rain',
            'snow': 'snow',
            'sleet': 'snow',
            'hail': 'snow',
            'fog': 'fog',
            'wind': 'wind',
            'thunder': 'thunder',
            'thunder-rain': 'thunder',
            'thunder-showers-day': 'thunder',
            'thunder-showers-night': 'thunder',
        };
        return map[vcIcon] || vcIcon || 'cloudy';
    }

    buildError(status, body) {
        let msg;
        if (status === 400) {
            msg = 'Location not found. Please check the spelling or try a different city.';
        } else if (status === 401) {
            msg = 'Invalid API key. Please update your key in the .env file.';
        } else if (status === 429) {
            msg = 'Too many requests. Please wait a moment and try again.';
        } else {
            msg = (body.length > 200 ? body.slice(0, 200) : body) || `Weather API error (${status})`;
        }
        const err = new Error(msg);
        err.status = status;
        return err;
    }
}

module.exports = VisualCrossingAdapter;
