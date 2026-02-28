/* ============================
   adapters/base-adapter.js
   Weather provider interface.
   All adapters must normalize data
   to this standard schema.
   ============================ */

/**
 * Standard weather response schema.
 * All adapters MUST return data in this shape.
 *
 * {
 *   resolvedAddress: string,
 *   currentConditions: {
 *     temp: number,
 *     feelslike: number,
 *     humidity: number,
 *     windspeed: number,
 *     pressure: number,
 *     precipprob: number,
 *     conditions: string,
 *     icon: string,       // normalized: 'clear-day', 'rain', 'snow', etc.
 *     sunrise: string,    // "HH:MM:SS"
 *     sunset: string,     // "HH:MM:SS"
 *     uvindex: number,
 *   },
 *   days: [{
 *     datetime: string,   // "YYYY-MM-DD"
 *     tempmax: number,
 *     tempmin: number,
 *     temp: number,
 *     humidity: number,
 *     windspeed: number,
 *     precipprob: number,
 *     conditions: string,
 *     icon: string,
 *     sunrise: string,
 *     sunset: string,
 *     hours: [{
 *       datetime: string, // "HH:MM:SS"
 *       temp: number,
 *       feelslike: number,
 *       humidity: number,
 *       windspeed: number,
 *       precipprob: number,
 *       conditions: string,
 *       icon: string,
 *     }]
 *   }]
 * }
 */

class BaseWeatherAdapter {
    constructor(apiKey) {
        if (!apiKey) throw new Error('API key required');
        this.apiKey = apiKey;
    }

    /**
     * Fetch weather data for a location.
     * @param {string} location - city name, lat/lon, or address
     * @param {object} options - { units: 'metric'|'us'|'uk', date1, date2 }
     * @returns {Promise<object>} normalized weather data
     */
    async getWeather(location, options = {}) {
        throw new Error('getWeather() must be implemented by subclass');
    }

    /** Provider name for logging */
    get name() { return 'base'; }
}

module.exports = BaseWeatherAdapter;
