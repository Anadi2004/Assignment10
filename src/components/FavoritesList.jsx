import { useState } from 'react';
import { useMovies } from '../context/MovieContext';
import MovieCard from './MovieCard';
import './FavoritesList.css';

export default function FavoritesList() {
  const { favorites, setActiveTab } = useMovies();
  const [filterQuery, setFilterQuery] = useState('');

  const filteredFavorites = favorites.filter((movie) =>
    movie.Title.toLowerCase().includes(filterQuery.toLowerCase())
  );

  return (
    <div className="favorites-page-container">
      {/* Header */}
      <div className="favorites-header-row">
        <div>
          <h2 className="favorites-heading">❤️ Your Favorites Collection</h2>
          <p className="favorites-subheading">
            Movies and series you've bookmarked for later viewing ({favorites.length} saved).
          </p>
        </div>

        {favorites.length > 0 && (
          <div className="favorites-filter-wrap">
            <input
              type="text"
              placeholder="Filter favorites..."
              value={filterQuery}
              onChange={(e) => setFilterQuery(e.target.value)}
              className="favorites-search-input"
            />
            {filterQuery && (
              <button
                className="fav-clear-btn"
                onClick={() => setFilterQuery('')}
                aria-label="Clear filter"
              >
                ✕
              </button>
            )}
          </div>
        )}
      </div>

      {/* Empty State */}
      {favorites.length === 0 ? (
        <div className="favorites-empty-box">
          <span className="fav-empty-icon">🎬</span>
          <h3 className="fav-empty-title">Your Watchlist is Empty</h3>
          <p className="fav-empty-desc">
            You haven't saved any movies or series yet. Browse titles and click the heart icon (❤️) on any movie card to add it to your personal collection.
          </p>
          <button className="btn btn-primary" onClick={() => setActiveTab('search')}>
            🔍 Discover Movies Now
          </button>
        </div>
      ) : filteredFavorites.length === 0 ? (
        <div className="favorites-empty-box">
          <span className="fav-empty-icon">🔍</span>
          <h3 className="fav-empty-title">No Favorites Match "{filterQuery}"</h3>
          <p className="fav-empty-desc">Try searching for a different title in your saved list.</p>
          <button className="btn btn-outline" onClick={() => setFilterQuery('')}>
            Clear Filter
          </button>
        </div>
      ) : (
        <div className="movies-grid">
          {filteredFavorites.map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
}

