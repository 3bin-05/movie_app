import React, { useState, useEffect } from 'react';
import { Heart, X } from 'lucide-react';
import { Movie } from '../types/movie';
import { getFavorites } from '../utils/localStorage';
import { getMovieDetails } from '../utils/api';
import { MovieCard } from './MovieCard';

interface FavoritesListProps {
  isOpen: boolean;
  onClose: () => void;
  onMovieClick: (imdbID: string) => void;
  onToggleFavorite: (imdbID: string) => void;
  isFavorite: (imdbID: string) => boolean;
}

export const FavoritesList: React.FC<FavoritesListProps> = ({
  isOpen,
  onClose,
  onMovieClick,
  onToggleFavorite,
  isFavorite,
}) => {
  const [favoriteMovies, setFavoriteMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      loadFavoriteMovies();
    }
  }, [isOpen]);

  const loadFavoriteMovies = async () => {
    setLoading(true);
    const favoriteIds = getFavorites();
    
    try {
      const moviePromises = favoriteIds.map(id => getMovieDetails(id));
      const movies = await Promise.all(moviePromises);
      setFavoriteMovies(movies);
    } catch (error) {
      console.error('Error loading favorite movies:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-3xl max-w-6xl w-full max-h-[90vh] overflow-auto shadow-2xl">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100 sticky top-0 bg-white rounded-t-3xl">
          <div className="flex items-center gap-3">
            <Heart className="h-6 w-6 text-red-500 fill-current" />
            <h2 className="text-2xl font-bold text-gray-900">Your Favorites</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 
                     transition-colors duration-200"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {loading && (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
            </div>
          )}

          {!loading && favoriteMovies.length === 0 && (
            <div className="text-center py-12">
              <Heart className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <p className="text-xl font-medium text-gray-500 mb-2">No favorites yet</p>
              <p className="text-gray-400">Start adding movies to your favorites to see them here!</p>
            </div>
          )}

          {!loading && favoriteMovies.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {favoriteMovies.map((movie) => (
                <MovieCard
                  key={movie.imdbID}
                  movie={movie}
                  onClick={() => onMovieClick(movie.imdbID)}
                  onToggleFavorite={() => onToggleFavorite(movie.imdbID)}
                  isFavorite={isFavorite(movie.imdbID)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};