import { useState, useEffect } from 'react';
import { Movie, SearchResponse } from '../types/movie';
import { searchMovies } from '../utils/api';

export const useMovies = (query: string, page: number) => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [totalResults, setTotalResults] = useState(0);

  useEffect(() => {
    const fetchMovies = async () => {
      if (!query.trim()) {
        setMovies([]);
        setTotalResults(0);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const response: SearchResponse = await searchMovies(query, page);
        
        if (response.Response === 'True') {
          setMovies(response.Search || []);
          setTotalResults(parseInt(response.totalResults) || 0);
        } else {
          setMovies([]);
          setTotalResults(0);
          setError(response.Error || 'No movies found');
        }
      } catch (err) {
        setError('Failed to fetch movies. Please try again.');
        setMovies([]);
        setTotalResults(0);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, [query, page]);

  return { movies, loading, error, totalResults };
};