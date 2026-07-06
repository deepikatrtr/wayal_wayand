import {
HashRouter,
Routes,
Route,
} from "react-router-dom";

import { useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import ScrollToTop from "./components/ScrollToTop";
import Loading from "./components/Loading";

import Home from "./pages/Home";
import About from "./pages/About";
import Villas from "./pages/Villas";
import Gallery from "./pages/Gallery";
import Blog from "./pages/Blog";
import Contact from "./pages/Contact";
import Booking from "./pages/Booking";

export default function App() {
const [loading, setLoading] = useState(true);

useEffect(() => {
const timer = setTimeout(() => {
setLoading(false);
}, 2500);


return () => clearTimeout(timer);


}, []);

if (loading) {
return <Loading />;
}

return ( <HashRouter>

  <ScrollToTop />

  <Navbar />

  <Routes>

    <Route
      path="/"
      element={<Home />}
    />

    <Route
      path="/about"
      element={<About />}
    />

    <Route
      path="/villas"
      element={<Villas />}
    />

    <Route
      path="/gallery"
      element={<Gallery />}
    />

    <Route
      path="/blog"
      element={<Blog />}
    />

    <Route
      path="/contact"
      element={<Contact />}
    />

    <Route
      path="/booking"
      element={<Booking />}
    />

  </Routes>

</HashRouter>


);
}
