export default function PrecipChart({ data }) {
  const now = Date.now();
  const hours = [];
  if (data?.days) {
    for (const day of data.days) {
      if (!day.hours) continue;
      for (const h of day.hours) {
        const ts = new Date(`${day.datetime}T${h.datetime}`).getTime();
        if (ts >= now && hours.length < 12)
          hours.push({ ts, precipprob: h.precipprob || 0 });
      }
    }
  }
  if (!hours.length) return null;
  const max = Math.max(...hours.map((h) => h.precipprob), 10);

  return (
    <section>
      <h2 className="text-base font-bold mb-3 text-white/90">
        Precipitation — Next 12h
      </h2>
      <div className="flex items-end gap-1 h-28 p-4 bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl">
        {hours.map((h, i) => {
          const pct = Math.round(h.precipprob);
          const height = Math.max((pct / max) * 100, 3);
          const color =
            pct >= 70
              ? "bg-sky-400"
              : pct >= 40
                ? "bg-sky-500/70"
                : pct > 0
                  ? "bg-sky-600/50"
                  : "bg-white/10";
          const time = new Date(h.ts);
          const hr = time.getHours();
          const label =
            hr === 0
              ? "12a"
              : hr < 12
                ? `${hr}a`
                : hr === 12
                  ? "12p"
                  : `${hr - 12}p`;
          return (
            <div
              key={i}
              className="flex-1 flex flex-col items-center gap-1 h-full"
            >
              <span className="text-[9px] font-semibold text-white/40 min-h-[14px]">
                {pct > 0 ? `${pct}%` : ""}
              </span>
              <div className="flex-1 w-full flex items-end">
                <div
                  className={`w-full rounded-t-sm transition-all duration-500 ${color}`}
                  style={{ height: `${height}%` }}
                />
              </div>
              <span className="text-[9px] text-white/30 font-medium">
                {label}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
