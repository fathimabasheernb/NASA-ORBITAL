import { Sun, CalendarDays, Activity } from "lucide-react";

export default function WeatherCard({ event }) {
  return (
    <article className="glass-card rounded-2xl p-5 transition hover:border-orange-400/50">
      <div className="flex items-center gap-3">
        <div className="rounded-full bg-orange-500/15 p-3 text-orange-400">
          <Sun size={25} />
        </div>

        <div>
          <h3 className="font-bold">Solar Flare</h3>
          <p className="text-xs text-slate-400">
            {event?.classType || "Solar activity"}
          </p>
        </div>
      </div>

      <div className="mt-5 space-y-3">
        <p className="flex items-center gap-2 text-sm text-slate-300">
          <CalendarDays size={16} className="text-purple-400" />
          {event?.beginTime || "Date unavailable"}
        </p>

        <p className="flex items-center gap-2 text-sm text-slate-300">
          <Activity size={16} className="text-orange-400" />
          {event?.sourceLocation || "Solar observation"}
        </p>
      </div>
    </article>
  );
}