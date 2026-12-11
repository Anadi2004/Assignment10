import { useState } from 'react';
import { useMovies } from '../context/MovieContext';
import { getApiKey, setApiKey } from '../api/omdb';
import './Navbar.css';

export default function Navbar({ darkMode, setDarkMode }) {
  const { activeTab, setActiveTab, favorites } = useMovies();
  const [showKeyModal, setShowKeyModal] = useState(false);
  const [apiKeyInput, setApiKeyInput] = useState(getApiKey());
  const [keySavedMsg, setKeySavedMsg] = useState('');

  const handleSaveKey = (e) => {
    e.preventDefault();
    setApiKey(apiKeyInput);
    setKeySavedMsg('API Key updated successfully!');
    setTimeout(() => {
      setKeySavedMsg('');
      setShowKeyModal(false);
    }, 1500);
  };

  const handleResetKey = () => {
    setApiKey('trilogy');
    setApiKeyInput('trilogy');
    setKeySavedMsg('Reset to default key (trilogy)');
    setTimeout(() => setKeySavedMsg(''), 1500);
  };

  return (
    <>
      <header className="navbar">
        <div className="navbar-container">
          {/* Brand */}
          <div className="navbar-brand" onClick={() => setActiveTab('search')}>
            <span className="brand-logo">🎬</span>
            <div className="brand-text">
              <h1 className="brand-name">
                Cine<span>Pulse</span>
              </h1>
              <span className="brand-tagline">OMDb Movie Search & Database</span>
            </div>
          </div>

          {/* Nav Tabs */}
          <nav className="nav-links">
            <button
              className={`nav-btn ${activeTab === 'search' ? 'active' : ''}`}
              onClick={() => setActiveTab('search')}
            >
              <span className="nav-icon">🔍</span>
              <span>Discover</span>
            </button>

            <button
              className={`nav-btn ${activeTab === 'favorites' ? 'active' : ''}`}
              onClick={() => setActiveTab('favorites')}
            >
              <span className="nav-icon">❤️</span>
              <span>Favorites</span>
              {favorites.length > 0 && (
                <span className="fav-count-badge">{favorites.length}</span>
              )}
            </button>
          </nav>

          {/* Right Actions */}
          <div className="navbar-actions">
            <button
              className="key-settings-btn"
              onClick={() => setShowKeyModal(true)}
              title="OMDb API Key Settings"
            >
              🔑 <span className="key-btn-text">API Key</span>
            </button>

            <button
              className="theme-toggle-btn"
              onClick={() => setDarkMode((prev) => !prev)}
              title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              aria-label="Toggle theme"
            >
              {darkMode ? '☀️' : '🌙'}
            </button>
          </div>
        </div>
      </header>

      {/* API Key Settings Modal */}
      {showKeyModal && (
        <div className="modal-backdrop" onClick={() => setShowKeyModal(false)}>
          <div className="key-modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="key-modal-header">
              <h3>🔑 OMDb API Key Settings</h3>
              <button className="close-btn" onClick={() => setShowKeyModal(false)}>
                ✕
              </button>
            </div>

            <p className="key-modal-desc">
              By default, this application uses the pre-configured working key (<code>trilogy</code>).
              You can provide your own personal key from <a href="https://www.omdbapi.com/apikey.aspx" target="_blank" rel="noreferrer">omdbapi.com</a>.
            </p>

            <form onSubmit={handleSaveKey}>
              <div className="key-input-group">
                <label htmlFor="apiKeyField">Active API Key:</label>
                <input
                  id="apiKeyField"
                  type="text"
                  value={apiKeyInput}
                  onChange={(e) => setApiKeyInput(e.target.value)}
                  placeholder="Enter OMDb API Key"
                  required
                />
              </div>

              {keySavedMsg && <div className="key-saved-notice">✓ {keySavedMsg}</div>}

              <div className="key-modal-actions">
                <button type="button" className="btn btn-outline" onClick={handleResetKey}>
                  Reset to Default
                </button>
                <button type="submit" className="btn btn-primary">
                  Save Key
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

