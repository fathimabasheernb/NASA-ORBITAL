import { useEffect, useState } from "react";
import { getEarthImages } from "../services/nasaApi";
import EarthCard from "../components/EarthCard";
import NASAImageGrid from "../components/NASAImageGrid";
import Loading from "../components/Loading";
import nasaImages from "../data/nasaImages.json";
import { Globe } from "lucide-react";

export default function Earth() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getEarthImages()
      .then((data) => {
        setImages(
          data.images?.length ? data.images : nasaImages.earth
        );
      })
      .catch((error) => {
        console.error(error);
        setImages(nasaImages.earth);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="mx-auto min-h-screen max-w-[1400px] px-5 py-12 sm:px-8 lg:px-10">

      <section className="mb-12">
        <div className="flex items-center gap-3 text-green-400">
          <Globe size={22} />
          <span className="text-xs font-semibold uppercase tracking-[0.25em]">
            Our Home Planet
          </span>
        </div>

        <h1 className="space-font mt-4 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
          Earth from Orbit
        </h1>

        <p className="mt-4 max-w-2xl leading-7 text-slate-400">
          Experience the beauty of our planet through satellite
          imagery and observations from space.
        </p>
      </section>

      <section className="mb-16">
        <div className="mb-7">
          <h2 className="text-2xl font-bold text-white">
            Earth Observation
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Satellite imagery and views of our planet.
          </p>
        </div>

        {loading ? (
          <Loading />
        ) : images.length ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {images.map((image) => (
              <EarthCard key={image.id} image={image} />
            ))}
          </div>
        ) : (
          <p className="text-slate-400">
            Earth imagery is currently unavailable.
          </p>
        )}
      </section>

      <section>
        <div className="mb-7">
          <h2 className="text-2xl font-bold text-white">
            Explore Our Planet
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Discover Earth photography from NASA's collection.
          </p>
        </div>

        <NASAImageGrid images={nasaImages.earth} />
      </section>
    </main>
  );
}