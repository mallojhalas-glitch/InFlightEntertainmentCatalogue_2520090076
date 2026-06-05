function TvShows() {
  const shows = [
    { id: 1, name: "Friends" },
    { id: 2, name: "Money Heist" },
    { id: 3, name: "Dark" }
  ];

  return (
    <div className="container">
      <h1>TV Shows</h1>

      {shows.map((show) => (
        <div className="card" key={show.id}>
          <h3>{show.name}</h3>
        </div>
      ))}
    </div>
  );
}

export default TvShows;