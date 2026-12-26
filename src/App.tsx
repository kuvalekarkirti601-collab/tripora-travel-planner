
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home/Home";
import Explore from "./pages/Explore/Explore";
import Planner from "./pages/Planner/planner";
import Itinerary from "./pages/Itinerary/Itinerary";

import MyTravelSpace from "./pages/MyTravelSpace/MyTravelSpace";
import About from "./pages/About/About";
import Account from "./pages/Account/Account";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <Navbar />

        <main>
          <Routes>
            {/* Home */}
            <Route path="/" element={<Home />} />

            {/* Explore - Destinations, Regions, Map and Stay Finder */}
            <Route path="/explore" element={<Explore />} />
            <Route path="/explore/:regionName" element={<Explore />} />
            <Route path="/map" element={<Explore />} />
            <Route path="/stay-finder" element={<Explore />} />

            {/* Trip Planner */}
            <Route path="/plan" element={<Planner />} />
            <Route path="/itinerary" element={<Itinerary />} />

            {/* My Travel Space - My Trips and Favorites */}
            <Route path="/my-trips" element={<MyTravelSpace />} />
            <Route path="/favorites" element={<MyTravelSpace />} />
            <Route path="/my-travel-space" element={<MyTravelSpace />} />

            {/* About, Contact and FAQ */}
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<About />} />
            <Route path="/faq" element={<About />} />

            {/* Account - Login, Signup and Profile */}
            <Route path="/account" element={<Account />} />
            <Route path="/login" element={<Account />} />
            <Route path="/signup" element={<Account />} />
            <Route path="/profile" element={<Account />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
