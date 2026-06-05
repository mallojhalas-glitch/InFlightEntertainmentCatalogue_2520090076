import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="container">
      <h1>Welcome to In-Flight Entertainment Catalogue</h1>

      <p>
        Browse movies, music, TV shows and games for your flight.
      </p>

      <div style={{ marginTop: "20px" }}>
        <Link to="/movies">
          <button>Explore Movies</button>
        </Link>

        <Link to="/music">
          <button style={{ marginLeft: "10px" }}>
            Browse Music
          </button>
        </Link>
      </div>
    </div>
  );
}

export default Home;