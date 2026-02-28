import rateLimit from 'express-rate-limit';

export const weatherLimiter = rateLimit({
    windowMs: 60 * 1000,
    max: 30,
    message: { error: 'Too many weather requests. Try again in a minute.' },
    standardHeaders: true,
    legacyHeaders: false,
});

export const geocodeLimiter = rateLimit({
    windowMs: 60 * 1000,
    max: 15,
    message: { error: 'Too many search requests. Try again in a minute.' },
    standardHeaders: true,
    legacyHeaders: false,
});
