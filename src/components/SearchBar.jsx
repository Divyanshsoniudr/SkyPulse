import { useState, useRef, useEffect } from "react";
import { Search, MapPin, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { fetchGeocode } from "@/utils/api";

const RECENT_KEY = "skypulse_recent";

function getRecent() {
  try {
    return JSON.parse(localStorage.getItem(RECENT_KEY)) || [];
  } catch {
    return [];
  }
}

export function saveRecent(name) {
  let r = getRecent().filter((x) => x.toLowerCase() !== name.toLowerCase());
  r.unshift(name);
  localStorage.setItem(RECENT_KEY, JSON.stringify(r.slice(0, 8)));
}

export default function SearchBar({ onSearch, onGeolocate }) {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [activeIdx, setActiveIdx] = useState(-1);
  const [searching, setSearching] = useState(false);
  const inputRef = useRef(null);
  const timer = useRef(null);

  const search = async (q) => {
    if (q.length < 2) {
      setSuggestions(
        getRecent().map((name) => ({ name, detail: "", isRecent: true })),
      );
      setShowSuggestions(true);
      return;
    }
    setSearching(true);
    try {
      const data = await fetchGeocode(q);
      if (Array.isArray(data)) {
        const seen = new Set();
        const items = data
          .filter((p) => {
            const n = extractName(p);
            if (seen.has(n)) return false;
            seen.add(n);
            return true;
          })
          .map((p) => ({ name: extractName(p), detail: extractDetail(p) }));
        setSuggestions(items);
        setShowSuggestions(true);
      }
    } catch {
    } finally {
      setSearching(false);
    }
  };

  const onInput = (val) => {
    setQuery(val);
    setActiveIdx(-1);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => search(val.trim()), 300);
  };

  const select = (name) => {
    setQuery(name);
    setShowSuggestions(false);
    onSearch(name);
  };

  const onKeyDown = (e) => {
    if (!showSuggestions || !suggestions.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIdx((i) => (i + 1) % suggestions.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIdx((i) => (i - 1 + suggestions.length) % suggestions.length);
    } else if (e.key === "Enter" && activeIdx >= 0) {
      e.preventDefault();
      select(suggestions[activeIdx].name);
    } else if (e.key === "Escape") setShowSuggestions(false);
  };

  return (
    <div className="relative w-full max-w-md">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (query.trim()) select(query.trim());
        }}
        className="flex items-center gap-2"
      >
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
          {searching && (
            <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40 animate-spin" />
          )}
          <Input
            ref={inputRef}
            value={query}
            onChange={(e) => onInput(e.target.value)}
            onFocus={() => {
              if (query.trim().length < 2) search("");
            }}
            onKeyDown={onKeyDown}
            placeholder="Search city or location…"
            className="pl-9 pr-9"
            id="location-input"
          />
        </div>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={onGeolocate}
          title="Use my location"
        >
          <MapPin className="w-4 h-4" />
        </Button>
      </form>

      {showSuggestions && suggestions.length > 0 && (
        <ul className="absolute top-full left-0 right-0 mt-1 bg-zinc-900/95 backdrop-blur-xl border border-white/10 rounded-lg overflow-hidden z-50 shadow-2xl">
          {suggestions[0]?.isRecent && (
            <li className="px-3 py-1.5 text-[10px] font-semibold text-white/30 uppercase tracking-wider">
              Recent
            </li>
          )}
          {suggestions.map((s, i) => (
            <li
              key={s.name + i}
              onClick={() => select(s.name)}
              className={`flex items-center gap-2.5 px-3 py-2.5 cursor-pointer transition-colors text-sm
                ${i === activeIdx ? "bg-white/10 text-white" : "text-white/70 hover:bg-white/5 hover:text-white"}`}
            >
              <MapPin className="w-3.5 h-3.5 shrink-0 opacity-40" />
              <div className="flex flex-col min-w-0">
                <span className="font-medium truncate">{s.name}</span>
                {s.detail && (
                  <span className="text-[11px] text-white/30 truncate">
                    {s.detail}
                  </span>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function extractName(place) {
  const a = place.address || {};
  return (
    a.city ||
    a.town ||
    a.village ||
    a.county ||
    place.display_name?.split(",")[0] ||
    ""
  );
}

function extractDetail(place) {
  const a = place.address || {};
  return [a.state, a.country].filter(Boolean).join(", ");
}
