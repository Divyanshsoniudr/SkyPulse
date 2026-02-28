import pino from 'pino';

const log = pino({
    transport: {
        target: 'pino-pretty',
        options: { colorize: true, translateTime: 'SYS:HH:MM:ss' },
    },
});

export function logger(req, res, next) {
    const start = Date.now();
    res.on('finish', () => {
        log.info({ method: req.method, url: req.url, status: res.statusCode, ms: Date.now() - start });
    });
    next();
}

export { log };
