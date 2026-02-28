import { useRef, useEffect } from "react";
import { Card } from "@/components/ui/card";
import WeatherIcon from "@/components/WeatherIcon";
import { formatTime, shorten } from "@/utils/weather";

export default function HourlyTimeline({ data }) {
  const scrollRef = useRef(null);

  const now = Date.now();
  const hours = [];
  if (data?.days) {
    for (const day of data.days) {
      if (!day.hours) continue;
      for (const h of day.hours) {
        hours.push({
          ts: new Date(`${day.datetime}T${h.datetime}`).getTime(),
          temp: h.temp,
          icon: h.icon,
          conditions: h.conditions,
        });
      }
    }
  }
  hours.sort((a, b) => a.ts - b.ts);

  let nowIdx = 0,
    minD = Infinity;
  for (let i = 0; i < hours.length; i++) {
    const d = Math.abs(hours[i].ts - now);
    if (d < minD) {
      minD = d;
      nowIdx = i;
    }
  }
  const start = Math.max(0, nowIdx - 24);
  const end = Math.min(hours.length, nowIdx + 25);
  const window = hours.slice(start, end);
  const nowFloor = nowIdx - start;

  useEffect(() => {
    const el = scrollRef.current?.children[nowFloor];
    if (el)
      setTimeout(
        () =>
          el.scrollIntoView({
            inline: "center",
            behavior: "smooth",
            block: "nearest",
          }),
        100,
      );
  }, [data]);

  return (
    <section>
      <h2 className="text-base font-bold mb-3 text-white/90">
        48-Hour Forecast
      </h2>
      <div
        ref={scrollRef}
        className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-white/10 snap-x"
      >
        {window.map((h, i) => {
          const isNow = i === nowFloor;
          const isPast = h.ts < now && !isNow;
          return (
            <Card
              key={h.ts}
              className={`flex-shrink-0 w-[72px] snap-start transition-all duration-200 ${isNow ? "ring-1 ring-sky-400/40 bg-sky-500/10" : ""} ${isPast ? "opacity-40" : ""}`}
            >
              <div className="flex flex-col items-center gap-1.5 py-3 px-2">
                <span className="text-[10px] font-medium text-white/50">
                  {isNow ? "Now" : formatTime(h.ts)}
                </span>
                <div className="w-6 h-6">
                  <WeatherIcon icon={h.icon} size={24} />
                </div>
                <span className="text-sm font-bold text-white">
                  {Math.round(h.temp)}°
                </span>
                <span className="text-[9px] text-white/30 truncate w-full text-center">
                  {shorten(h.conditions)}
                </span>
              </div>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
