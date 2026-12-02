import { useEffect, useState } from "react";
import nasaImages from "../data/nasaImages.json";

import {
  getAPOD,
  getAsteroids,
  getEarthImages,
  getSolarFlares,
  searchNASAImages,
} from "../services/nasaApi";

import useFavorites from "../hooks/useFavourites";

import Hero from "../components/Hero";
import StatsCards from "../components/StatsCards";
import Loading from "../components/Loading";

import {
  ArrowRight,
  Heart,
  CalendarDays,
  Telescope,
  Orbit,
  Globe,
  Sun,
  AlertCircle,
} from "lucide-react";

import { Link } from "react-router-dom";

const fallbackImages = {
  astronomy:
    "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=900",
  asteroids:
    "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=900",
  earth:
    "https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?w=900",
};

const categoryStyles = {
  purple: {
    badge: "bg-purple-500/20 text-purple-300 border-purple-400/30",
    link: "text-purple-400",
  },
  blue: {
    badge: "bg-blue-500/20 text-blue-300 border-blue-400/30",
    link: "text-blue-400",
  },
  green: {
    badge: "bg-green-500/20 text-green-300 border-green-400/30",
    link: "text-green-400",
  },
};

function DiscoveryCard({
  title,
  category,
  image,
  date,
  link,
  color = "purple",
  description,
  saved,
  onFavorite,
}) {
  const styles = categoryStyles[color];

  return (
    <article className="discovery-card group">
      <div className="relative h-[210px] overflow-hidden sm:h-[230px]">
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#050b18] via-transparent to-transparent" />

        <span
          className={`absolute left-4 top-4 rounded-full border px-3 py-1.5 text-xs font-semibold backdrop-blur-md ${styles.badge}`}
        >
          {category}
        </span>

        {onFavorite && (
          <button
            onClick={onFavorite}
            aria-label="Toggle favorite"
            className="absolute right-4 top-4 rounded-full border border-white/20 bg-black/50 p-2.5 text-white backdrop-blur-md transition hover:bg-red-500/20"
          >
            <Heart
              size={19}
              fill={saved ? "currentColor" : "none"}
              className={saved ? "text-red-400" : ""}
            />
          </button>
        )}
      </div>

      <div className="p-5">
        <h3 className="text-lg font-bold text-white">
          {title}
        </h3>

        <div className="mt-3 flex items-center justify-between gap-3">
          <p className="flex items-center gap-2 text-xs text-slate-400">
            <CalendarDays size={14} />
            {date || "Explore NASA discoveries"}
          </p>

          <Link
            to={link}
            className={`flex shrink-0 items-center gap-1.5 text-sm font-semibold transition hover:gap-2.5 ${styles.link}`}
          >
            Explore
            <ArrowRight size={16} />
          </Link>
        </div>

        {description && (
          <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-400">
            {description}
          </p>
        )}
      </div>
    </article>
  );
}

function EventsPanel({ events, loading }) {
  return (
    <aside className="events-panel">
      <div className="mb-6 flex items-center gap-3">
        <div className="rounded-xl bg-purple-500/15 p-2.5 text-purple-400">
          <CalendarDays size={21} />
        </div>

        <div>
          <h2 className="font-bold text-white">
            Recent Space Events
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            Latest NASA solar observations
          </p>
        </div>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-16 animate-pulse rounded-xl bg-white/5"
            />
          ))}
        </div>
      ) : events.length > 0 ? (
        <div className="space-y-1">
          {events.slice(0, 5).map((event, index) => (
            <div
              key={event.flrID || index}
              className="event-item"
            >
              <span className="mt-1.5 h-3 w-3 shrink-0 rounded-full bg-orange-400 shadow-[0_0_12px_rgba(251,146,60,0.5)]" />

              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-white">
                  {event.classType || "Solar Flare"}
                </p>

                <p className="mt-1 text-xs text-slate-400">
                  {event.beginTime
                    ? new Date(event.beginTime).toLocaleString()
                    : "Date unavailable"}
                </p>

                <p className="mt-1 truncate text-xs text-slate-500">
                  {event.sourceLocation || "Solar observation"}
                </p>
              </div>

              <Sun
                size={19}
                className="shrink-0 text-orange-400"
              />
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-white/5 bg-white/[0.03] p-5 text-center">
          <Sun
            size={30}
            className="mx-auto mb-3 text-orange-400"
          />
          <p className="text-sm text-slate-400">
            No recent solar events available.
          </p>
        </div>
      )}

      <Link
        to="/space-weather"
        className="mt-5 flex items-center justify-end gap-2 text-sm font-semibold text-purple-400 transition hover:gap-3 hover:text-purple-300"
      >
        View all events
        <ArrowRight size={16} />
      </Link>
    </aside>
  );
}

