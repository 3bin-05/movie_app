import React from 'react';
import { Film, Heart } from 'lucide-react';

interface HeaderProps {
  onShowFavorites: () => void;
  favoritesCount: number;
}

export const Header: React.FC<HeaderProps> = ({ onShowFavorites, favoritesCount }) => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl">
              <Film className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 
                         bg-clip-text text-transparent">
              MovieFinder
            </h1>
          </div>

          {/* Favorites Button */}
          <button
            onClick={onShowFavorites}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-red-500 to-pink-500 
                     text-white rounded-xl hover:from-red-600 hover:to-pink-600 
                     transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            <Heart className="h-4 w-4 fill-current" />
            <span className="font-medium">Favorites</span>
            {favoritesCount > 0 && (
              <span className="bg-white/20 px-2 py-0.5 rounded-full text-xs font-bold">
                {favoritesCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};