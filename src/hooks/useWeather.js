import { useState, useCallback } from 'react';
import { fetchWeather, getUnits } from '@/utils/api';

export function useWeather() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [location, setLocation] = useState('');

    const loadWeather = useCallback(async (loc) => {
        setLoading(true);
        setError(null);
        try {
            const result = await fetchWeather(loc, getUnits());
            setData(result);
            setLocation(loc);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, []);

    return { data, loading, error, location, loadWeather };
}
