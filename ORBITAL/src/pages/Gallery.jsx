import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search } from "lucide-react";

import { searchNASAImages } from "../services/nasaApi";
import GalleryCard from "../components/GalleryCard";
import Loading from "../components/Loading";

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
        }))
        .filter((item) => item.image);

      setImages(results);
    } catch (error) {
      console.error(error);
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

  return (
    <main className="mx-auto max-w-[1500px] px-6 py-12">
      <h1 className="space-font text-3xl font-bold">
        NASA Image Gallery
      </h1>

      <p className="mt-3 text-slate-400">
        Search and explore images from NASA's collection.
      </p>

      <form
        onSubmit={handleSubmit}
        className="my-8 flex max-w-[600px] items-center gap-3 rounded-full border border-slate-700 bg-slate-900 px-5 py-3"
      >
        <Search className="text-slate-400" size={20} />

        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search galaxies, planets, stars..."
          className="flex-1 bg-transparent text-white outline-none"
        />

        <button
          type="submit"
          className="rounded-full bg-purple-600 px-5 py-2 text-sm font-semibold"
        >
          Search
        </button>
      </form>

      {loading ? (
        <Loading />
      ) : images.length ? (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {images.map((item) => (
            <GalleryCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <p className="text-slate-400">
          No images found. Try another search.
        </p>
      )}
    </main>
  );
}