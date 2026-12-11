import { useState } from 'react';
import { useMovies } from '../context/MovieContext';
import './MovieCard.css';

const NO_POSTER_SVG = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="300" height="440" viewBox="0 0 300 440"><rect width="300" height="440" fill="%23222"/><text x="50%" y="45%" dominant-baseline="middle" text-anchor="middle" fill="%23777" font-family="sans-serif" font-size="44">🎬</text><text x="50%" y="60%" dominant-baseline="middle" text-anchor="middle" fill="%23999" font-family="sans-serif" font-size="16">No Poster Available</text></svg>`;

export default function MovieCard({ movie }) {
  const { isFavorite, toggleFavorite, openMovieDetails } = useMovies();
  const [imgSrc, setImgSrc] = useState(
    movie.Poster && movie.Poster !== 'N/A' ? movie.Poster : NO_POSTER_SVG
  );

  const favorited = isFavorite(movie.imdbID);

  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    toggleFavorite(movie);
  };

  return (
    <div
      className="movie-card"
      onClick={() => openMovieDetails(movie.imdbID)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && openMovieDetails(movie.imdbID)}
    >
      {/* Poster Thumbnail */}
      <div className="movie-poster-wrap">
        <img
          src={imgSrc}
          alt={movie.Title}
          loading="lazy"
          onError={() => setImgSrc(NO_POSTER_SVG)}
          className="movie-poster"
        />

        {/* Favorite Heart Button */}
        <button
          className={`favorite-toggle-btn ${favorited ? 'is-fav' : ''}`}
          onClick={handleFavoriteClick}
          aria-label={favorited ? 'Remove from favorites' : 'Add to favorites'}
          title={favorited ? 'Remove from favorites' : 'Add to favorites'}
        >
          {favorited ? '❤️' : '🤍'}
        </button>

        {/* Type Badge */}
        <span className="movie-type-badge">{movie.Type || 'movie'}</span>
      </div>

      {/* Info Container */}
      <div className="movie-info">
        <div className="movie-year-row">
          <span className="movie-year">{movie.Year}</span>
          <span className="view-details-hint">Details →</span>
        </div>
        <h3 className="movie-title" title={movie.Title}>
          {movie.Title}
        </h3>
      </div>
    </div>
  );
}

