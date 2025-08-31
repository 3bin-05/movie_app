export const getFavorites = (): string[] => {
  try {
    const favorites = localStorage.getItem('movieFavorites');
    return favorites ? JSON.parse(favorites) : [];
  } catch (error) {
    console.error('Error getting favorites from localStorage:', error);
    return [];
  }
};

export const saveFavorites = (favorites: string[]): void => {
  try {
    localStorage.setItem('movieFavorites', JSON.stringify(favorites));
  } catch (error) {
    console.error('Error saving favorites to localStorage:', error);
  }
};

export const addToFavorites = (imdbID: string): void => {
  const favorites = getFavorites();
  if (!favorites.includes(imdbID)) {
    favorites.push(imdbID);
    saveFavorites(favorites);
  }
};

export const removeFromFavorites = (imdbID: string): void => {
  const favorites = getFavorites();
  const updatedFavorites = favorites.filter(id => id !== imdbID);
  saveFavorites(updatedFavorites);
};

export const isFavorite = (imdbID: string): boolean => {
  const favorites = getFavorites();
  return favorites.includes(imdbID);
};