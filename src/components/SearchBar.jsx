import { useMovies } from '../context/MovieContext';
import './SearchBar.css';

const QUICK_TAGS = ['Batman', 'Avengers', 'Inception', 'Star Wars', 'Spirited Away', 'Breaking Bad'];

export default function SearchBar() {
  const {
    searchTerm,
    debouncedSearchTerm,
    filterType,
    filterYear,
    handleSearchChange,
    handleTypeChange,
    handleYearChange,
    loading,
  } = useMovies();

  const isDebouncing = searchTerm !== debouncedSearchTerm;

  return (
    <div className="search-section">
      <div className="search-main-card">
        {/* Main Search Input */}
        <div className="search-input-wrapper">
          <span className="search-icon">🔍</span>
          <input
            type="search"
            className="search-main-input"
            placeholder="Search movies, series, or episodes by title..."
            value={searchTerm}
            onChange={(e) => handleSearchChange(e.target.value)}
            aria-label="Search movies"
          />
          {searchTerm && (
            <button
              className="search-clear-btn"
              onClick={() => handleSearchChange('')}
              aria-label="Clear search"
            >
              ✕
            </button>
          )}

          {/* Real-time search optimization status indicator */}
          <div className="search-status-indicator">
            {isDebouncing ? (
              <span className="status-pill status-debouncing" title="Debouncing keystroke before API call">
                ⏳ Waiting...
              </span>
            ) : loading ? (
              <span className="status-pill status-fetching" title="Requesting OMDb API">
                ⚡ Fetching...
              </span>
            ) : (
              <span className="status-pill status-ready" title="Search optimized with in-memory caching">
                ✓ Ready
              </span>
            )}
          </div>
        </div>

        {/* Filter Controls Bar */}
        <div className="search-filters-bar">
          <div className="filter-group">
            <label htmlFor="typeFilter">Type:</label>
            <select
              id="typeFilter"
              value={filterType}
              onChange={(e) => handleTypeChange(e.target.value)}
              className="filter-select"
            >
              <option value="">All Types</option>
              <option value="movie">Movies</option>
              <option value="series">Series</option>
              <option value="episode">Episodes</option>
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="yearFilter">Year:</label>
            <input
              id="yearFilter"
              type="number"
              placeholder="e.g. 2024"
              min="1900"
              max="2030"
              value={filterYear}
              onChange={(e) => handleYearChange(e.target.value)}
              className="filter-input-year"
            />
          </div>

          {(filterType || filterYear) && (
            <button
              className="reset-filters-btn"
              onClick={() => {
                handleTypeChange('');
                handleYearChange('');
              }}
              title="Reset type and year filters"
            >
              Reset Filters
            </button>
          )}
        </div>

        {/* Quick Suggestion Pills */}
        <div className="quick-suggestions">
          <span className="quick-label">Trending Searches:</span>
          {QUICK_TAGS.map((tag) => (
            <button
              key={tag}
              type="button"
              className={`quick-pill ${searchTerm.toLowerCase() === tag.toLowerCase() ? 'active' : ''}`}
              onClick={() => handleSearchChange(tag)}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

