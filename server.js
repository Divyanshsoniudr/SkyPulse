/* ============================
   server.js — API Proxy Server
   Uses adapter pattern + caching
   for provider-agnostic weather data.
   ============================ */

const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');
const Cache = require('./cache');
const VisualCrossingAdapter = require('./adapters/visual-crossing');

// ---- Load .env manually (no dotenv dependency) ----
function loadEnv() {
    try {
        const envPath = path.join(__dirname, '.env');
        const content = fs.readFileSync(envPath, 'utf-8');
        content.split('\n').forEach((line) => {
            const trimmed = line.trim();
            if (!trimmed || trimmed.startsWith('#')) return;
            const eqIndex = trimmed.indexOf('=');
            if (eqIndex === -1) return;
            const key = trimmed.slice(0, eqIndex).trim();
            const value = trimmed.slice(eqIndex + 1).trim();
            if (!process.env[key]) {
                process.env[key] = value;
            }
        });
    } catch {
        console.warn('⚠  No .env file found — set VISUAL_CROSSING_API_KEY as an environment variable.');
    }
}

loadEnv();

const API_KEY = process.env.VISUAL_CROSSING_API_KEY;
const PORT = process.env.PORT || 3000;

// ---- Initialize adapter + caches ----
let weatherAdapter = null;
if (API_KEY && API_KEY !== 'YOUR_API_KEY') {
    weatherAdapter = new VisualCrossingAdapter(API_KEY);
}

const weatherCache = new Cache(15 * 60 * 1000);   // 15 min TTL
const geocodeCache = new Cache(24 * 60 * 60 * 1000); // 24h TTL

// ---- Security: allowed units ----
const VALID_UNITS = ['metric', 'us', 'uk'];

// ---- Security: blocked static paths ----
const BLOCKED_PATHS = ['.env', '.git', 'server.js', 'package.json', 'node_modules', 'adapters', 'cache.js', 'cluster.js'];

// ---- Security headers ----
const SECURITY_HEADERS = {
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'X-XSS-Protection': '1; mode=block',
};

// ---- Rate Limiter (in-memory, per IP) ----
const rateBuckets = {};

function isRateLimited(ip, maxPerMin = 30) {
    const now = Date.now();
    if (!rateBuckets[ip]) rateBuckets[ip] = [];
    rateBuckets[ip] = rateBuckets[ip].filter(t => now - t < 60000);
    if (rateBuckets[ip].length >= maxPerMin) return true;
    rateBuckets[ip].push(now);
    return false;
}

setInterval(() => {
    const now = Date.now();
    for (const ip of Object.keys(rateBuckets)) {
        rateBuckets[ip] = rateBuckets[ip].filter(t => now - t < 60000);
        if (rateBuckets[ip].length === 0) delete rateBuckets[ip];
    }
}, 300000);

// ---- MIME types for static files ----
const MIME_TYPES = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'application/javascript',
    '.json': 'application/json',
    '.png': 'image/png',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
};

// ---- Serve static file ----
function serveStatic(res, filePath) {
    const ext = path.extname(filePath).toLowerCase();
    const mime = MIME_TYPES[ext] || 'application/octet-stream';

    fs.readFile(filePath, (err, data) => {
        if (err) {
            res.writeHead(404, { ...SECURITY_HEADERS, 'Content-Type': 'text/plain' });
            res.end('Not found');
            return;
        }
        res.writeHead(200, { ...SECURITY_HEADERS, 'Content-Type': mime });
        res.end(data);
    });
}

