import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import './MovieCard.css';
import './MovieList.css';
import './Filter.css';
import './Addmovieform.css';
import AddMovieForm from './component/AddMovieForm';
import Filter from './component/Filter';
import MovieList from './component/MovieList';
import nobodyimage from './images/nobody2.jpeg';
import thegodfather from './images/the godfather.jpeg';
import ted from './images/ted.jpeg';
import MovieDetails from './component/MovieDetails';

// Sample initial movies
const initialMovies = [
  {
    id: 1,
    title: "Nobody 2",
    description: "Suburban dad Hutch Mansell, a former lethal assassin, is pulled back into his violent past after thwarting a home invasion, setting off a chain of events that unravels secrets about his wife Becca's past and his own.",
    posterURL: nobodyimage,
    rating: 9,
    trailerLink: 'https://www.youtube.com/embed/-5X2pt95cIo?si=JOrqXhliT7NOYPBl'
  },
  {
    id: 2,
    title: "The Godfather",
    description: "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.",
    posterURL: thegodfather,
    rating: 9,
    trailerLink: 'https://www.youtube.com/embed/UaVTIH8mujA'
  },
  {
    id: 3,
    title: "Ted",
    description: "John Bennett, a man whose childhood wish of bringing his teddy bear to life came true, now must decide between keeping the relationship with the bear, Ted or his girlfriend, Lori.",
    posterURL: ted,
    rating: 9,
    trailerLink: 'https://www.youtube.com/embed/S3AVcCggRnU?si=OEiPKnFOwJC7o-HH&amp;controls=0&amp;start=8" title="YouTube video player'
  },
  {
     title: "Interstellar",
      description: "A team of explorers travel through a wormhole in space.",
      posterURL: "https://m.media-amazon.com/images/I/71niXI3lxlL._AC_SY679_.jpg",
      rating: 7.0,
      trailerLink: 'https://www.youtube.com/embed/zSWdZVtXT7E?si=sdfw8HNcgkqranpk'
  }
];

function App() {
  const [movies, setMovies] = useState([]);
  const [filteredMovies, setFilteredMovies] = useState([]);
  const [filters, setFilters] = useState({
    title: '',
    rating: ''
  });

  // Load initial movies
  useEffect(() => {
    setMovies(initialMovies);
    setFilteredMovies(initialMovies);
  }, []);

  // Filter movies whenever filters or movies change
  useEffect(() => {
    let filtered = movies;

    if (filters.title) {
      filtered = filtered.filter(movie =>
        movie.title.toLowerCase().includes(filters.title.toLowerCase())
      );
    }

    if (filters.rating) {
      filtered = filtered.filter(movie =>
        movie.rating >= parseFloat(filters.rating)
      );
    }

    setFilteredMovies(filtered);
  }, [filters, movies]);

  const handleAddMovie = (newMovie) => {
    setMovies(prevMovies => [...prevMovies, newMovie]);
  };

  const handleDeleteMovie = (movieId) => {
    setMovies(prevMovies => prevMovies.filter(movie => movie.id !== movieId));
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  return (
      <Router>
        <div className="app">
         <Routes>
          <Route path="/" element={

            <>
              <header className="app-header">
                <h1>Imoski's Movie Library</h1>
              </header>

              <div className="app-content">

                <div className="sidebar">
                  <AddMovieForm onAddMovie={handleAddMovie} />
                </div>

                <div className="main-content">
                  <Filter filters={filters} onFilterChange={handleFilterChange} />
                  <MovieList movies={filteredMovies} onDeleteMovie={handleDeleteMovie} />
                </div>

              </div>
            </>
          } />

          <Route path="/movie/:id" element={<MovieDetails movies={movies} />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
