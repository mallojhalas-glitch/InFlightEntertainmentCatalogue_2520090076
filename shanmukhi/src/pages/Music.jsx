import { useState } from "react";

function Music() {
  const [search, setSearch] = useState("");

  const songs = [
    { id: 1, name: "Shape of You", artist: "Ed Sheeran" },
    { id: 2, name: "Perfect", artist: "Ed Sheeran" },
    { id: 3, name: "Believer", artist: "Imagine Dragons" },
    { id: 4, name: "Naatu Naatu", artist: "Rahul Sipligunj" }
  ];

  const addFavourite = (song) => {
    const favourites =
      JSON.parse(localStorage.getItem("favourites")) || [];

    favourites.push(song);

    localStorage.setItem(
      "favourites",
      JSON.stringify(favourites)
    );

    alert("Added to Favourites");
  };

  const addHistory = (song) => {
    const history =
      JSON.parse(localStorage.getItem("history")) || [];

    history.push(song);

    localStorage.setItem(
      "history",
      JSON.stringify(history)
    );

    alert("Added to History");
  };

  return (
    <div className="container">
      <h1>Music</h1>

      <input
        type="text"
        placeholder="Search Music..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "10px",
          width: "250px",
          marginBottom: "20px",
          borderRadius: "5px"
        }}
      />

      {songs
        .filter((song) =>
          song.name
            .toLowerCase()
            .includes(search.toLowerCase())
        )
        .map((song) => (
          <div key={song.id} className="card">
            <h3>{song.name}</h3>

            <p>{song.artist}</p>

            <button
              onClick={() => addFavourite(song)}
            >
              Add to Favourites
            </button>

            <button
              onClick={() => addHistory(song)}
            >
              View
            </button>
          </div>
        ))}
    </div>
  );
}

export default Music;