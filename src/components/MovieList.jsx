import { useMovies } from '../context/MovieContext';
import SearchBar from './SearchBar';
import MovieCard from './MovieCard';
import Pagination from './Pagination';
import Loader from './Loader';
import './MovieList.css';

export default function MovieList() {
  const { movies, loading, error, searchTerm, totalResults } = useMovies();

  return (
    <div className="movie-list-view">
      {/* Search Bar with Debounce & Filters */}
      <SearchBar />

      {/* Loading Indicator */}
      {loading && <Loader text={`Searching movies for "${searchTerm}"...`} />}

      {/* Error Message */}
      {!loading && error && (
        <div className="search-error-card">
          <span className="error-icon">🎬</span>
          <h3 className="error-title">No Movies Found</h3>
          <p className="error-desc">{error}</p>
          <span className="error-tip">
            Tip: Try searching for broader terms like "Batman", "Spider", "Matrix", or check your spelling.
          </span>
        </div>
      )}

      {/* Results Section */}
      {!loading && !error && movies.length > 0 && (
        <section className="results-section">
          <div className="results-status-bar">
            <h2 className="results-title">
              Found <strong>{totalResults.toLocaleString()}</strong> results for "<span>{searchTerm}</span>"
            </h2>
          </div>

          {/* Movies Grid */}
          <div className="movies-grid">
            {movies.map((movie) => (
              <MovieCard key={`${movie.imdbID}-${movie.Year}`} movie={movie} />
            ))}
          </div>

          {/* Pagination */}
          <Pagination />
        </section>
      )}

      {/* Empty State when no search has been made */}
      {!loading && !error && movies.length === 0 && !searchTerm && (
        <div className="empty-discovery-card">
          <span className="empty-cinema-icon">🍿</span>
          <h3>Start Your Cinema Journey</h3>
          <p>Type a movie or series title in the search box above to discover posters, ratings, cast and plot details.</p>
        </div>
      )}
    </div>
  );
}

