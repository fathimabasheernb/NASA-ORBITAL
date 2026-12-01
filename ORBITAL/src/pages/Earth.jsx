import { useEffect, useState } from "react";
import { getEarthImages } from "../services/nasaApi";
import EarthCard from "../components/EarthCard";
import Loading from "../components/Loading";

export default function Earth() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getEarthImages()
      .then(setImages)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="mx-auto max-w-[1500px] px-6 py-12">
      <h1 className="space-font text-3xl font-bold">
        Earth from Orbit
      </h1>

      <p className="mt-3 mb-8 text-slate-400">
        Explore natural-color images of Earth from NASA's EPIC instrument.
      </p>

      {loading ? (
        <Loading />
      ) : images.length ? (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {images.map((image) => (
            <EarthCard
              key={image.identifier}
              image={image}
            />
          ))}
        </div>
      ) : (
        <p className="text-slate-400">
          No Earth imagery is currently available.
        </p>
      )}
    </main>
  );
}