import { useState, useCallback } from 'react';
import { fetchWeather, getUnits } from '@/utils/api';

const FAVS_KEY = 'skypulse_favorites';
const MAX_FAVS = 6;

export function useFavorites() {
    const [favorites, setFavorites] = useState(() => {
        try { return JSON.parse(localStorage.getItem(FAVS_KEY)) || []; } catch { return []; }
    });
    const [favData, setFavData] = useState({});

    const save = () => localStorage.setItem(FAVS_KEY, JSON.stringify(favorites));

    const addFavorite = useCallback((name) => {
        setFavorites(prev => {
            if (prev.some(f => f.toLowerCase() === name.toLowerCase())) return prev;
            const next = [...prev, name].slice(0, MAX_FAVS);
            localStorage.setItem(FAVS_KEY, JSON.stringify(next));
            return next;
        });
    }, []);

    const removeFavorite = useCallback((name) => {
        setFavorites(prev => {
            const next = prev.filter(f => f.toLowerCase() !== name.toLowerCase());
            localStorage.setItem(FAVS_KEY, JSON.stringify(next));
            return next;
        });
    }, []);

    const isFavorite = useCallback((name) => {
        return favorites.some(f => f.toLowerCase() === name.toLowerCase());
    }, [favorites]);

    const loadFavorites = useCallback(async () => {
        const units = getUnits();
        const results = await Promise.allSettled(
            favorites.map(city => fetchWeather(city, units).then(data => ({ city, data })))
        );
        const map = {};
        for (const r of results) {
            if (r.status === 'fulfilled') map[r.value.city] = r.value.data;
        }
        setFavData(map);
    }, [favorites]);

    return { favorites, favData, addFavorite, removeFavorite, isFavorite, loadFavorites };
}
