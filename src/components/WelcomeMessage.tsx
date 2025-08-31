import React from 'react';
import { Search, Film } from 'lucide-react';

export const WelcomeMessage: React.FC = () => {
  return (
    <div className="text-center py-16 max-w-2xl mx-auto">
      <div className="mb-8">
        <div className="flex justify-center mb-6">
          <div className="p-4 bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl">
            <Film className="h-12 w-12 text-white" />
          </div>
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Discover Amazing Movies
        </h2>
        <p className="text-lg text-gray-600 leading-relaxed">
          Search through millions of movies, TV shows, and episodes. 
          Save your favorites and explore detailed information about your next watch.
        </p>
      </div>
      
      <div className="flex items-center justify-center gap-2 text-blue-600">
        <Search className="h-5 w-5" />
        <span className="font-medium">Start by searching for a movie above</span>
      </div>
    </div>
  );
};