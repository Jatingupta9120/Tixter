import React, { useEffect, useState } from "react";

const sampleMovies = [
  {
    id: 1,
    title: "Inception",
    year: "2010",
    poster: "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcRRyuWmayVBvqjd1MxTKpRgauq2cCtUzb7Q9QvaFTkAuxAU_EYMoCE3wBuJeftxIzf0grreIw",
  },
  {
    id: 2,
    title: "Interstellar",
    year: "2014",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9oW0XQlu1lo1G_49M-YwGzKR6rUg-CtflZj07HfbT8d2GwKWg",
  },
];

const Home = () => {
  const [movies, setMovies] = useState(sampleMovies);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://api.example.com/movies")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setMovies(data);
        }
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, []);

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Movie Home</h1>
      {loading ? (
        <p>Loading movies...</p>
      ) : (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "2rem" }}>
          {movies.map((movie) => (
            <div
              key={movie.id}
              style={{
                border: "1px solid #ccc",
                borderRadius: "8px",
                width: "200px",
                padding: "1rem",
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              }}
            >
              <img
                src={movie.poster || "https://via.placeholder.com/200x300"}
                alt={movie.title}
                style={{ width: "100%", borderRadius: "4px" }}
              />
              <h3>{movie.title}</h3>
              <p>{movie.year}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
