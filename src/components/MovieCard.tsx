import React from 'react';
import { Calendar, Film, Heart } from 'lucide-react';
import { Movie } from '../types/movie';

interface MovieCardProps {
  movie: Movie;
  onClick: () => void;
  onToggleFavorite: () => void;
  isFavorite: boolean;
}

export const MovieCard: React.FC<MovieCardProps> = ({ 
  movie, 
  onClick, 
  onToggleFavorite, 
  isFavorite 
}) => {
  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleFavorite();
  };

  return (
    <div 
      onClick={onClick}
      className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 
               cursor-pointer transform hover:scale-105 overflow-hidden group"
    >
      <div className="relative overflow-hidden">
        <img
          src={movie.Poster !== 'N/A' ? movie.Poster : '/api/placeholder/300/400'}
          alt={movie.Title}
          className="w-full h-80 object-cover transition-transform duration-300 group-hover:scale-110"
          onError={(e) => {
            e.currentTarget.src = 'https://images.pexels.com/photos/7234237/pexels-photo-7234237.jpeg?auto=compress&cs=tinysrgb&w=300&h=400&fit=crop';
          }}
        />
        <button
          onClick={handleFavoriteClick}
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-sm transition-all duration-200
                     ${isFavorite 
                       ? 'bg-red-500 text-white shadow-lg' 
                       : 'bg-white/80 text-gray-600 hover:bg-red-500 hover:text-white'
                     }`}
        >
          <Heart className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} />
        </button>
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 
                      group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      
      <div className="p-4">
        <h3 className="font-bold text-lg text-gray-900 mb-2 line-clamp-2 leading-tight">
          {movie.Title}
        </h3>
        
        <div className="flex items-center justify-between text-sm text-gray-600">
          <div className="flex items-center gap-1">
            <Calendar className="h-4 w-4" />
            <span>{movie.Year}</span>
          </div>
          
          <div className="flex items-center gap-1">
            <Film className="h-4 w-4" />
            <span className="capitalize">{movie.Type}</span>
          </div>
        </div>
      </div>
    </div>
  );
};