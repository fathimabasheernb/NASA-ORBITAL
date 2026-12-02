import { useEffect, useState } from "react";
import { getSolarFlares } from "../services/nasaApi";
import WeatherCard from "../components/WeatherCard";
import NASAImageGrid from "../components/NASAImageGrid";
import Loading from "../components/Loading";
import nasaImages from "../data/nasaImages.json";
import { Sun, Activity } from "lucide-react";

export default function SpaceWeather() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getSolarFlares()
      .then((data) => setEvents(Array.isArray(data) ? data : []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="mx-auto min-h-screen max-w-[1400px] px-5 py-12 sm:px-8 lg:px-10">

      <section className="mb-12">
        <div className="flex items-center gap-3 text-orange-400">
          <Sun size={22} />
          <span className="text-xs font-semibold uppercase tracking-[0.25em]">
            Solar Activity Monitoring
          </span>
        </div>

        <h1 className="space-font mt-4 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
          Space Weather
        </h1>

        <p className="mt-4 max-w-2xl leading-7 text-slate-400">
          Monitor solar flares, powerful eruptions and other
          space-weather events that influence our solar system.
        </p>
      </section>

      <section className="mb-16">
        <div className="mb-7">
          <h2 className="text-2xl font-bold text-white">
            The Sun in Action
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Explore solar flares and images of solar activity.
          </p>
        </div>

        <NASAImageGrid images={nasaImages["space-weather"]} />
      </section>

      <section>
        <div className="mb-7">
          <div className="flex items-center gap-3">
            <Activity className="text-orange-400" size={22} />

            <h2 className="text-2xl font-bold text-white">
              Recent Solar Events
            </h2>
          </div>

          <p className="mt-2 text-sm text-slate-400">
            Recent solar flare observations from NASA DONKI.
          </p>
        </div>

        {loading ? (
          <Loading />
        ) : events.length ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {events.map((event, index) => (
              <WeatherCard
                key={event.flrID || index}
                event={event}
              />
            ))}
          </div>
        ) : (
          <div className="glass-card rounded-2xl p-8 text-center">
            <p className="text-slate-400">
              Live solar event information is currently unavailable.
              You can still explore the solar image collection above.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}