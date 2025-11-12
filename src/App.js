import React, { useState } from "react";
import NavBar from "./NavBar";
import MovieList from "./MovieList";
import moviesData from "./movies";
import AddMovie from "./AddMovie";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MovieDescription from "./MovieDescription";
import "./App.css";


function App() {
  const [movies, setMovies] = useState(moviesData);
  const [filter, setFilter] = useState({ title: "", rate: 0 });

  const addMovie = (newMovie) =>
    setMovies([...movies, { ...newMovie, id: movies.length + 1 }]);

  const filteredMovies = movies.filter(
    (movie) =>
      movie.name.toLowerCase().includes(filter.title.toLowerCase()) &&
      movie.rating >= filter.rate
  );

  return (
    <Router>
      <div>
        <NavBar setFilter={setFilter} />

        <Routes>
          {/* Home page */}
          <Route
            path="/"
            element={
              <>
                <MovieList movies={filteredMovies} />
                <AddMovie addMovie={addMovie} />
              </>
            }
          />

          {/* Movie description page */}
          <Route
            path="/movies/:id"
            element={<MovieDescription movies={movies} />}
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
