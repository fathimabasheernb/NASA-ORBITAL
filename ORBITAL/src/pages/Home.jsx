import { useEffect, useState } from "react";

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
import AstronomyCard from "../components/AstronomyCard";
import AsteroidCard from "../components/AsteroidCard";
import EarthCard from "../components/EarthCard";
import WeatherCard from "../components/WeatherCard";
import GalleryCard from "../components/GalleryCard";
import Loading from "../components/Loading";

import { ArrowRight, AlertCircle } from "lucide-react";
import { Link } from "react-router-dom";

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
      setEarthImages(earthResult.value.images || []);
      successful++;
    } else {
      setEarthImages([]);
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

    const galaxy = extractImages(galaxyResult);
    const planets = extractImages(planetResult);

    const gallery = [...galaxy, ...planets];

    setGalleryImages(gallery);

    if (gallery.length) successful++;

    if (successful === 0) {
      setError(
        "NASA data is temporarily unavailable. Please try again."
      );
    }

    setLoading(false);
  };

  // Reusable section heading
  const SectionHeading = ({ title, link, color = "purple" }) => (
    <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <h2 className="space-font text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-[34px]">
        {title}
      </h2>

      <Link
        to={link}
        className={`group inline-flex w-fit items-center gap-2 text-sm font-medium text-${color}-400 transition-all duration-300 hover:gap-3 hover:text-${color}-300`}
      >
        Explore
        <ArrowRight
          size={17}
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      </Link>
    </div>
  );

  return (
    <div className="space-background min-h-screen overflow-hidden">

      {/* HERO */}

      <Hero
        image={galleryImages[0]?.image || apod?.url}
        apod={apod}
      />

      {/* ERROR */}

      {error && (
        <div className="mx-auto mt-6 flex max-w-[1400px] items-center gap-3 rounded-xl border border-amber-400/20 bg-amber-400/5 px-5 py-4 text-sm text-amber-300">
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

      <div className="mx-auto w-full max-w-[1400px] px-5 pt-8 sm:px-8 lg:px-10">
        <StatsCards
          asteroids={asteroids}
          solarFlares={solarFlares}
          earthImages={earthImages}
          apod={apod}
          loading={loading}
        />
      </div>

      {/* MAIN CONTENT */}

      <main className="mx-auto w-full max-w-[1400px] space-y-16 px-5 pb-20 pt-12 sm:px-8 lg:space-y-20 lg:px-10 lg:pt-16">

        {/* ASTRONOMY */}

        <section>
          <SectionHeading
            title="Astronomy Picture of the Day"
            link="/astronomy"
          />

          {loading ? (
            <Loading />
          ) : apod ? (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <AstronomyCard
                apod={apod}
                saved={isFavorite("apod")}
                onFavorite={() =>
                  toggleFavorite({
                    id: "apod",
                    title: apod.title,
                    image: apod.url,
                    description: apod.explanation,
                  })
                }
              />
            </div>
          ) : (
            <p className="text-sm text-slate-400">
              Astronomy data is unavailable.
            </p>
          )}
        </section>

        {/* ASTEROIDS */}

        <section>
          <SectionHeading
            title="Near-Earth Asteroids"
            link="/asteroids"
            color="blue"
          />

          {loading ? (
            <Loading />
          ) : asteroids.length ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
              {asteroids.slice(0, 3).map((asteroid) => (
                <AsteroidCard
                  key={asteroid.id}
                  asteroid={asteroid}
                />
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-400">
              No asteroid information is available.
            </p>
          )}
        </section>

        {/* EARTH */}

        <section>
          <SectionHeading
            title="Earth from Orbit"
            link="/earth"
            color="green"
          />

          {loading ? (
            <Loading />
          ) : earthImages.length ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
              {earthImages.slice(0, 3).map((image) => (
                <EarthCard
                  key={image.id}
                  image={image}
                />
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-400">
              Earth imagery is currently unavailable.
            </p>
          )}
        </section>

        {/* SPACE WEATHER */}

        <section>
          <SectionHeading
            title="Recent Space Events"
            link="/space-weather"
            color="orange"
          />

          {loading ? (
            <Loading />
          ) : solarFlares.length ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
              {solarFlares.slice(0, 4).map((event, index) => (
                <WeatherCard
                  key={event.flrID || index}
                  event={event}
                />
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-400">
              No recent solar flare events available.
            </p>
          )}
        </section>

        {/* GALLERY */}

        <section>
          <SectionHeading
            title="Explore the Gallery"
            link="/gallery"
          />

          {loading ? (
            <Loading />
          ) : galleryImages.length ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
              {galleryImages.slice(0, 3).map((item) => (
                <GalleryCard
                  key={item.id}
                  item={item}
                />
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-400">
              No gallery images available.
            </p>
          )}
        </section>

      </main>
    </div>
  );
}