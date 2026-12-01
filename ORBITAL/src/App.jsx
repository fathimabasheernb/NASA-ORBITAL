import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Astronomy from "./pages/Astronomy";
import Asteroids from "./pages/Asteroids";
import Earth from "./pages/Earth";
import SpaceWeather from "./pages/SpaceWeather";
import Gallery from "./pages/Gallery";
import Favorites from "./pages/Favorites";

function App() {
  return (
    <BrowserRouter>
      <div className="space-background min-h-screen text-white">
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/astronomy" element={<Astronomy />} />
          <Route path="/asteroids" element={<Asteroids />} />
          <Route path="/earth" element={<Earth />} />
          <Route path="/space-weather" element={<SpaceWeather />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/favorites" element={<Favorites />} />
        </Routes>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;