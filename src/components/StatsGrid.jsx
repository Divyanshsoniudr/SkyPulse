import { Card, CardContent } from "@/components/ui/card";
import {
  Wind,
  Droplets,
  Gauge,
  Eye,
  Thermometer,
  Sun,
  Moon,
  Navigation,
  CloudRain,
  ShieldAlert,
} from "lucide-react";
import {
  formatTimeStr,
  degreesToCompass,
  moonPhaseInfo,
  uvLabel,
} from "@/utils/weather";

const STATS_CONFIG = [
  {
    key: "wind",
    icon: Wind,
    label: "Wind",
    format: (c, u) =>
      `${Math.round(c.windspeed)} ${u === "us" ? "mph" : "km/h"}`,
  },
  {
    key: "rain",
    icon: CloudRain,
    label: "Rain",
    format: (c) => `${Math.round(c.precipprob || 0)}%`,
  },
  {
    key: "humidity",
    icon: Droplets,
    label: "Humidity",
    format: (c) => `${Math.round(c.humidity)}%`,
  },
  {
    key: "pressure",
    icon: Gauge,
    label: "Pressure",
    format: (c) => `${Math.round(c.pressure)} hPa`,
  },
  {
    key: "sun",
    icon: Sun,
    label: "Sun",
    format: (c) =>
      c.sunrise && c.sunset
        ? `${formatTimeStr(c.sunrise)} – ${formatTimeStr(c.sunset)}`
        : "—",
  },
  {
    key: "uv",
    icon: ShieldAlert,
    label: "UV",
    format: (c) => {
      const u = Math.round(c.uvindex || 0);
      return `${u} · ${uvLabel(u)}`;
    },
  },
  {
    key: "winddir",
    icon: Navigation,
    label: "Wind Dir",
    format: (c) =>
      c.winddir != null
        ? `${degreesToCompass(c.winddir)} (${Math.round(c.winddir)}°)`
        : "—",
  },
  {
    key: "visibility",
    icon: Eye,
    label: "Visibility",
    format: (c, u) =>
      c.visibility != null
        ? `${Math.round(c.visibility * 10) / 10} ${u === "us" ? "mi" : "km"}`
        : "—",
  },
  {
    key: "dew",
    icon: Thermometer,
    label: "Dew Point",
    format: (c, u) =>
      c.dew != null ? `${Math.round(c.dew)}${u === "us" ? "°F" : "°C"}` : "—",
  },
  {
    key: "moon",
    icon: Moon,
    label: "Moon",
    format: (c, u, d) => {
      if (!d?.days?.[0]?.moonphase) return "—";
      const m = moonPhaseInfo(d.days[0].moonphase);
      return `${m.emoji} ${m.name}`;
    },
  },
];

export default function StatsGrid({ data, units }) {
  const cur = data?.currentConditions;
  if (!cur) return null;

  return (
    <div className="grid grid-cols-5 gap-3 max-[700px]:grid-cols-2">
      {STATS_CONFIG.map(({ key, icon: Icon, label, format }) => (
        <Card
          key={key}
          className="group hover:bg-white/8 transition-all duration-200 hover:scale-[1.02]"
        >
          <CardContent className="p-3 flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-white/10 transition-colors">
              <Icon className="w-4 h-4 text-sky-400/70" />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] text-white/40 font-medium uppercase tracking-wider">
                {label}
              </p>
              <p className="text-sm font-semibold text-white/90 truncate">
                {format(cur, units, data)}
              </p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