export default function Home() {
  const [apod, setApod] = useState(null);
  const [asteroids, setAsteroids] = useState([]);
  const [earthImages, setEarthImages] = useState([]);
  const [solarFlares, setSolarFlares] = useState([]);
  const [galleryImages, setGalleryImages] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { toggleFavorite, isFavorite } = useFavorites();

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    setLoading(true);
    setError("");

    const results = await Promise.allSettled([
      getAPOD(),
      getAsteroids(),
      getEarthImages(),
      getSolarFlares(),
      searchNASAImages("galaxy nebula"),
      searchNASAImages("planet earth space"),
    ]);

    const [
      apodResult,
      asteroidResult,
      earthResult,
      flareResult,
      galaxyResult,
      planetResult,
    ] = results;

    let successful = 0;

    if (apodResult.status === "fulfilled") {
      setApod(apodResult.value);
      successful++;
    } else {
      setApod(null);
      console.error("APOD Error:", apodResult.reason);
    }

    if (asteroidResult.status === "fulfilled") {
      const objects = Object.values(
        asteroidResult.value.near_earth_objects || {}
      ).flat();

      setAsteroids(objects);
      successful++;
    } else {
      setAsteroids([]);
    }

    if (earthResult.status === "fulfilled") {
      const data = earthResult.value;

      const liveEarthImages = Array.isArray(data)
        ? data
        : data?.images || [];

      setEarthImages(
        liveEarthImages.length
          ? liveEarthImages
          : nasaImages.earth || []
      );

      successful++;
    } else {
      setEarthImages(nasaImages.earth || []);
    }

    if (flareResult.status === "fulfilled") {
      setSolarFlares(
        Array.isArray(flareResult.value)
          ? flareResult.value
          : []
      );
      successful++;
    } else {
      setSolarFlares([]);
    }

    const extractImages = (result) => {
      if (result.status !== "fulfilled") return [];

      return (result.value.collection?.items || [])
        .map((item) => ({
          id: item.data?.[0]?.nasa_id,
          title: item.data?.[0]?.title,
          description: item.data?.[0]?.description,
          image: item.links?.find(
            (link) => link.rel === "preview"
          )?.href,
          date: item.data?.[0]?.date_created,
        }))
        .filter((item) => item.id && item.image);
    };

    const gallery = [
      ...extractImages(galaxyResult),
      ...extractImages(planetResult),
    ];

    setGalleryImages(
      gallery.length ? gallery : nasaImages.gallery || []
    );

    if (gallery.length) successful++;

    if (successful === 0) {
      setError(
        "NASA data is temporarily unavailable. Please try again."
      );
    }

    setLoading(false);
  };

  const astronomyImage =
    apod?.hdurl ||
    apod?.url ||
    nasaImages.astronomy?.[0]?.image ||
    fallbackImages.astronomy;

  const asteroidImage =
    nasaImages.asteroids?.[0]?.image ||
    fallbackImages.asteroids;

  const earthImage =
    nasaImages.earth?.[0]?.image ||
    fallbackImages.earth;

  const galleryHeroImage =
    galleryImages[0]?.image || astronomyImage;

  return (
    <div className="space-background min-h-screen overflow-hidden">

      {/* NAVBAR IS RENDERED BY APP */}

      <Hero
        image={galleryHeroImage}
        apod={apod}
      />

      {error && (
        <div className="mx-auto mt-5 flex max-w-[1450px] items-center gap-3 rounded-xl border border-amber-400/20 bg-amber-400/5 px-5 py-4 text-sm text-amber-300">
          <AlertCircle size={18} />
          <span className="flex-1">{error}</span>

          <button
            onClick={loadDashboard}
            className="font-semibold underline underline-offset-4"
          >
            Retry
          </button>
        </div>
      )}

      {/* STATISTICS */}
      <div className="dashboard-container mt-3">
        <StatsCards
          asteroids={asteroids}
          solarFlares={solarFlares}
          earthImages={earthImages}
          apod={apod}
          loading={loading}
        />
      </div>

      {/* MAIN DASHBOARD */}
      <main className="dashboard-container pb-16 pt-8 lg:pt-10">
        <div className="grid grid-cols-1 items-start gap-7 xl:grid-cols-[minmax(0,1fr)_340px]">

          {/* DISCOVERY AREA */}
          <section>
            <div className="mb-6 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="h-8 w-1.5 rounded-full bg-purple-500" />

                <h2 className="space-font text-xl font-bold text-white sm:text-2xl">
                  Discover the Cosmos
                </h2>
              </div>

              <Link
                to="/gallery"
                className="flex shrink-0 items-center gap-2 text-sm font-semibold text-slate-300 transition hover:text-purple-400"
              >
                Explore all
                <ArrowRight size={16} />
              </Link>
            </div>

            {loading ? (
              <Loading />
            ) : (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 2xl:grid-cols-3">
                <DiscoveryCard
                  title={apod?.title || "Astronomy Picture of the Day"}
                  category="Astronomy"
                  image={astronomyImage}
                  date={apod?.date}
                  link="/astronomy"
                  color="purple"
                  description="Explore today's featured view of the universe."
                  saved={isFavorite("apod")}
                  onFavorite={() =>
                    toggleFavorite({
                      id: "apod",
                      title: apod?.title || "Astronomy Picture of the Day",
                      image: astronomyImage,
                      description: apod?.explanation || "",
                    })
                  }
                />

                <DiscoveryCard
                  title="Near-Earth Asteroids"
                  category="Asteroids"
                  image={asteroidImage}
                  date={
                    asteroids[0]?.close_approach_data?.[0]
                      ?.close_approach_date
                  }
                  link="/asteroids"
                  color="blue"
                  description={`${asteroids.length.toLocaleString()} near-Earth objects retrieved from NASA data.`}
                />

                <DiscoveryCard
                  title="Earth from Orbit"
                  category="Earth"
                  image={earthImage}
                  date="Earth observation"
                  link="/earth"
                  color="green"
                  description="Discover our planet through satellite imagery."
                />
              </div>
            )}

            {/* GALLERY PREVIEW */}
            {!loading && galleryImages.length > 0 && (
              <div className="mt-10">
                <div className="mb-5 flex items-center justify-between">
                  <h2 className="space-font text-xl font-bold text-white">
                    Explore the Gallery
                  </h2>

                  <Link
                    to="/gallery"
                    className="text-sm font-semibold text-purple-400"
                  >
                    View gallery →
                  </Link>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {galleryImages.slice(0, 3).map((item) => (
                    <article
                      key={item.id}
                      className="discovery-card overflow-hidden"
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className="h-[180px] w-full object-cover"
                      />

                      <div className="p-4">
                        <h3 className="line-clamp-2 text-sm font-semibold text-white">
                          {item.title}
                        </h3>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </section>

          {/* SPACE EVENTS SIDEBAR */}
          <EventsPanel
            events={solarFlares}
            loading={loading}
          />
        </div>
      </main>
    </div>
  );
}