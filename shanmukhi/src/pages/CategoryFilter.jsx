import { useState } from "react";

function CategoryFilter() {
  const movies = [
    { id: 1, name: "Avatar", category: "Sci-Fi" },
    { id: 2, name: "Avengers", category: "Action" },
    { id: 3, name: "Interstellar", category: "Sci-Fi" },
    { id: 4, name: "Bahubali", category: "Action" },
    { id: 5, name: "Frozen", category: "Animation" }
  ];

  const [category, setCategory] = useState("All");

  const filteredMovies =
    category === "All"
      ? movies
      : movies.filter((movie) => movie.category === category);

  return (
    <div className="container">
      <h1>Category Filter</h1>

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option>All</option>
        <option>Action</option>
        <option>Sci-Fi</option>
        <option>Animation</option>
      </select>

      {filteredMovies.map((movie) => (
        <div key={movie.id} className="card">
          <h3>{movie.name}</h3>
          <p>{movie.category}</p>
        </div>
      ))}
    </div>
  );
}

export default CategoryFilter;