import { useState, useEffect, useCallback } from "react";
import { RefreshCw, Loader2, CloudSun } from "lucide-react";
import { Button } from "@/components/ui/button";
import SearchBar, { saveRecent } from "@/components/SearchBar";
import CurrentWeather from "@/components/CurrentWeather";
import StatsGrid from "@/components/StatsGrid";
import HourlyTimeline from "@/components/HourlyTimeline";
import DailyForecast from "@/components/DailyForecast";
import PrecipChart from "@/components/PrecipChart";
import {
  AlertsBanner,
  WeatherSummary,
  FavoriteCities,
} from "@/components/WeatherPanels";
import { useWeather } from "@/hooks/useWeather";
import { useFavorites } from "@/hooks/useFavorites";
import { getUnits, setUnits } from "@/utils/api";

export default function App() {
  const { data, loading, error, location, loadWeather } = useWeather();
  const {
    favorites,
    favData,
    addFavorite,
    removeFavorite,
    isFavorite,
    loadFavorites,
  } = useFavorites();
  const [units, setUnitsState] = useState(getUnits());

  useEffect(() => {
    loadFavorites();
  }, [favorites.length]);
  useEffect(() => {
    tryGeo();
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const handler = (e) => {
      if (e.target.tagName === "INPUT") {
        if (e.key === "Escape") e.target.blur();
        return;
      }
      if (e.key === "/") {
        e.preventDefault();
        document.getElementById("location-input")?.focus();
      }
      if (e.key === "r" && location) loadWeather(location);
      if (e.key === "u") toggleUnits();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [location, units]);

  const tryGeo = () => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
      (pos) =>
        loadWeather(
          `${pos.coords.latitude.toFixed(4)},${pos.coords.longitude.toFixed(4)}`,
        ),
      () => {},
      { enableHighAccuracy: false, timeout: 8000, maximumAge: 300000 },
    );
  };

  const handleSearch = useCallback(
    (loc) => {
      saveRecent(loc);
      loadWeather(loc);
    },
    [loadWeather],
  );

  const toggleUnits = () => {
    const next = units === "metric" ? "us" : "metric";
    setUnits(next);
    setUnitsState(next);
    if (location) loadWeather(location);
  };

  const toggleFav = () => {
    const name = data?.resolvedAddress || location;
    if (!name) return;
    if (isFavorite(name)) removeFavorite(name);
    else addFavorite(name);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white relative overflow-hidden">
      {/* Mesh gradient background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[conic-gradient(from_180deg_at_30%_20%,rgba(56,189,248,0.15),transparent_120deg),conic-gradient(from_60deg_at_70%_60%,rgba(168,85,247,0.12),transparent_120deg),conic-gradient(from_300deg_at_50%_80%,rgba(251,191,35,0.08),transparent_120deg)] blur-3xl animate-[spin_40s_linear_infinite] scale-125 opacity-60" />
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-3xl mx-auto px-4 py-6">
        {/* Header */}
        <header className="flex items-center justify-between mb-8 gap-4 flex-wrap">
          <div className="flex items-center gap-2">
            <CloudSun className="w-6 h-6 text-sky-400" />
            <h1 className="text-xl font-bold tracking-tight">SkyPulse</h1>
          </div>
          <div className="flex items-center gap-2 flex-1 justify-center min-w-[280px]">
            <SearchBar onSearch={handleSearch} onGeolocate={tryGeo} />
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleUnits}
              className="text-xs font-bold"
            >
              {units === "us" ? "°F" : "°C"}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => location && loadWeather(location)}
              disabled={loading}
            >
              <RefreshCw
                className={`w-4 h-4 ${loading ? "animate-spin" : ""}`}
              />
            </Button>
          </div>
        </header>

        {/* Loading */}
        {loading && (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-sky-400" />
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="bg-red-500/10 border border-red-400/20 rounded-xl p-4 mb-6 text-sm text-red-300">
            {error}
          </div>
        )}

        {/* Welcome */}
        {!data && !loading && (
          <div className="flex flex-col items-center justify-center py-20 gap-4 text-center">
            <CloudSun className="w-16 h-16 text-sky-400/50" strokeWidth={1.2} />
            <h2 className="text-2xl font-bold text-white/80">
              Discover Your Weather
            </h2>
            <p className="text-sm text-white/40">
              Search for a city or allow location access to get started.
            </p>
            <div className="flex items-center gap-3 text-xs text-white/25 mt-2">
              <span>
                Press{" "}
                <kbd className="px-1.5 py-0.5 bg-white/10 rounded text-[10px] font-mono">
                  /
                </kbd>{" "}
                to search
              </span>
              <span>·</span>
              <span>
                Press{" "}
                <kbd className="px-1.5 py-0.5 bg-white/10 rounded text-[10px] font-mono">
                  R
                </kbd>{" "}
                to refresh
              </span>
            </div>
          </div>
        )}

        {/* Weather Data */}
        {data && !loading && (
          <div className="flex flex-col gap-6 animate-[fadeIn_0.4s_ease-out]">
            <AlertsBanner alerts={data.alerts} />
            <CurrentWeather
              data={data}
              units={units}
              isFav={isFavorite(data.resolvedAddress || location)}
              onToggleFav={toggleFav}
            />
            <WeatherSummary data={data} units={units} />
            <StatsGrid data={data} units={units} />
            <PrecipChart data={data} />
            <HourlyTimeline data={data} />
            <DailyForecast data={data} units={units} />
          </div>
        )}

        {/* Favorites */}
        <FavoriteCities
          favorites={favorites}
          favData={favData}
          onSelect={handleSearch}
          onRemove={removeFavorite}
          onAdd={() => {
            if (data?.resolvedAddress || location)
              addFavorite(data?.resolvedAddress || location);
          }}
          canAdd={!!data}
        />
      </div>
    </div>
  );
}
