import '../css/MovieCard.css'

function MovieCard({ movie }) {
    function onFavoriteClick() {
        alert("Favorite clicked for movie:");
    }

    // Fallback URL for missing posters
    const posterUrl = movie.url && movie.url !== "N/A" 
        ? movie.url 
        : "https://via.placeholder.com/300x450?text=No+Image";

    return (
        <div className="movie-card">
            <div className="movie-poster">
                <img src={posterUrl} alt={movie.title} />
                <div className="movie-overlay">
                    <button className="favorite-btn" onClick={onFavoriteClick}>
                        ❤️
                    </button>
                </div>
            </div>
            <div className="movie-info">
                <h3>{movie.title}</h3>
                <p>{movie.release_date}</p>
            </div>
        </div>
    );
}

export default MovieCard;
