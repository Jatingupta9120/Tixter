import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const sampleMovies = [
  {
    id: 1,
    title: 'Inception',
    year: '2010',
    poster:
      'https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcRRyuWmayVBvqjd1MxTKpRgauq2cCtUzb7Q9QvaFTkAuxAU_EYMoCE3wBuJeftxIzf0grreIw',
    description:
      'A skilled thief is given a chance at redemption if he can successfully perform inception—planting an idea into someone’s subconscious.',
  },
  {
    id: 2,
    title: 'Interstellar',
    year: '2014',
    poster:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9oW0XQlu1lo1G_49M-YwGzKR6rUg-CtflZj07HfbT8d2GwKWg',
    description:
      'A team of explorers travels through a wormhole in space to ensure humanity’s survival.',
  },
];

const Movie = () => {
  const [movies, setMovies] = useState(sampleMovies);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setLoading(false), 1000);
  }, []);

  return (
    <div style={{ padding: '2rem' }}>
      <h1>🎬 Movie Gallery</h1>

      {loading ? (
        <p>Loading movies...</p>
      ) : (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem' }}>
          {movies.map((movie) => (
            <div
              key={movie.id}
              style={{
                border: '1px solid #ccc',
                borderRadius: '8px',
                width: '200px',
                padding: '1rem',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                textAlign: 'center',
              }}
            >
              {/* 👇 Clickable movie image */}
              <Link
                to={`/movie/${movie.id}`}
                state={{ movie }} // 👈 Pass movie data to the detail page
                style={{ textDecoration: 'none', color: 'inherit' }}
              >
                <img
                  src={movie.poster}
                  alt={movie.title}
                  style={{
                    width: '100%',
                    borderRadius: '4px',
                    marginBottom: '0.5rem',
                    cursor: 'pointer',
                  }}
                />
                <h3>{movie.title}</h3>
                <p>{movie.year}</p>
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Movie;
