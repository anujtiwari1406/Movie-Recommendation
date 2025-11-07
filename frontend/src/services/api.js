const API_KEY = "cd94cb51"; // Your OMDb API key
const BASE_URL = "https://www.omdbapi.com/";

// Search movies by title
export const searchMovies = async (query) => {
  const response = await fetch(
    `${BASE_URL}?apikey=${API_KEY}&s=${encodeURIComponent(query)}`
  );
  const data = await response.json();
  return data.Search || []; // Returns an array of movies
};

// Get movie details by IMDb ID
export const getMovieById = async (imdbID) => {
  const response = await fetch(
    `${BASE_URL}?apikey=${API_KEY}&i=${imdbID}`
  );
  const data = await response.json();
  return data; // Returns detailed info for a single movie
};
