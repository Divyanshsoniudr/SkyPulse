import { Router } from 'express';
import { geocodeLimiter } from '../middleware/security.js';
import { Cache } from '../cache.js';

const router = Router();
const geocodeCache = new Cache(24 * 60 * 60 * 1000);

router.get('/geocode', geocodeLimiter, async (req, res) => {
    const q = (req.query.q || '').trim();

    if (!q || q.length < 2 || q.length > 200) {
        return res.status(400).json([]);
    }

    const cacheKey = `geo:${q.toLowerCase()}`;
    const cached = geocodeCache.get(cacheKey);
    if (cached) {
        res.set('X-Cache', 'HIT');
        return res.type('json').send(cached);
    }

    try {
        const encoded = encodeURIComponent(q);
        const url = `https://nominatim.openstreetmap.org/search?q=${encoded}&format=json&addressdetails=1&limit=5`;
        const response = await fetch(url, {
            headers: { 'User-Agent': 'SkyPulse-Weather-App/2.0' },
        });
        const body = await response.text();
        geocodeCache.set(cacheKey, body);
        res.set('X-Cache', 'MISS');
        res.type('json').send(body);
    } catch {
        res.status(502).json([]);
    }
});

export { router as geocodeRouter };
