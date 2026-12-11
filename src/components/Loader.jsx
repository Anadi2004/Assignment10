import './Loader.css';

export default function Loader({ text = 'Searching movies...' }) {
  return (
    <div className="loader-container" role="status" aria-live="polite">
      <div className="film-reel">
        <div className="reel-hole h1"></div>
        <div className="reel-hole h2"></div>
        <div className="reel-hole h3"></div>
        <div className="reel-hole h4"></div>
      </div>
      <p className="loader-text">{text}</p>
    </div>
  );
}

