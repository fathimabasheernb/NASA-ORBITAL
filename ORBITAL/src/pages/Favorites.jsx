import useFavorites from "../hooks/useFavourites";
import GalleryCard from "../components/GalleryCard";
import { Heart, Trash2, Sparkles } from "lucide-react";

export default function Favorites() {
  const { favorites, toggleFavorite } = useFavorites();

  return (
    <main className="mx-auto min-h-screen max-w-[1400px] px-5 py-12 sm:px-8 lg:px-10">

      <section className="mb-12">
        <div className="flex items-center gap-3 text-purple-400">
          <Heart size={23} />
          <span className="text-xs font-semibold uppercase tracking-[0.25em]">
            Your Collection
          </span>
        </div>

        <h1 className="space-font mt-4 text-3xl font-bold text-white sm:text-4xl">
          My Favorites
        </h1>

        <p className="mt-3 text-slate-400">
          Your saved cosmic discoveries, all in one place.
        </p>

        <p className="mt-3 text-sm text-purple-300">
          {favorites.length} saved {favorites.length === 1 ? "item" : "items"}
        </p>
      </section>

      {favorites.length ? (
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 xl:grid-cols-3">
          {favorites.map((item) => (
            <div key={item.id} className="space-y-3">
              <GalleryCard item={item} />

              <button
                onClick={() => toggleFavorite(item)}
                className="flex items-center gap-2 rounded-lg border border-red-400/20 bg-red-400/5 px-4 py-2.5 text-sm text-red-400 transition hover:bg-red-400/10"
              >
                <Trash2 size={16} />
                Remove from favorites
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="glass-card flex min-h-[350px] flex-col items-center justify-center rounded-3xl px-6 py-16 text-center">
          <div className="mb-6 rounded-full bg-purple-500/10 p-6">
            <Heart size={42} className="text-purple-400" />
          </div>

          <h2 className="text-2xl font-bold text-white">
            Your universe is waiting
          </h2>

          <p className="mt-3 max-w-md text-sm leading-7 text-slate-400">
            You haven't saved any discoveries yet. Explore astronomy
            pictures and NASA gallery images, then save your favorites here.
          </p>

          <Sparkles size={20} className="mt-6 text-purple-400" />
        </div>
      )}
    </main>
  );
}