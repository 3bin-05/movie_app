import React, { useState } from 'react';
import { Header } from './components/Header';
import { SearchBar } from './components/SearchBar';
import { MovieCard } from './components/MovieCard';
import { MovieModal } from './components/MovieModal';
import { Pagination } from './components/Pagination';
import { FavoritesList } from './components/FavoritesList';
import { LoadingSpinner } from './components/LoadingSpinner';
import { ErrorMessage } from './components/ErrorMessage';
import { WelcomeMessage } from './components/WelcomeMessage';
import { useMovies } from './hooks/useMovies';
import { useFavorites } from './hooks/useFavorites';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedMovieId, setSelectedMovieId] = useState<string | null>(null);
  const [showFavorites, setShowFavorites] = useState(false);

  const { movies, loading, error, totalResults } = useMovies(searchQuery, currentPage);
  const { favorites, toggleFavorite, isFavorite } = useFavorites();

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleMovieClick = (imdbID: string) => {
    setSelectedMovieId(imdbID);
  };

  const handleCloseModal = () => {
    setSelectedMovieId(null);
  };

  const handleToggleFavorite = (imdbID: string) => {
    toggleFavorite(imdbID);
  };

  const handleShowFavorites = () => {
    setShowFavorites(true);
  };

  const handleCloseFavorites = () => {
    setShowFavorites(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <Header 
        onShowFavorites={handleShowFavorites}
        favoritesCount={favorites.length}
      />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <SearchBar onSearch={handleSearch} loading={loading} />

        {!searchQuery && <WelcomeMessage />}
        
        {loading && <LoadingSpinner />}
        
        {error && !loading && <ErrorMessage message={error} />}
        
        {movies.length > 0 && !loading && (
          <>
            <div className="mb-6">
              <p className="text-gray-600 text-center">
                Found {totalResults.toLocaleString()} results for "{searchQuery}"
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
              {movies.map((movie) => (
                <MovieCard
                  key={movie.imdbID}
                  movie={movie}
                  onClick={() => handleMovieClick(movie.imdbID)}
                  onToggleFavorite={() => handleToggleFavorite(movie.imdbID)}
                  isFavorite={isFavorite(movie.imdbID)}
                />
              ))}
            </div>
            
            <Pagination
              currentPage={currentPage}
              totalResults={totalResults}
              resultsPerPage={10}
              onPageChange={handlePageChange}
            />
          </>
        )}
      </main>

      {/* Movie Details Modal */}
      {selectedMovieId && (
        <MovieModal
          imdbID={selectedMovieId}
          isOpen={!!selectedMovieId}
          onClose={handleCloseModal}
          onToggleFavorite={() => handleToggleFavorite(selectedMovieId)}
          isFavorite={isFavorite(selectedMovieId)}
        />
      )}

      {/* Favorites Modal */}
      <FavoritesList
        isOpen={showFavorites}
        onClose={handleCloseFavorites}
        onMovieClick={handleMovieClick}
        onToggleFavorite={handleToggleFavorite}
        isFavorite={isFavorite}
      />
    </div>
  );
}

export default App;