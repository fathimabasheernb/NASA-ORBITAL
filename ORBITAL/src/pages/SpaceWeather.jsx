import { useEffect, useState } from "react";
import { getSolarFlares } from "../services/nasaApi";
import WeatherCard from "../components/WeatherCard";
import Loading from "../components/Loading";

export default function SpaceWeather() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getSolarFlares()
      .then(setEvents)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="mx-auto max-w-[1500px] px-6 py-12">
      <h1 className="space-font text-3xl font-bold">
        Space Weather
      </h1>

      <p className="mt-3 mb-8 text-slate-400">
        Monitor solar flares and recent solar activity.
      </p>

      {loading ? (
        <Loading />
      ) : events.length ? (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {events.map((event, index) => (
            <WeatherCard
              key={event.flrID || index}
              event={event}
            />
          ))}
        </div>
      ) : (
        <p className="text-slate-400">
          No recent solar events are available.
        </p>
      )}
    </main>
  );
}