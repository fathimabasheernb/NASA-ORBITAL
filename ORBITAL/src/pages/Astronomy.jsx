import { useEffect, useState } from "react";
import { getAPOD } from "../services/nasaApi";
import Loading from "../components/Loading";
import useFavorites from "../hooks/useFavourites";
import { Heart } from "lucide-react";

export default function Astronomy() {
  const [apod, setApod] = useState(null);
  const [loading, setLoading] = useState(true);

  const { toggleFavorite, isFavorite } = useFavorites();

  useEffect(() => {
    getAPOD()
      .then(setApod)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loading />;

  if (!apod) {
    return <p className="p-10 text-slate-400">Astronomy data unavailable.</p>;
  }

  return (
    <main className="mx-auto max-w-[1200px] px-6 py-12">
      <h1 className="space-font mb-8 text-3xl font-bold">
        Astronomy Picture of the Day
      </h1>

      <div className="glass-card overflow-hidden rounded-3xl">
        <img
          src={apod.url}
          alt={apod.title}
          className="max-h-[600px] w-full object-cover"
        />

        <div className="p-7">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-2xl font-bold">{apod.title}</h2>

            <button
              onClick={() =>
                toggleFavorite({
                  id: "apod",
                  title: apod.title,
                  image: apod.url,
                  description: apod.explanation,
                })
              }
              aria-label="Save astronomy picture"
            >
              <Heart
                fill={isFavorite("apod") ? "currentColor" : "none"}
                className="text-red-400"
              />
            </button>
          </div>

          <p className="mt-3 text-sm text-purple-300">
            {apod.date}
          </p>

          <p className="mt-6 leading-8 text-slate-300">
            {apod.explanation}
          </p>

          {apod.copyright && (
            <p className="mt-5 text-xs text-slate-500">
              Copyright: {apod.copyright}
            </p>
          )}
        </div>
      </div>
    </main>
  );
}