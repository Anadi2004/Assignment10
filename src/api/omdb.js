import axios from 'axios';

const OMDB_BASE_URL = 'https://www.omdbapi.com/';
const DEFAULT_API_KEY = 'trilogy';
const STORAGE_KEY_API_KEY = 'omdb_custom_api_key';

// Search optimization: in-memory cache to prevent redundant API calls
const searchCache = new Map();
const detailsCache = new Map();

export const getApiKey = () => {
  return localStorage.getItem(STORAGE_KEY_API_KEY) || DEFAULT_API_KEY;
};

export const setApiKey = (key) => {
  if (key && key.trim()) {
    localStorage.setItem(STORAGE_KEY_API_KEY, key.trim());
  } else {
    localStorage.removeItem(STORAGE_KEY_API_KEY);
  }
  // Clear cache on key change
  searchCache.clear();
  detailsCache.clear();
};

/**
 * Search movies by keyword with pagination and optional filters.
 * Implements in-memory caching for search optimization.
 */
export const searchMovies = async ({ query, page = 1, type = '', year = '' }) => {
  if (!query || !query.trim()) {
    return { Search: [], totalResults: '0', Response: 'False', Error: 'Enter a search term' };
  }

  const cacheKey = `${query.trim().toLowerCase()}_p${page}_t${type}_y${year}`;
  if (searchCache.has(cacheKey)) {
    return searchCache.get(cacheKey);
  }

  const apiKey = getApiKey();
  const params = {
    apikey: apiKey,
    s: query.trim(),
    page,
  };

  if (type) params.type = type;
  if (year) params.y = year;

  try {
    const response = await axios.get(OMDB_BASE_URL, { params });
    const data = response.data;

    if (data.Response === 'True') {
      searchCache.set(cacheKey, data);
    }
    return data;
  } catch (error) {
    throw new Error(error.response?.data?.Error || error.message || 'Failed to fetch movies from OMDb');
  }
};

/**
 * Fetch detailed movie information by IMDb ID.
 * Implements in-memory caching.
 */
export const getMovieDetails = async (imdbID) => {
  if (!imdbID) return null;

  if (detailsCache.has(imdbID)) {
    return detailsCache.get(imdbID);
  }

  const apiKey = getApiKey();
  try {
    const response = await axios.get(OMDB_BASE_URL, {
      params: {
        apikey: apiKey,
        i: imdbID,
        plot: 'full',
      },
    });

    const data = response.data;
    if (data.Response === 'True') {
      detailsCache.set(imdbID, data);
    }
    return data;
  } catch (error) {
    throw new Error(error.response?.data?.Error || error.message || 'Failed to fetch movie details');
  }
};

