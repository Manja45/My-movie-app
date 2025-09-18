import React from 'react';
import { Link } from 'react-router-dom';
import '../MovieCard.css';


const MovieCard = ({ movie, onDelete }) => {
  return (
    <div className="movie-card">
      <Link to={`/movie/${movie.id}`} className="movie-link">
        <div className="movie-poster">
          <img src={movie.posterURL} alt={movie.title} />
        </div>
        <div className="movie-info">
          <h3 className="movie-title">{movie.title}</h3>
          <p className="movie-description">{movie.description.substring(0, 100)}...</p>
          <div className="movie-rating">
            <span className="rating-stars">{"★".repeat(Math.round(movie.rating))}</span>
            <span className="rating-value">({movie.rating}/10)</span>
          </div>
        </div>
      </Link>
      <button 
        className="delete-btn"
        onClick={() => onDelete(movie.id)}
      >
        Delete
      </button>
    </div>
  );
};

export default MovieCard;