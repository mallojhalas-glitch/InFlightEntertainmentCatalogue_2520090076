function Games() {
  const games = [
    "Chess",
    "Sudoku",
    "Tic Tac Toe"
  ];

  return (
    <div className="container">
      <h1>Games</h1>

      {games.map((game, index) => (
        <div className="card" key={index}>
          <h3>{game}</h3>
        </div>
      ))}
    </div>
  );
}

export default Games;