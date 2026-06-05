import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <Link to="/">Home</Link> |{" "}
      <Link to="/about">About Us</Link> |{" "}
      <Link to="/contact">Contact Us</Link> |{" "}
      <Link to="/movies">Movies</Link> |{" "}
      <Link to="/music">Music</Link> |{" "}
      <Link to="/filter">Category Filter</Link> |{" "}
      <Link to="/favourites">Favourites</Link> |{" "}
      <Link to="/history">History</Link> |{" "}
      <Link to="/admin">Admin Upload</Link> |{" "}
      <Link to="/sync">Sync</Link> |{" "}
      <Link to="/profile">Profile</Link> |{" "}
      <Link to="/tvshows">TvShows</Link> |{" "}
      <Link to="/games">Games</Link> |{" "}
      <Link to="/login">Login</Link> |{" "}
      <Link to="/signup">Sign Up</Link>
      
    </nav>
  );
}

export default Navbar;