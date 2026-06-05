import { useState } from "react";

function AdminUpload() {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [duration, setDuration] = useState("");

  const handleUpload = () => {
    if (
      title.trim() === "" ||
      category.trim() === "" ||
      duration.trim() === ""
    ) {
      alert("Please fill all fields");
      return;
    }

    const newMovie = {
      title,
      category,
      duration
    };

    const movies =
      JSON.parse(localStorage.getItem("adminMovies")) || [];

    movies.push(newMovie);

    localStorage.setItem(
      "adminMovies",
      JSON.stringify(movies)
    );

    alert("Movie Added Successfully");

    setTitle("");
    setCategory("");
    setDuration("");
  };

  return (
    <div className="container">
      <h1>Admin Upload Panel</h1>

      <input
        type="text"
        placeholder="Movie Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <br />

      <input
        type="text"
        placeholder="Category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />

      <br />

      <input
        type="text"
        placeholder="Duration"
        value={duration}
        onChange={(e) => setDuration(e.target.value)}
      />

      <br />

      <button onClick={handleUpload}>
        Upload
      </button>
    </div>
  );
}

export default AdminUpload;