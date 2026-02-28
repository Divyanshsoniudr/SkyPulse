export class BaseWeatherAdapter {
    constructor(apiKey) { this.apiKey = apiKey; }
    get name() { throw new Error('Adapter must define name'); }
    async getWeather() { throw new Error('Adapter must implement getWeather'); }
}
