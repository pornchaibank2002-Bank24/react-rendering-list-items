
import "./App.css";
import movies from "./data/movies.jsx";

function App() {
  return (
    <div className="App">
      <section className="movie-list-section">
        <h1>Movie List Section</h1>

        {movies.map((movie) => (
          <div className="movie-card" key={movie.title}>
            <img
              className="movie-image"
              src={movie.image}
              alt={movie.title}
            />

            <div className="movie-details">
              <p>Title: {movie.title}</p>
              <p>Year: {movie.year}</p>
              <p>Runtime: {movie.runtime}</p>

              <div className="movie-genres">
                <span>Genres:</span>

                {movie.genres.map((genre) => (
                  <span className="genre" key={genre}>
                    {genre}
                  </span>
                ))}
              </div>

              <p>IMDB Ratings: {movie.imdbRating}</p>
              <p>IMDB Votes: {movie.imdbVotes}</p>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}

export default App;
