import {
  Orbit,
  Sun,
  Globe,
  Telescope,
} from "lucide-react";

const statsConfig = [
  {
    title: "Near-Earth Objects",
    key: "asteroids",
    icon: Orbit,
    color: "text-blue-400",
  },
  {
    title: "Solar Events",
    key: "solarFlares",
    icon: Sun,
    color: "text-orange-400",
  },
  {
    title: "Earth Imagery",
    key: "earthImages",
    icon: Globe,
    color: "text-green-400",
  },
  {
    title: "Daily Discoveries",
    key: "apod",
    icon: Telescope,
    color: "text-purple-400",
  },
];

export default function StatsCards({
  asteroids = [],
  solarFlares = [],
  earthImages = [],
  apod,
  loading,
}) {
  const values = {
    asteroids: asteroids.length,
    solarFlares: solarFlares.length,
    earthImages: earthImages.length,
    apod: apod ? 1 : 0,
  };

  return (
    <section
      id="statistics"
      className="mx-auto grid max-w-[1500px] grid-cols-1 gap-4 px-6 sm:grid-cols-2 lg:grid-cols-4"
    >
      {statsConfig.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.key}
            className="glass-card flex items-center gap-5 rounded-2xl p-5 transition hover:-translate-y-1 hover:border-blue-400/60"
          >
            <div className={`rounded-full bg-slate-800/80 p-3 ${stat.color}`}>
              <Icon size={32} />
            </div>

            <div>
              <p className="text-sm text-slate-300">
                {stat.title}
              </p>

              <h3 className="space-font mt-1 text-3xl font-bold">
                {loading ? "..." : values[stat.key].toLocaleString()}
              </h3>
            </div>
          </div>
        );
      })}
    </section>
  );
}