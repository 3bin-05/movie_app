import { useState, useEffect } from 'react';
import { getFavorites, addToFavorites, removeFromFavorites, isFavorite } from '../utils/localStorage';

export const useFavorites = () => {
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    setFavorites(getFavorites());
  }, []);

  const toggleFavorite = (imdbID: string) => {
    if (isFavorite(imdbID)) {
      removeFromFavorites(imdbID);
    } else {
      addToFavorites(imdbID);
    }
    setFavorites(getFavorites());
  };

  const checkIsFavorite = (imdbID: string) => {
    return favorites.includes(imdbID);
  };

  return {
    favorites,
    toggleFavorite,
    isFavorite: checkIsFavorite,
  };
};