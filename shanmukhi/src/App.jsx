import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./pages/Navbar";
import Home from "./pages/Home";
import Aboutus from "./pages/Aboutus";
import Contactus from "./pages/Contactus";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Movies from "./pages/Movies";
import Music from "./pages/Music";
import CategoryFilter from "./pages/CategoryFilter";
import Favourites from "./pages/Favourites";
import History from "./pages/History";
import AdminUpload from "./pages/AdminUpload";
import Sync from "./pages/Sync";
import Profile from "./pages/Profile";
import TvShows from "./pages/TvShows";
import Games from "./pages/Games";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<Aboutus />} />
        <Route path="/contact" element={<Contactus />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/movies" element={<Movies />} />
        <Route path="/music" element={<Music />} />
        <Route path="/filter" element={<CategoryFilter />} />
        <Route path="/favourites" element={<Favourites />} />
        <Route path="/history" element={<History />} />
        <Route path="/admin" element={<AdminUpload />} />
        <Route path="/sync" element={<Sync />} />
         <Route path="/profile" element={<Profile />} />
         <Route path="/tvshows" element={<TvShows />} />
<        Route path="/games" element={<Games />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;