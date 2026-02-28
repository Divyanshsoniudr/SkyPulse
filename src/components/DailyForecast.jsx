import { Card } from "@/components/ui/card";
import WeatherIcon from "@/components/WeatherIcon";
import { shorten } from "@/utils/weather";

export default function DailyForecast({ data, units }) {
  if (!data?.days || data.days.length < 2) return null;
  const today = new Date().toISOString().split("T")[0];
  const days = data.days.filter((d) => d.datetime >= today).slice(0, 7);
  const sUnit = units === "us" ? "mph" : "km/h";

  return (
    <section>
      <h2 className="text-base font-bold mb-3 text-white/90">7-Day Forecast</h2>
      <div className="grid grid-cols-7 gap-2 max-[700px]:grid-cols-3 max-[480px]:grid-cols-2">
        {days.map((d, i) => {
          const date = new Date(d.datetime + "T00:00:00");
          const dayName =
            i === 0
              ? "Today"
              : date.toLocaleDateString("en", { weekday: "short" });
          const dateStr = date.toLocaleDateString("en", {
            month: "short",
            day: "numeric",
          });
          return (
            <Card
              key={d.datetime}
              className="hover:bg-white/8 transition-all hover:scale-[1.02]"
            >
              <div className="flex flex-col items-center gap-1.5 py-3 px-2">
                <span className="text-xs font-semibold text-white/80">
                  {dayName}
                </span>
                <span className="text-[10px] text-white/30">{dateStr}</span>
                <div className="w-8 h-8 my-1">
                  <WeatherIcon icon={d.icon} size={32} />
                </div>
                <div className="flex gap-2 text-sm">
                  <span className="font-bold text-white">
                    {Math.round(d.tempmax)}°
                  </span>
                  <span className="text-white/40">
                    {Math.round(d.tempmin)}°
                  </span>
                </div>
                <span className="text-[10px] text-white/40 truncate w-full text-center">
                  {shorten(d.conditions)}
                </span>
                <div className="flex flex-col gap-0.5 text-[9px] text-white/30 mt-1">
                  <span>💧 {Math.round(d.precipprob || 0)}%</span>
                  <span>
                    💨 {Math.round(d.windspeed)} {sUnit}
                  </span>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
