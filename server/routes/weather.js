import { Router } from 'express';
import { weatherLimiter } from '../middleware/security.js';
import { VisualCrossingAdapter } from '../adapters/visual-crossing.js';
import { Cache } from '../cache.js';

const router = Router();
const weatherCache = new Cache(15 * 60 * 1000);
const VALID_UNITS = ['metric', 'us', 'uk'];
const adapter = process.env.VISUAL_CROSSING_API_KEY
    ? new VisualCrossingAdapter(process.env.VISUAL_CROSSING_API_KEY)
    : null;

router.get('/weather', weatherLimiter, async (req, res) => {
    const { location, units = 'metric', date1 = '', date2 = '' } = req.query;

    if (!location || typeof location !== 'string' || location.length < 2) {
        return res.status(400).json({ error: 'Location is required (min 2 chars).' });
    }
    if (location.length > 200 || /[<>{}]/.test(location)) {
        return res.status(400).json({ error: 'Invalid location format.' });
    }
    if (!VALID_UNITS.includes(units)) {
        return res.status(400).json({ error: `Invalid unit. Use: ${VALID_UNITS.join(', ')}` });
    }
    if (!adapter) {
        return res.status(500).json({ error: 'API key not configured.' });
    }

    const cacheKey = `weather:${location.toLowerCase()}:${units}:${date1}:${date2}`;
    const cached = weatherCache.get(cacheKey);
    if (cached) {
        res.set('X-Cache', 'HIT');
        return res.type('json').send(cached);
    }

    try {
        const data = await adapter.getWeather(location, { units, date1, date2 });
        const json = JSON.stringify(data);
        weatherCache.set(cacheKey, json);
        res.set('X-Cache', 'MISS');
        res.type('json').send(json);
    } catch (err) {
        res.status(err.status || 502).json({ error: err.message || 'Failed to reach weather service.' });
    }
});

export { router as weatherRouter };
