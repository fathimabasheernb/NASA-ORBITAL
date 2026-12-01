import useFavorites from "../hooks/useFavourites";
import GalleryCard from "../components/GalleryCard";
import { Heart, Trash2 } from "lucide-react";

export default function Favorites() {
  const { favorites, toggleFavorite } = useFavorites();

  return (
    <main className="mx-auto max-w-[1500px] px-6 py-12">
      <div className="mb-8 flex items-center gap-4">
        <Heart size={32} className="text-purple-400" />

        <div>
          <h1 className="space-font text-3xl font-bold">
            My Favorites
          </h1>

          <p className="mt-2 text-sm text-slate-400">
            Your saved cosmic discoveries.
          </p>
        </div>
      </div>

      {favorites.length ? (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {favorites.map((item) => (
            <div key={item.id}>
              <GalleryCard item={item} />

              <button
                onClick={() => toggleFavorite(item)}
                className="mt-3 flex items-center gap-2 text-sm text-red-400"
              >
                <Trash2 size={16} />
                Remove from favorites
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="glass-card rounded-2xl py-16 text-center">
          <Heart
            size={45}
            className="mx-auto mb-5 text-purple-400"
          />

          <h2 className="text-xl font-bold">
            No favorites yet
          </h2>

          <p className="mt-2 text-sm text-slate-400">
            Save your favorite cosmic discoveries to see them here.
          </p>
        </div>
      )}
    </main>
  );
}