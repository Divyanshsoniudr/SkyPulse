import { MapPin, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import WeatherIcon from "@/components/WeatherIcon";

export default function CurrentWeather({ data, units, isFav, onToggleFav }) {
  const cur = data?.currentConditions;
  if (!cur) return null;

  const tUnit = units === "us" ? "°F" : "°C";

  return (
    <section className="flex items-center justify-between gap-8 py-6 max-[700px]:flex-col max-[700px]:text-center">
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2 text-white/50 text-sm max-[700px]:justify-center">
          <MapPin className="w-3.5 h-3.5" />
          <span>{data.resolvedAddress || "—"}</span>
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6 ml-1"
            onClick={onToggleFav}
            title={isFav ? "Remove favorite" : "Add favorite"}
          >
            <Star
              className={`w-3.5 h-3.5 ${isFav ? "fill-amber-400 text-amber-400" : "text-white/30"}`}
            />
          </Button>
        </div>
        <div className="flex items-baseline gap-1 max-[700px]:justify-center">
          <span className="text-7xl font-extrabold tracking-tighter text-white">
            {Math.round(cur.temp)}
          </span>
          <span className="text-2xl font-light text-white/50">{tUnit}</span>
        </div>
        <p className="text-lg text-white/70 font-medium">
          {cur.conditions || "—"}
        </p>
        <p className="text-sm text-white/40">
          Feels like {Math.round(cur.feelslike)}
          {tUnit}
        </p>
      </div>
      <div className="w-28 h-28 max-[700px]:w-24 max-[700px]:h-24">
        <WeatherIcon icon={cur.icon} size={112} />
      </div>
    </section>
  );
}
