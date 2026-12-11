import { useState, useEffect } from 'react';
import { MovieProvider, useMovies } from './context/MovieContext';
import Navbar from './components/Navbar';
import MovieList from './components/MovieList';
import FavoritesList from './components/FavoritesList';
import MovieModal from './components/MovieModal';
import './App.css';

function MainApp() {
  const { activeTab } = useMovies();
  const [darkMode, setDarkMode] = useState(true); // Default to cinematic dark mode

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <div className={`movie-app-root ${darkMode ? 'dark' : ''}`}>
      {/* ── Global Header Navigation ── */}
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      {/* ── Main View Switcher ── */}
      <main className="movie-app-main">
        <div className="main-wrapper">
          {activeTab === 'search' && <MovieList />}
          {activeTab === 'favorites' && <FavoritesList />}
        </div>
      </main>

      {/* ── Movie Details Modal ── */}
      <MovieModal />

      {/* ── Footer ── */}
      <footer className="movie-app-footer">
        <div className="footer-content">
          <p>
            <strong>Assignment 10</strong>: Movie Search Application · Third-Party API Integration & Debouncing
          </p>
          <p className="footer-meta">
            Powered by the <a href="https://www.omdbapi.com/" target="_blank" rel="noreferrer">OMDb API</a> with search optimization, in-memory caching, and debouncing.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <MovieProvider>
      <MainApp />
    </MovieProvider>
  );
}
