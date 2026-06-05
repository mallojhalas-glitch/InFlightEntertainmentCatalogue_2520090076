import { useState } from "react";

function Movies() {
  const [search, setSearch] = useState("");

  const movies = [
    { id: 1, name: "Avatar", genre: "Sci-Fi" },
    { id: 2, name: "Avengers", genre: "Action" },
    { id: 3, name: "Interstellar", genre: "Sci-Fi" },
    { id: 4, name: "Bahubali", genre: "Action" }
  ];

  const addFavourite = (movie) => {
    const favourites =
      JSON.parse(localStorage.getItem("favourites")) || [];

    favourites.push(movie);

    localStorage.setItem(
      "favourites",
      JSON.stringify(favourites)
    );

    alert("Added to Favourites");
  };

  const addHistory = (movie) => {
    const history =
      JSON.parse(localStorage.getItem("history")) || [];

    history.push(movie);

    localStorage.setItem(
      "history",
      JSON.stringify(history)
    );

    alert("Added to History");
  };

  return (
    <div className="container">
      <h1>Movies</h1>

      <input
        type="text"
        placeholder="Search Movies..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "10px",
          width: "250px",
          marginBottom: "20px",
          borderRadius: "5px"
        }}
      />

      {movies
        .filter((movie) =>
          movie.name
            .toLowerCase()
            .includes(search.toLowerCase())
        )
        .map((movie) => (
          <div key={movie.id} className="card">
            <h3>{movie.name}</h3>

            <p>{movie.genre}</p>

            <button
              onClick={() => addFavourite(movie)}
            >
              Add to Favourites
            </button>

            <button
              onClick={() => addHistory(movie)}
            >
              View
            </button>
          </div>
        ))}
    </div>
  );
}

export default Movies;