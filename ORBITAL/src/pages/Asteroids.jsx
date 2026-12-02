import { useEffect, useState } from "react";
import { getAsteroids } from "../services/nasaApi";
import AsteroidCard from "../components/AsteroidCard";
import NASAImageGrid from "../components/NASAImageGrid";
import Loading from "../components/Loading";
import nasaImages from "../data/nasaImages.json";
import { ShieldAlert, Orbit } from "lucide-react";

export default function Asteroids() {
  const [asteroids, setAsteroids] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hazardousOnly, setHazardousOnly] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    getAsteroids()
      .then((data) => {
        setAsteroids(
          Object.values(data.near_earth_objects || {}).flat()
        );
      })
      .catch((err) => {
        console.error(err);
        setError("Live asteroid information is unavailable.");
      })
      .finally(() => setLoading(false));
  }, []);

  const filtered = asteroids.filter(
    (item) =>
      !hazardousOnly || item.is_potentially_hazardous_asteroid
  );

  return (
    <main className="mx-auto min-h-screen max-w-[1400px] px-5 py-12 sm:px-8 lg:px-10">

      <section className="mb-12">
        <div className="flex items-center gap-3 text-blue-400">
          <Orbit size={22} />
          <span className="text-xs font-semibold uppercase tracking-[0.25em]">
            Deep Space Exploration
          </span>
        </div>

        <h1 className="space-font mt-4 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
          Near-Earth Asteroids
        </h1>

        <p className="mt-4 max-w-2xl leading-7 text-slate-400">
          Discover asteroids travelling through our solar system
          and explore objects that approach Earth's orbit.
        </p>
      </section>

      <section className="mb-16">
        <div className="mb-7">
          <h2 className="text-2xl font-bold text-white">
            Asteroids in Focus
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Space objects and asteroid missions from NASA's image collection.
          </p>
        </div>

        <NASAImageGrid images={nasaImages.asteroids} />
      </section>

      <section>
        <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white">
              Live Near-Earth Objects
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Current data from NASA's Near Earth Object API.
            </p>
          </div>

          <label className="flex w-fit cursor-pointer items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300">
            <input
              type="checkbox"
              checked={hazardousOnly}
              onChange={(e) => setHazardousOnly(e.target.checked)}
              className="h-4 w-4 accent-purple-500"
            />
            <ShieldAlert size={17} className="text-orange-400" />
            Hazardous only
          </label>
        </div>

        {loading ? (
          <Loading />
        ) : filtered.length ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((asteroid) => (
              <AsteroidCard key={asteroid.id} asteroid={asteroid} />
            ))}
          </div>
        ) : (
          <p className="glass-card rounded-xl p-8 text-center text-slate-400">
            {error || "No asteroids match your selection."}
          </p>
        )}
      </section>
    </main>
  );
}