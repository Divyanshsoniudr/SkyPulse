import { Card } from "@/components/ui/card";
import WeatherIcon from "@/components/WeatherIcon";
import { Badge } from "@/components/ui/badge";
import { shorten, generateSummary } from "@/utils/weather";
import { X, Plus } from "lucide-react";

export function AlertsBanner({ alerts }) {
  if (!alerts?.length) return null;
  return (
    <div className="flex flex-col gap-2">
      {alerts.map((a, i) => (
        <Card key={i} className="!bg-amber-500/10 !border-amber-400/20">
          <div className="p-3 flex items-start gap-2">
            <span className="text-lg">⚠️</span>
            <div>
              <p className="text-sm font-bold text-amber-300">
                {a.event || "Weather Alert"}
              </p>
              <p className="text-xs text-white/50 mt-1 line-clamp-2">
                {a.description?.slice(0, 200)}
              </p>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}

export function WeatherSummary({ data, units }) {
  const text = generateSummary(data, units);
  if (!text) return null;
  return (
    <div className="text-sm text-white/60 leading-relaxed px-4 py-3 bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl">
      {text}
    </div>
  );
}

export function FavoriteCities({
  favorites,
  favData,
  onSelect,
  onRemove,
  onAdd,
  canAdd,
}) {
  if (!favorites.length && !canAdd) return null;
  return (
    <section className="mt-8">
      <h2 className="text-base font-bold mb-3 text-white/90">
        Favorite Cities
      </h2>
      <div className="flex gap-3 overflow-x-auto pb-2 snap-x">
        {favorites.map((city) => {
          const d = favData[city];
          const cur = d?.currentConditions;
          return (
            <Card
              key={city}
              className="flex-shrink-0 w-[130px] snap-start cursor-pointer hover:scale-[1.03] transition-all group relative"
              onClick={() => onSelect(city)}
            >
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onRemove(city);
                }}
                className="absolute top-1 right-1.5 opacity-0 group-hover:opacity-100 transition-opacity text-white/30 hover:text-red-400"
              >
                <X className="w-3.5 h-3.5" />
              </button>
              <div className="flex flex-col items-center gap-1.5 py-3 px-2">
                {cur && (
                  <div className="w-7 h-7">
                    <WeatherIcon icon={cur.icon} size={28} />
                  </div>
                )}
                <span className="text-[11px] font-semibold text-white/80 truncate w-full text-center">
                  {d?.resolvedAddress?.split(",")[0] || city}
                </span>
                <span className="text-lg font-bold text-white">
                  {cur ? `${Math.round(cur.temp)}°` : "—"}
                </span>
                <span className="text-[9px] text-white/30 truncate w-full text-center">
                  {cur ? shorten(cur.conditions) : ""}
                </span>
              </div>
            </Card>
          );
        })}
        {canAdd && (
          <Card
            className="flex-shrink-0 w-[130px] snap-start cursor-pointer border-dashed opacity-40 hover:opacity-100 transition-all"
            onClick={onAdd}
          >
            <div className="flex flex-col items-center justify-center gap-1.5 py-6 px-2">
              <Plus className="w-5 h-5 text-white/50" />
              <span className="text-[10px] text-white/40">Add Current</span>
            </div>
          </Card>
        )}
      </div>
    </section>
  );
}
