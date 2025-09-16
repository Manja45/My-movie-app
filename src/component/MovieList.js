import React from 'react';
import MovieCard from './MovieCard';
import './MovieList';

const MovieList = ({ movies, onDeleteMovie }) => {
  if (movies.length === 0) {
    return <div className="no-movies">No movies found</div>;
  }

  return (
    <div className="movie-list">
      {movies.map(movie => (
        <MovieCard
          key={movie.id}
          movie={movie}
          onDelete={onDeleteMovie}
        />
      ))}
    </div>
  );
};

export default MovieList;