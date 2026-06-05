import { useEffect, useState } from "react";

function Favourites() {
  const [favourites, setFavourites] = useState([]);

  useEffect(() => {
    const data =
      JSON.parse(localStorage.getItem("favourites")) || [];
    setFavourites(data);
  }, []);

  return (
    <div className="container">
      <h1>Favourites</h1>

      {favourites.length === 0 ? (
        <p>No favourites added.</p>
      ) : (
        favourites.map((item, index) => (
          <div key={index} className="card">
            <h3>{item.name}</h3>
            <p>{item.genre || item.artist}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default Favourites;