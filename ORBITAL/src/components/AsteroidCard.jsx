import { Orbit, ExternalLink, AlertTriangle } from "lucide-react";

export default function AsteroidCard({ asteroid }) {
  const approach = asteroid.close_approach_data?.[0];

  const diameter = asteroid.estimated_diameter?.kilometers;

  const velocity = Number(
    approach?.relative_velocity?.kilometers_per_hour || 0
  );

  const distance = Number(
    approach?.miss_distance?.kilometers || 0
  );

  return (
    <article className="glass-card rounded-2xl p-5 transition hover:-translate-y-1 hover:border-blue-400/60">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="rounded-full bg-blue-500/15 p-3 text-blue-400">
            <Orbit size={24} />
          </div>

          <div>
            <h3 className="font-bold">{asteroid.name}</h3>

            <p className="text-xs text-slate-400">
              ID: {asteroid.id}
            </p>
          </div>
        </div>

        {asteroid.is_potentially_hazardous_asteroid && (
          <span className="flex items-center gap-1 rounded-full bg-red-500/15 px-3 py-1 text-xs text-red-400">
            <AlertTriangle size={13} />
            Hazardous
          </span>
        )}
      </div>

      <div className="mt-5 grid grid-cols-2 gap-4">
        <div>
          <p className="text-xs text-slate-400">Approach Date</p>
          <p className="mt-1 text-sm font-semibold">
            {approach?.close_approach_date || "Unavailable"}
          </p>
        </div>

        <div>
          <p className="text-xs text-slate-400">Diameter</p>
          <p className="mt-1 text-sm font-semibold">
            {diameter
              ? `${diameter.estimated_diameter_min.toFixed(3)} - ${diameter.estimated_diameter_max.toFixed(3)} km`
              : "Unavailable"}
          </p>
        </div>

        <div>
          <p className="text-xs text-slate-400">Velocity</p>
          <p className="mt-1 text-sm font-semibold">
            {velocity.toLocaleString("en-US", {
              maximumFractionDigits: 0,
            })} km/h
          </p>
        </div>

        <div>
          <p className="text-xs text-slate-400">Miss Distance</p>
          <p className="mt-1 text-sm font-semibold">
            {distance.toLocaleString("en-US", {
              maximumFractionDigits: 0,
            })} km
          </p>
        </div>
      </div>

      <a
        href={asteroid.nasa_jpl_url}
        target="_blank"
        rel="noreferrer"
        className="mt-5 flex items-center gap-2 text-sm font-semibold text-blue-400 hover:text-blue-300"
      >
        NASA JPL Details <ExternalLink size={15} />
      </a>
    </article>
  );
}