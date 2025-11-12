import React from "react";
import { Link } from "react-router-dom";

const MovieCard = ({ movie }) => {
  return (
    <div className="movie-card">
      <Link to={`/movies/${movie.id}`} style={{ textDecoration: "none", color: "inherit" }}>
        <img src={movie.image} alt={movie.name} />
        <h3>{movie.name}</h3>
        <p>⭐ {movie.rating}</p>
      </Link>
    </div>
  );
};

export default MovieCard;
