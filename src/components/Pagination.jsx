import { useMovies } from '../context/MovieContext';
import './Pagination.css';

export default function Pagination() {
  const { currentPage, totalPages, totalResults, setCurrentPage, loading } = useMovies();

  if (totalPages <= 1) return null;

  // Build page numbers array with intelligent ellipsis window
  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;

    let start = Math.max(1, currentPage - 2);
    let end = Math.min(totalPages, start + maxVisible - 1);

    if (end - start < maxVisible - 1) {
      start = Math.max(1, end - maxVisible + 1);
    }

    if (start > 1) {
      pages.push(1);
      if (start > 2) pages.push('...');
    }

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    if (end < totalPages) {
      if (end < totalPages - 1) pages.push('...');
      pages.push(totalPages);
    }

    return pages;
  };

  const handlePageClick = (page) => {
    if (page !== '...' && page !== currentPage) {
      setCurrentPage(page);
      window.scrollTo({ top: 120, behavior: 'smooth' });
    }
  };

  return (
    <div className="pagination-wrapper">
      <div className="pagination-info">
        Showing page <strong>{currentPage}</strong> of <strong>{totalPages}</strong> ({totalResults.toLocaleString()} results)
      </div>

      <div className="pagination-controls">
        <button
          className="page-nav-btn"
          onClick={() => handlePageClick(currentPage - 1)}
          disabled={currentPage === 1 || loading}
          aria-label="Previous page"
        >
          ← Prev
        </button>

        <div className="page-numbers-group">
          {getPageNumbers().map((p, idx) => (
            <button
              key={`${p}-${idx}`}
              className={`page-num-btn ${p === currentPage ? 'active' : ''} ${p === '...' ? 'ellipsis' : ''}`}
              onClick={() => handlePageClick(p)}
              disabled={p === '...' || loading}
            >
              {p}
            </button>
          ))}
        </div>

        <button
          className="page-nav-btn"
          onClick={() => handlePageClick(currentPage + 1)}
          disabled={currentPage === totalPages || loading}
          aria-label="Next page"
        >
          Next →
        </button>
      </div>
    </div>
  );
}

