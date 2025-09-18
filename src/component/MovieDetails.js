import React from "react";
import { useParams, Link } from "react-router-dom";
import '../MovieDetails.css'

const MovieDetails = ({ movies }) => {
  const { id } = useParams();
  const movie = movies.find(m => m.id === parseInt(id));

  if (!movie) {
    return (
      <div className="movie-details">
        <div className="movie-not-found">
          <h2>Movie not found</h2>
          <Link to="/" className="back-btn">← Back to Home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="movie-details">
      <header className="details-header">
        <Link to="/" className="back-btn">← Back to Home</Link>
        <h1>{movie.title}</h1>
      </header>

      <div className="details-content">
        <div className="movie-poster-large">
          <img src={movie.posterURL} alt={movie.title} />
        </div>

        <div className="movie-info-detailed">
          <div className="movie-rating-large">
            <span className="rating-stars">{"★".repeat(Math.round(movie.rating))}</span>
            <span className="rating-value">({movie.rating}/10)</span>
          </div>

          <div className="movie-description-full">
            <h3>Description</h3>
            <p>{movie.description}</p>
          </div>

          <div className="movie-trailer">
            <h3>Trailer</h3>
            <div className="trailer-container">
              <iframe
                src={movie.trailerLink}
                title={`${movie.title} Trailer`}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;