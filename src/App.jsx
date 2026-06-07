import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Destinations from "./pages/Destinations";
import DestinationDetails from "./pages/DestinationDetails";
import Bookings from "./pages/Bookings";
import Contact from "./pages/Contact";
import Profile from "./pages/Profile";
import AddDestination from "./pages/AddDestination";

import "./styles.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Navbar />

        <main className="content">
          <Routes>
            <Route path="/" element={<Home />} />

            <Route path="/about" element={<About />} />

            <Route
              path="/destinations"
              element={<Destinations />}
            />

            <Route
              path="/destinations/:id"
              element={<DestinationDetails />}
            />

            <Route
              path="/bookings"
              element={<Bookings />}
            />

            <Route
              path="/contact"
              element={<Contact />}
            />

            <Route
              path="/profile"
              element={<Profile />}
            />

            <Route
              path="/add-destination"
              element={<AddDestination />}
            />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;