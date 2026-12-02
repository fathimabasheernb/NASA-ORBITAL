import { useEffect, useState } from "react";
import { getAPOD } from "../services/nasaApi";
import Loading from "../components/Loading";
import useFavorites from "../hooks/useFavourites";
import NASAImageGrid from "../components/NASAImageGrid";
import nasaImages from "../data/nasaImages.json";
import { Heart, Telescope } from "lucide-react";

export default function Astronomy() {
  const [apod, setApod] = useState(null);
  const [loading, setLoading] = useState(true);

  const { toggleFavorite, isFavorite } = useFavorites();

  // Get the correct image URL
  const apodImage = apod?.hdurl || apod?.url;

  useEffect(() => {
    getAPOD()
      .then(setApod)
      .catch((error) => {
        console.error("Astronomy API Error:", error);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="mx-auto min-h-screen max-w-[1400px] px-5 py-12 sm:px-8 lg:px-10">

      {/* PAGE HEADER */}
      <section className="mb-12">
        <div className="flex items-center gap-3 text-purple-400">
          <Telescope size={22} />

          <span className="text-xs font-semibold uppercase tracking-[0.25em]">
            Discover the Universe
          </span>
        </div>

        <h1 className="space-font mt-4 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
          Astronomy Explorer
        </h1>

        <p className="mt-4 max-w-2xl leading-7 text-slate-400">
          Explore galaxies, distant stars, nebulae and extraordinary
          discoveries from across the universe.
        </p>
      </section>

      {/* ASTRONOMY PICTURE OF THE DAY */}
      <section className="mb-16">
        <div className="mb-7">
          <h2 className="text-2xl font-bold text-white">
            Astronomy Picture of the Day
          </h2>

          <p className="mt-2 text-sm text-slate-400">
            A daily view of our fascinating universe.
          </p>
        </div>

        {loading ? (
          <Loading />
        ) : apod && apodImage ? (
          <article className="glass-card overflow-hidden rounded-3xl">
            <div className="relative">
              <img
                src={apodImage}
                alt={apod.title}
                className="max-h-[650px] min-h-[260px] w-full object-cover"
              />

              <span className="absolute bottom-5 left-5 rounded-full border border-white/20 bg-black/50 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md">
                NASA DAILY FEATURE
              </span>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex items-start justify-between gap-5">
                <div>
                  <h3 className="text-xl font-bold text-white sm:text-2xl">
                    {apod.title}
                  </h3>

                  <p className="mt-3 text-sm text-purple-300">
                    {apod.date}
                  </p>
                </div>

                <button
                  onClick={() =>
                    toggleFavorite({
                      id: "apod",
                      title: apod.title,
                      image: apodImage,
                      description: apod.explanation,
                    })
                  }
                  aria-label="Save astronomy picture"
                  className="rounded-full border border-white/10 bg-white/5 p-3 text-red-400 transition hover:bg-red-400/10"
                >
                  <Heart
                    fill={isFavorite("apod") ? "currentColor" : "none"}
                  />
                </button>
              </div>

              <p className="mt-6 text-sm leading-8 text-slate-300">
                {apod.explanation}
              </p>

              {apod.copyright && (
                <p className="mt-5 text-xs text-slate-500">
                  Copyright: {apod.copyright}
                </p>
              )}
            </div>
          </article>
        ) : (
          <div className="glass-card rounded-2xl p-6 text-slate-400">
            Today's astronomy picture is unavailable. Explore the
            image collection below instead.
          </div>
        )}
      </section>

      {/* SPACE IMAGE COLLECTION */}
      <section>
        <div className="mb-7">
          <h2 className="text-2xl font-bold text-white">
            Explore the Universe
          </h2>

          <p className="mt-2 text-sm text-slate-400">
            A collection of galaxies, nebulae and deep-space photography.
          </p>
        </div>

        <NASAImageGrid images={nasaImages.astronomy} />
      </section>

    </main>
  );
}