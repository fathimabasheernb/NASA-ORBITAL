import { useEffect, useState } from "react";

const STORAGE_KEY = "orbital-favorites";

export default function useFavorites() {
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    } catch {
      return [];
    }
  });

  // Save favorites whenever they change
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(favorites)
      );
    } catch (error) {
      console.error("Unable to save favorites:", error);
    }
  }, [favorites]);

  // Add or remove a favorite
  const toggleFavorite = (item) => {
    if (!item?.id) {
      console.error("Favorite item must have an ID.");
      return;
    }

    setFavorites((current) => {
      const exists = current.some(
        (favorite) => favorite.id === item.id
      );

      if (exists) {
        return current.filter(
          (favorite) => favorite.id !== item.id
        );
      }

      return [...current, item];
    });
  };

  // Check whether an item is already a favorite
  const isFavorite = (id) => {
    return favorites.some((item) => item.id === id);
  };

  return {
    favorites,
    toggleFavorite,
    isFavorite,
  };
}