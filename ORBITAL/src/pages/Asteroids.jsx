import { useEffect, useState } from "react";
import { getAsteroids } from "../services/nasaApi";
import AsteroidCard from "../components/AsteroidCard";
import Loading from "../components/Loading";

export default function Asteroids() {
  const [asteroids, setAsteroids] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hazardousOnly, setHazardousOnly] = useState(false);

  useEffect(() => {
    getAsteroids()
      .then((data) => {
        setAsteroids(
          Object.values(data.near_earth_objects || {}).flat()
        );
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filtered = asteroids.filter(
    (item) =>
      !hazardousOnly || item.is_potentially_hazardous_asteroid
  );

  return (
    <main className="mx-auto max-w-[1500px] px-6 py-12">
      <h1 className="space-font text-3xl font-bold">
        Near-Earth Asteroids
      </h1>

      <p className="mt-3 text-slate-400">
        Explore asteroids approaching Earth using NASA's Near Earth Object API.
      </p>

      <label className="my-7 flex items-center gap-3 text-sm text-slate-300">
        <input
          type="checkbox"
          checked={hazardousOnly}
          onChange={(e) => setHazardousOnly(e.target.checked)}
          className="accent-purple-500"
        />
        Show potentially hazardous asteroids only
      </label>

      {loading ? (
        <Loading />
      ) : filtered.length ? (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((asteroid) => (
            <AsteroidCard
              key={asteroid.id}
              asteroid={asteroid}
            />
          ))}
        </div>
      ) : (
        <p className="text-slate-400">
          No asteroids match your selection.
        </p>
      )}
    </main>
  );
}