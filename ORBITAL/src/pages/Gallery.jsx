import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, Images } from "lucide-react";

import { searchNASAImages } from "../services/nasaApi";
import GalleryCard from "../components/GalleryCard";
import NASAImageGrid from "../components/NASAImageGrid";
import Loading from "../components/Loading";
import nasaImages from "../data/nasaImages.json";

export default function Gallery() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [query, setQuery] = useState(
    searchParams.get("q") || "space"
  );

  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);

  const searchImages = async (term) => {
    setLoading(true);

    try {
      const data = await searchNASAImages(term);

      const results = (data.collection?.items || [])
        .map((item) => ({
          id: item.data?.[0]?.nasa_id,
          title: item.data?.[0]?.title,
          description: item.data?.[0]?.description,
          image: item.links?.find(
            (link) => link.rel === "preview"
          )?.href,
          date: item.data?.[0]?.date_created,
          credit: "NASA",
        }))
        .filter((item) => item.id && item.image);

      setImages(results);
    } catch (error) {
      console.error("Gallery search error:", error);
      setImages([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const term = searchParams.get("q") || "space";
    setQuery(term);
    searchImages(term);
  }, [searchParams]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (query.trim()) {
      setSearchParams({ q: query.trim() });
    }
  };

  const localGallery = Object.values(nasaImages).flat();

  return (
    <main className="mx-auto min-h-screen max-w-[1400px] px-5 py-12 sm:px-8 lg:px-10">

      <section className="mb-10">
        <div className="flex items-center gap-3 text-purple-400">
          <Images size={22} />
          <span className="text-xs font-semibold uppercase tracking-[0.25em]">
            Visual Space Exploration
          </span>
        </div>

        <h1 className="space-font mt-4 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
          NASA Image Gallery
        </h1>

        <p className="mt-4 max-w-2xl leading-7 text-slate-400">
          Explore breathtaking images of galaxies, planets, stars,
          nebulae and other discoveries from NASA.
        </p>
      </section>

      <form
        onSubmit={handleSubmit}
        className="mb-12 flex w-full max-w-2xl items-center gap-3 rounded-2xl border border-white/10 bg-slate-900/70 p-2 backdrop-blur-xl"
      >
        <Search className="ml-3 shrink-0 text-slate-400" size={20} />

        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search galaxies, planets, stars..."
          className="min-w-0 flex-1 bg-transparent px-2 py-3 text-sm text-white outline-none placeholder:text-slate-500"
        />

        <button
          type="submit"
          className="rounded-xl bg-purple-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-purple-500"
        >
          Search
        </button>
      </form>

      <section>
        <div className="mb-7">
          <h2 className="text-2xl font-bold text-white">
            {images.length ? `Results for "${query}"` : "Featured Space Images"}
          </h2>

          <p className="mt-2 text-sm text-slate-400">
            {images.length
              ? `${images.length} NASA images found`
              : "Browse your downloaded NASA image collection."}
          </p>
        </div>

        {loading ? (
          <Loading />
        ) : images.length ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {images.map((item) => (
              <GalleryCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <NASAImageGrid images={localGallery} />
        )}
      </section>
    </main>
  );
}