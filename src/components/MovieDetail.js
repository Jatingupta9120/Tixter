import React from 'react';
import { useLocation, useParams, Link } from 'react-router-dom';

export default function MovieDetail() {
  const { id } = useParams();
  const location = useLocation();
  const movie = location.state?.movie;

  // If user reloads the page, movie data may not be passed — handle that
  if (!movie) {
    return (
      <div style={{ padding: '2rem' }}>
        <h2>Movie not found</h2>
        <Link to="/movie" className="btn btn-secondary">
          ⬅ Back to Movies
        </Link>
      </div>
    );
  }

  return (
    <div style={{ padding: '2rem' }}>
      <h1>{movie.title}</h1>
      <p>
        <strong>Year:</strong> {movie.year}
      </p>
      <img
        src={movie.poster}
        alt={movie.title}
        style={{ width: '300px', borderRadius: '8px' }}
      />
      <p style={{ marginTop: '1rem' }}>{movie.description}</p>

      <Link to="/movie" className="btn btn-secondary mt-3">
        ⬅ Back to Movies
      </Link>
    </div>
  );
}
