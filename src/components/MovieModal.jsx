import { useEffect } from 'react';
import { useMovies } from '../context/MovieContext';
import Loader from './Loader';
import './MovieModal.css';

const NO_POSTER_SVG = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="300" height="440" viewBox="0 0 300 440"><rect width="300" height="440" fill="%23222"/><text x="50%" y="45%" dominant-baseline="middle" text-anchor="middle" fill="%23777" font-family="sans-serif" font-size="44">🎬</text><text x="50%" y="60%" dominant-baseline="middle" text-anchor="middle" fill="%23999" font-family="sans-serif" font-size="16">No Poster Available</text></svg>`;

export default function MovieModal() {
  const {
    selectedMovie,
    detailsLoading,
    detailsError,
    closeMovieDetails,
    isFavorite,
    toggleFavorite,
  } = useMovies();

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeMovieDetails();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [closeMovieDetails]);

  if (!detailsLoading && !selectedMovie && !detailsError) return null;

  const movie = selectedMovie;
  const favorited = movie ? isFavorite(movie.imdbID) : false;

  const getRatingIcon = (source) => {
    if (source.includes('Internet Movie Database')) return '⭐';
    if (source.includes('Rotten Tomatoes')) return '🍅';
    if (source.includes('Metacritic')) return 'Ⓜ️';
    return '📊';
  };

  return (
    <div className="modal-overlay" onClick={closeMovieDetails}>
      <div className="movie-modal-card" onClick={(e) => e.stopPropagation()}>
        {/* Close Button */}
        <button
          className="modal-close-icon-btn"
          onClick={closeMovieDetails}
          aria-label="Close details"
        >
          ✕
        </button>

        {detailsLoading && (
          <div className="modal-loader-wrap">
            <Loader text="Fetching full movie details..." />
          </div>
        )}

        {detailsError && (
          <div className="modal-error-wrap">
            <span className="error-icon">⚠️</span>
            <h3>Failed to load movie details</h3>
            <p>{detailsError}</p>
            <button className="btn btn-outline" onClick={closeMovieDetails}>
              Close
            </button>
          </div>
        )}

        {!detailsLoading && movie && (
          <div className="modal-grid-layout">
            {/* Left: Poster & Action */}
            <div className="modal-left">
              <div className="modal-poster-wrap">
                <img
                  src={movie.Poster && movie.Poster !== 'N/A' ? movie.Poster : NO_POSTER_SVG}
                  alt={movie.Title}
                  className="modal-poster"
                  onError={(e) => {
                    e.currentTarget.src = NO_POSTER_SVG;
                  }}
                />
              </div>

              <button
                className={`modal-favorite-btn ${favorited ? 'is-fav' : ''}`}
                onClick={() => toggleFavorite(movie)}
              >
                {favorited ? '❤️ In Favorites' : '🤍 Add to Favorites'}
              </button>

              {movie.BoxOffice && movie.BoxOffice !== 'N/A' && (
                <div className="modal-stat-box">
                  <span className="stat-label">Box Office</span>
                  <span className="stat-val">{movie.BoxOffice}</span>
                </div>
              )}
            </div>

            {/* Right: Full Details */}
            <div className="modal-right">
              {/* Header */}
              <div className="modal-header">
                <div className="modal-badges">
                  {movie.Type && <span className="badge badge-type">{movie.Type}</span>}
                  {movie.Rated && movie.Rated !== 'N/A' && (
                    <span className="badge badge-rated">{movie.Rated}</span>
                  )}
                  {movie.Runtime && movie.Runtime !== 'N/A' && (
                    <span className="badge badge-runtime">⏱ {movie.Runtime}</span>
                  )}
                  {movie.Year && <span className="badge badge-year">{movie.Year}</span>}
                </div>

                <h2 className="modal-title">{movie.Title}</h2>

                {movie.Genre && movie.Genre !== 'N/A' && (
                  <div className="modal-genres">
                    {movie.Genre.split(',').map((g) => (
                      <span key={g} className="genre-pill">
                        {g.trim()}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Ratings Section */}
              <div className="ratings-container">
                <h4 className="section-heading">Ratings & Reviews</h4>
                <div className="ratings-grid">
                  {movie.imdbRating && movie.imdbRating !== 'N/A' && (
                    <div className="rating-card imdb-card">
                      <span className="rating-src">⭐ IMDb</span>
                      <span className="rating-num">{movie.imdbRating} / 10</span>
                      {movie.imdbVotes && (
                        <span className="rating-votes">{movie.imdbVotes} votes</span>
                      )}
                    </div>
                  )}

                  {movie.Ratings &&
                    movie.Ratings.map((r) => (
                      <div key={r.Source} className="rating-card">
                        <span className="rating-src">
                          {getRatingIcon(r.Source)} {r.Source}
                        </span>
                        <span className="rating-num">{r.Value}</span>
                      </div>
                    ))}
                </div>
              </div>

              {/* Plot Section */}
              <div className="modal-section">
                <h4 className="section-heading">Storyline & Plot</h4>
                <p className="modal-plot">
                  {movie.Plot && movie.Plot !== 'N/A'
                    ? movie.Plot
                    : 'No detailed plot summary is available for this title.'}
                </p>
              </div>

              {/* Cast & Crew Info Table */}
              <div className="modal-section modal-crew-grid">
                {movie.Director && movie.Director !== 'N/A' && (
                  <div className="crew-item">
                    <span className="crew-label">Director:</span>
                    <span className="crew-value">{movie.Director}</span>
                  </div>
                )}

                {movie.Writer && movie.Writer !== 'N/A' && (
                  <div className="crew-item">
                    <span className="crew-label">Writers:</span>
                    <span className="crew-value">{movie.Writer}</span>
                  </div>
                )}

                {movie.Actors && movie.Actors !== 'N/A' && (
                  <div className="crew-item">
                    <span className="crew-label">Starring Cast:</span>
                    <span className="crew-value">{movie.Actors}</span>
                  </div>
                )}

                {movie.Released && movie.Released !== 'N/A' && (
                  <div className="crew-item">
                    <span className="crew-label">Release Date:</span>
                    <span className="crew-value">{movie.Released}</span>
                  </div>
                )}

                {movie.Language && movie.Language !== 'N/A' && (
                  <div className="crew-item">
                    <span className="crew-label">Language:</span>
                    <span className="crew-value">{movie.Language}</span>
                  </div>
                )}

                {movie.Country && movie.Country !== 'N/A' && (
                  <div className="crew-item">
                    <span className="crew-label">Country:</span>
                    <span className="crew-value">{movie.Country}</span>
                  </div>
                )}
              </div>

              {/* Awards */}
              {movie.Awards && movie.Awards !== 'N/A' && (
                <div className="modal-awards-banner">
                  <span className="award-icon">🏆</span>
                  <span className="award-text">{movie.Awards}</span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

