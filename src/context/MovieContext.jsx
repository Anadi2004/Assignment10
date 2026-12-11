import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { searchMovies, getMovieDetails } from '../api/omdb';
import { useDebounce } from '../hooks/useDebounce';

const MovieContext = createContext();

const FAVORITES_STORAGE_KEY = 'movietracker_favorites';

export function MovieProvider({ children }) {
  // Search query & filters
  const [searchTerm, setSearchTerm] = useState('Inception');
  const [filterType, setFilterType] = useState(''); // '', 'movie', 'series', 'episode'
  const [filterYear, setFilterYear] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  // Debounce the search term to optimize API calls (500ms delay)
  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  // Results & status
  const [movies, setMovies] = useState([]);
  const [totalResults, setTotalResults] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Movie Details Modal
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [detailsError, setDetailsError] = useState(null);

  // Active view tab ('search' | 'favorites')
  const [activeTab, setActiveTab] = useState('search');

  // Favorites (persisted in localStorage)
  const [favorites, setFavorites] = useState(() => {
    try {
      const stored = localStorage.getItem(FAVORITES_STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  // Persist favorites on change
  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
    } catch (e) {
      console.error('Failed to save favorites to localStorage', e);
    }
  }, [favorites]);

  // Execute search when debounced term, page, or filters change
  const performSearch = useCallback(async (query, page, type, year) => {
    if (!query || !query.trim()) {
      setMovies([]);
      setTotalResults(0);
      setError(null);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const data = await searchMovies({ query, page, type, year });
      if (data.Response === 'True') {
        setMovies(data.Search || []);
        setTotalResults(parseInt(data.totalResults, 10) || 0);
        setError(null);
      } else {
        setMovies([]);
        setTotalResults(0);
        setError(data.Error || 'No movies found for your search query.');
      }
    } catch (err) {
      setMovies([]);
      setTotalResults(0);
      setError(err.message || 'Error communicating with OMDb API.');
    } finally {
      setLoading(false);
    }
  }, []);

  // Effect to trigger search on debounced query, page, or filter changes
  useEffect(() => {
    performSearch(debouncedSearchTerm, currentPage, filterType, filterYear);
  }, [debouncedSearchTerm, currentPage, filterType, filterYear, performSearch]);

  // Reset to page 1 whenever search query or filters change
  const handleSearchChange = (newTerm) => {
    setSearchTerm(newTerm);
    setCurrentPage(1);
  };

  const handleTypeChange = (newType) => {
    setFilterType(newType);
    setCurrentPage(1);
  };

  const handleYearChange = (newYear) => {
    setFilterYear(newYear);
    setCurrentPage(1);
  };

  // Open Movie Details
  const openMovieDetails = async (imdbID) => {
    setDetailsLoading(true);
    setDetailsError(null);
    setSelectedMovie(null);

    try {
      const details = await getMovieDetails(imdbID);
      if (details.Response === 'True') {
        setSelectedMovie(details);
      } else {
        setDetailsError(details.Error || 'Could not load movie details.');
      }
    } catch (err) {
      setDetailsError(err.message || 'Failed to fetch movie details.');
    } finally {
      setDetailsLoading(false);
    }
  };

  const closeMovieDetails = () => {
    setSelectedMovie(null);
    setDetailsError(null);
  };

  // Favorites Management
  const isFavorite = (imdbID) => {
    return favorites.some((fav) => fav.imdbID === imdbID);
  };

  const toggleFavorite = (movie) => {
    setFavorites((prevFavorites) => {
      const exists = prevFavorites.some((fav) => fav.imdbID === movie.imdbID);
      if (exists) {
        return prevFavorites.filter((fav) => fav.imdbID !== movie.imdbID);
      } else {
        return [
          {
            imdbID: movie.imdbID,
            Title: movie.Title,
            Year: movie.Year,
            Type: movie.Type || 'movie',
            Poster: movie.Poster,
            imdbRating: movie.imdbRating || null,
          },
          ...prevFavorites,
        ];
      }
    });
  };

  const removeFavorite = (imdbID) => {
    setFavorites((prev) => prev.filter((fav) => fav.imdbID !== imdbID));
  };

  // Pagination calculation
  const totalPages = Math.ceil(totalResults / 10);

  return (
    <MovieContext.Provider
      value={{
        searchTerm,
        debouncedSearchTerm,
        filterType,
        filterYear,
        currentPage,
        totalPages,
        totalResults,
        movies,
        loading,
        error,
        selectedMovie,
        detailsLoading,
        detailsError,
        activeTab,
        favorites,
        handleSearchChange,
        handleTypeChange,
        handleYearChange,
        setCurrentPage,
        openMovieDetails,
        closeMovieDetails,
        isFavorite,
        toggleFavorite,
        removeFavorite,
        setActiveTab,
      }}
    >
      {children}
    </MovieContext.Provider>
  );
}

export const useMovies = () => useContext(MovieContext);

