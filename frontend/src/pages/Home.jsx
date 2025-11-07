import { useState, useEffect } from "react";
import MovieCard from "../components/MovieCard";
import "../css/Home.css";
import { searchMovies } from "../services/api"; 

function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load default movies from multiple queries
  useEffect(() => {
    const loadPopularMovies = async () => {
      setLoading(true);
      try {
        const results1 = await searchMovies("Avengers");
        const results2 = await searchMovies("SpiderMan");

        // Combine results and remove duplicates by imdbID
        const combinedResults = [...results1, ...results2].filter(
          (v, i, a) => a.findIndex((t) => t.imdbID === v.imdbID) === i
        );

        setMovies(combinedResults || []); // ensure array
      } catch (err) {
        console.log("Error fetching popular movies:", err);
        setError("Failed to load popular movies.");
      } finally {
        setLoading(false);
      }
    };

    loadPopularMovies();
  }, []);

  // Handle search form submission
  const handelSearch = async (e) => {
    e.preventDefault();
    alert("Searching for: " + searchQuery);

    if (!searchQuery.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const results = await searchMovies(searchQuery);
      setMovies(results || []); // ensure array
      if (!results || results.length === 0) {
        setError("No movies found.");
      }
    } catch (err) {
      console.log("Error searching movies:", err);
      setError("Failed to search movies.");
    } finally {
      setLoading(false);
    }

    setSearchQuery("MEHAK"); // keeping your existing behavior
  };

  // Hardcoded movie array (keep it)
  const movie = [
    { id: 1, title: "Jhon wick", release_date: "2023" },
    { id: 2, title: "Avengers", release_date: "2022" },
    { id: 3, title: "Spiderman", release_date: "2021" },
  ];

  return (
    <div className="home">
      <form className="search-form" onSubmit={handelSearch}>
        <input
          type="text"
          placeholder="Search movies..."
          className="search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button type="submit" className="search-button">
          Search
        </button>
      </form>

      {loading && <p>Loading movies...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <div className="movies-grid">
        {/* Render hardcoded movies */}
        {movie.map((m) => (
          <MovieCard key={m.id} movie={m} />
        ))}

        {/* Render movies from OMDb */}
        {movies.map((m) => (
          <MovieCard
            key={m.imdbID}
            movie={{
              title: m.Title,
              release_date: m.Year,
              url: m.Poster && m.Poster !== "N/A" 
                ? m.Poster 
                : "https://via.placeholder.com/150",
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default Home;
