import React, { useState, useEffect } from 'react';
import { X, Calendar, Clock, Star, Award, Heart, Users, Globe, Languages } from 'lucide-react';
import { MovieDetails } from '../types/movie';
import { getMovieDetails } from '../utils/api';

interface MovieModalProps {
  imdbID: string;
  isOpen: boolean;
  onClose: () => void;
  onToggleFavorite: () => void;
  isFavorite: boolean;
}

export const MovieModal: React.FC<MovieModalProps> = ({ 
  imdbID, 
  isOpen, 
  onClose, 
  onToggleFavorite, 
  isFavorite 
}) => {
  const [movie, setMovie] = useState<MovieDetails | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen && imdbID) {
      fetchMovieDetails();
    }
  }, [isOpen, imdbID]);

  const fetchMovieDetails = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const details = await getMovieDetails(imdbID);
      setMovie(details);
    } catch (err) {
      setError('Failed to load movie details');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-auto shadow-2xl
                    transform transition-all duration-300 animate-in fade-in zoom-in-95">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h2 className="text-2xl font-bold text-gray-900">Movie Details</h2>
          <div className="flex items-center gap-2">
            <button
              onClick={onToggleFavorite}
              className={`p-2 rounded-full transition-all duration-200 ${
                isFavorite
                  ? 'bg-red-500 text-white shadow-lg hover:bg-red-600'
                  : 'bg-gray-100 text-gray-600 hover:bg-red-500 hover:text-white'
              }`}
            >
              <Heart className={`h-5 w-5 ${isFavorite ? 'fill-current' : ''}`} />
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 
                       transition-colors duration-200"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {loading && (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
            </div>
          )}

          {error && (
            <div className="text-center py-12">
              <p className="text-red-500 text-lg">{error}</p>
            </div>
          )}

          {movie && !loading && (
            <div className="grid md:grid-cols-3 gap-8">
              {/* Poster */}
              <div className="md:col-span-1">
                <img
                  src={movie.Poster !== 'N/A' ? movie.Poster : 'https://images.pexels.com/photos/7234237/pexels-photo-7234237.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&fit=crop'}
                  alt={movie.Title}
                  className="w-full rounded-2xl shadow-lg"
                  onError={(e) => {
                    e.currentTarget.src = 'https://images.pexels.com/photos/7234237/pexels-photo-7234237.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&fit=crop';
                  }}
                />
              </div>

              {/* Details */}
              <div className="md:col-span-2 space-y-6">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">{movie.Title}</h1>
                  
                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-4">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <span>{movie.Year} • {movie.Released}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>{movie.Runtime}</span>
                    </div>
                    {movie.imdbRating !== 'N/A' && (
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span>{movie.imdbRating}/10</span>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {movie.Genre.split(', ').map((genre) => (
                      <span
                        key={genre}
                        className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium"
                      >
                        {genre}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Plot</h3>
                    <p className="text-gray-700 leading-relaxed">{movie.Plot}</p>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-medium text-gray-900 mb-1 flex items-center gap-2">
                        <Users className="h-4 w-4" />
                        Director
                      </h4>
                      <p className="text-gray-700">{movie.Director}</p>
                    </div>
                    
                    <div>
                      <h4 className="font-medium text-gray-900 mb-1 flex items-center gap-2">
                        <Users className="h-4 w-4" />
                        Writers
                      </h4>
                      <p className="text-gray-700">{movie.Writer}</p>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-gray-900 mb-1 flex items-center gap-2">
                      <Users className="h-4 w-4" />
                      Cast
                    </h4>
                    <p className="text-gray-700">{movie.Actors}</p>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-medium text-gray-900 mb-1 flex items-center gap-2">
                        <Globe className="h-4 w-4" />
                        Country
                      </h4>
                      <p className="text-gray-700">{movie.Country}</p>
                    </div>
                    
                    <div>
                      <h4 className="font-medium text-gray-900 mb-1 flex items-center gap-2">
                        <Languages className="h-4 w-4" />
                        Language
                      </h4>
                      <p className="text-gray-700">{movie.Language}</p>
                    </div>
                  </div>

                  {movie.Awards !== 'N/A' && (
                    <div>
                      <h4 className="font-medium text-gray-900 mb-1 flex items-center gap-2">
                        <Award className="h-4 w-4" />
                        Awards
                      </h4>
                      <p className="text-gray-700">{movie.Awards}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};