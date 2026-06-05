import { useEffect, useState } from "react";

function History() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const data =
      JSON.parse(localStorage.getItem("history")) || [];

    setHistory(data);
  }, []);

  return (
    <div className="container">
      <h1>History</h1>

      {history.length === 0 ? (
        <p>No recently viewed items.</p>
      ) : (
        history.map((item, index) => (
          <div key={index} className="card">
            <h3>{item.name}</h3>
            <p>{item.genre || item.artist}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default History;