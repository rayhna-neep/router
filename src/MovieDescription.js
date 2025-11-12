import React from "react";
import { useParams, useNavigate } from "react-router-dom";

const MovieDescription = ({ movies }) => {
  const { id } = useParams(); // get movie id from URL
  const navigate = useNavigate();

  const movie = movies.find((m) => m.id === Number(id));

  if (!movie) return <h2>Movie not found!</h2>;

  return (
    <div className="movie-description">
      <h2>{movie.name}</h2>
      <p>{movie.description}</p>

      <div className="trailer">
        <iframe
          width="560"
          height="315"
          src={movie.trailerLink}
          title={movie.name}
          frameBorder="0"
          allowFullScreen
        ></iframe>
      </div>

      <button onClick={() => navigate("/")}>Back to Home</button>
    </div>
  );
};

export default MovieDescription;
