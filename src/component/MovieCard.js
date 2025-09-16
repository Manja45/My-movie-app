import React from 'react';
import './MovieCard';

const MovieCard = ({ movie, onDelete }) => {
  const { title, description, posterURL, rating } = movie;

  return (
    <div className="movie-card">
      <img src={posterURL} alt={title} className="movie-poster" />
      <div className="movie-content">
        <h3 className="movie-title">{title}</h3>
        <p className="movie-description">{description}</p>
        <div className="movie-rating">
          <span className="rating-label">Rating: </span>
          <span className="rating-value">{rating}/10</span>
        </div>
        {onDelete && (
          <button 
            className="delete-btn"
            onClick={() => onDelete(movie.id)}
          >
            Delete
          </button>
        )}
      </div>
    </div>
  );
};

export default MovieCard;