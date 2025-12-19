import React, { createContext, useContext, useState, useCallback, useEffect } from "react";
import { Book } from "@/lib/data";
import { toast } from "sonner";

interface FavoritesContextType {
  favorites: Book[];
  addToFavorites: (book: Book) => void;
  removeFromFavorites: (bookId: string) => void;
  toggleFavorite: (book: Book) => void;
  isFavorite: (bookId: string) => boolean;
  clearFavorites: () => void;
  favoritesCount: number;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

const FAVORITES_STORAGE_KEY = "novel-haven-favorites";

export const FavoritesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [favorites, setFavorites] = useState<Book[]>([]);

  // Load favorites from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(FAVORITES_STORAGE_KEY);
      if (stored) {
        setFavorites(JSON.parse(stored));
      }
    } catch (error) {
      console.error("Error loading favorites from localStorage:", error);
    }
  }, []);

  // Save favorites to localStorage whenever favorites change
  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
    } catch (error) {
      console.error("Error saving favorites to localStorage:", error);
    }
  }, [favorites]);

  const addToFavorites = useCallback((book: Book) => {
    setFavorites((prev) => {
      if (prev.some((fav) => fav.id === book.id)) {
        return prev; // Already in favorites
      }
      toast.success(`Added "${book.title}" to favorites`);
      return [...prev, book];
    });
  }, []);

  const removeFromFavorites = useCallback((bookId: string) => {
    setFavorites((prev) => {
      const book = prev.find((fav) => fav.id === bookId);
      if (book) {
        toast.info(`Removed "${book.title}" from favorites`);
      }
      return prev.filter((fav) => fav.id !== bookId);
    });
  }, []);

  const toggleFavorite = useCallback((book: Book) => {
    setFavorites((prev) => {
      const isCurrentlyFavorite = prev.some((fav) => fav.id === book.id);
      if (isCurrentlyFavorite) {
        toast.info(`Removed "${book.title}" from favorites`);
        return prev.filter((fav) => fav.id !== book.id);
      } else {
        toast.success(`Added "${book.title}" to favorites`);
        return [...prev, book];
      }
    });
  }, []);

  const isFavorite = useCallback((bookId: string) => {
    return favorites.some((fav) => fav.id === bookId);
  }, [favorites]);

  const clearFavorites = useCallback(() => {
    setFavorites([]);
    toast.success("Favorites cleared");
  }, []);

  const favoritesCount = favorites.length;

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        addToFavorites,
        removeFromFavorites,
        toggleFavorite,
        isFavorite,
        clearFavorites,
        favoritesCount,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error("useFavorites must be used within a FavoritesProvider");
  }
  return context;
};