// ---- Proxy weather API requests (via adapter + cache) ----
async function proxyWeather(req, res) {
    const ip = req.socket.remoteAddress;
    const headers = { ...SECURITY_HEADERS, 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' };

    if (isRateLimited(ip, 30)) {
        res.writeHead(429, headers);
        res.end(JSON.stringify({ error: 'Too many requests. Please wait a moment and try again.' }));
        return;
    }

    const parsedUrl = url.parse(req.url, true);
    const location = parsedUrl.query.location;
    const date1 = parsedUrl.query.date1 || '';
    const date2 = parsedUrl.query.date2 || '';
    const units = VALID_UNITS.includes(parsedUrl.query.units) ? parsedUrl.query.units : 'metric';

    if (!location) {
        res.writeHead(400, headers);
        res.end(JSON.stringify({ error: 'Missing "location" query parameter.' }));
        return;
    }

    if (location.length > 200 || /[<>{}]/.test(location)) {
        res.writeHead(400, headers);
        res.end(JSON.stringify({ error: 'Invalid location format.' }));
        return;
    }

    if (!weatherAdapter) {
        res.writeHead(500, headers);
        res.end(JSON.stringify({ error: 'API key not configured. Add your key to the .env file.' }));
        return;
    }

    // Cache key: location + units + date range
    const cacheKey = `weather:${location.toLowerCase()}:${units}:${date1}:${date2}`;
    const cached = weatherCache.get(cacheKey);

    if (cached) {
        // Cache hit — send pre-serialized string (no JSON.stringify)
        res.writeHead(200, { ...headers, 'X-Cache': 'HIT' });
        res.end(cached);
        return;
    }

    try {
        const data = await weatherAdapter.getWeather(location, { units, date1, date2 });

        // Cache the serialized string (serialize once, reuse on every HIT)
        const json = JSON.stringify(data);
        weatherCache.set(cacheKey, json);

        res.writeHead(200, { ...headers, 'X-Cache': 'MISS' });
        res.end(json);
    } catch (err) {
        const status = err.status || 502;
        res.writeHead(status, headers);
        res.end(JSON.stringify({ error: err.message || 'Failed to reach weather service.' }));
    }
}

// ---- Proxy geocode requests (with cache) ----
async function proxyGeocode(req, res) {
    const ip = req.socket.remoteAddress;
    const headers = { ...SECURITY_HEADERS, 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' };

    if (isRateLimited(ip + ':geo', 10)) {
        res.writeHead(429, headers);
        res.end('[]');
        return;
    }

    const parsedUrl = url.parse(req.url, true);
    const q = parsedUrl.query.q;

    if (!q || q.trim().length < 2) {
        res.writeHead(200, headers);
        res.end('[]');
        return;
    }

    const trimmed = q.trim();
    if (trimmed.length > 200 || /[<>{}]/.test(trimmed)) {
        res.writeHead(200, headers);
        res.end('[]');
        return;
    }

    // Cache geocode results (24h TTL)
    const cacheKey = `geo:${trimmed.toLowerCase()}`;
    const cached = geocodeCache.get(cacheKey);

    if (cached) {
        res.writeHead(200, { ...headers, 'X-Cache': 'HIT' });
        res.end(cached);
        return;
    }

    const encoded = encodeURIComponent(trimmed);
    const nomUrl = `https://nominatim.openstreetmap.org/search?q=${encoded}&format=json&addressdetails=1&limit=5`;

    try {
        const response = await fetch(nomUrl, {
            headers: { 'User-Agent': 'SkyPulse-Weather-App/1.0' },
        });
        const body = await response.text();
        let data;
        try { data = JSON.parse(body); } catch { data = []; }

        // Cache the serialized result
        geocodeCache.set(cacheKey, body);

        res.writeHead(response.status, { ...headers, 'X-Cache': 'MISS' });
        res.end(body);
    } catch (err) {
        res.writeHead(502, headers);
        res.end('[]');
    }
}

// ---- HTTP Server ----
const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const pathname = parsedUrl.pathname;

    // API proxy routes
    if (pathname === '/api/weather') {
        proxyWeather(req, res);
        return;
    }
    if (pathname === '/api/geocode') {
        proxyGeocode(req, res);
        return;
    }

    // Security: block sensitive files
    if (BLOCKED_PATHS.some(b => pathname.includes(b))) {
        res.writeHead(403, { ...SECURITY_HEADERS, 'Content-Type': 'text/plain' });
        res.end('Forbidden');
        return;
    }

    // Static files
    const safePath = path.normalize(pathname).replace(/^(\.\.(\/|\\|$))+/, '');
    let filePath = path.resolve(__dirname, safePath === '/' || safePath === '\\' ? 'index.html' : safePath.replace(/^[/\\]/, ''));

    if (!filePath.startsWith(path.resolve(__dirname))) {
        res.writeHead(403, { ...SECURITY_HEADERS, 'Content-Type': 'text/plain' });
        res.end('Forbidden');
        return;
    }

    serveStatic(res, filePath);
});

server.listen(PORT, () => {
    console.log(`\n  ⛅  SkyPulse server running at http://localhost:${PORT}`);
    console.log(`  🔌  Weather provider: ${weatherAdapter ? weatherAdapter.name : 'NONE (no API key)'}`);
    console.log(`  🛡  Security: rate limiting, blocked paths, security headers active`);
    console.log(`  💾  Cache: weather (15min TTL), geocode (24h TTL)\n`);
    if (!weatherAdapter) {
        console.log('  ⚠  WARNING: No API key set. Edit .env and add your Visual Crossing key.\n');
    }
});
