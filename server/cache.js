export class Cache {
    constructor(ttl = 15 * 60 * 1000) {
        this.ttl = ttl;
        this.store = new Map();
        this.sweepInterval = setInterval(() => this.sweep(), Math.max(ttl, 60000));
    }

    get(key) {
        const entry = this.store.get(key);
        if (!entry) return null;
        if (Date.now() > entry.expires) {
            this.store.delete(key);
            return null;
        }
        entry.hits++;
        return entry.value;
    }

    set(key, value) {
        this.store.set(key, { value, expires: Date.now() + this.ttl, hits: 0 });
    }

    has(key) { return this.get(key) !== null; }

    sweep() {
        const now = Date.now();
        for (const [key, entry] of this.store) {
            if (now > entry.expires) this.store.delete(key);
        }
    }

    get size() { return this.store.size; }
}
