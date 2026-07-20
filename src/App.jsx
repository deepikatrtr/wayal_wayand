import {
  HashRouter,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";

import Navbar from "./components/Navbar";
import ScrollToTop from "./components/ScrollToTop";
import Loading from "./components/Loading";
import WhatsAppButton from "./components/WhatsAppButton";
import PageTransition from "./components/PageTransition";

import Home from "./pages/Home";
import About from "./pages/About";
import Villas from "./pages/Villas";
import RoomDetails from "./pages/RoomDetails";
import Gallery from "./pages/Gallery";
import Blog from "./pages/Blog";
import Contact from "./pages/Contact";

// Inner component that reads location for AnimatePresence key
function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>

        <Route path="/" element={
          <PageTransition><Home /></PageTransition>
        } />

        <Route path="/about" element={
          <PageTransition><About /></PageTransition>
        } />

        <Route path="/villas" element={
          <PageTransition><Villas /></PageTransition>
        } />

        <Route path="/room/:id" element={
          <PageTransition><RoomDetails /></PageTransition>
        } />

        <Route path="/gallery" element={
          <PageTransition><Gallery /></PageTransition>
        } />

        <Route path="/blog" element={
          <PageTransition><Blog /></PageTransition>
        } />

        <Route path="/contact" element={
          <PageTransition><Contact /></PageTransition>
        } />

        <Route path="/booking" element={
          <PageTransition><Villas /></PageTransition>
        } />

      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Loading />;

  return (
    <HashRouter>
      <ScrollToTop />
      <Navbar />
      <WhatsAppButton />
      <AnimatedRoutes />
    </HashRouter>
  );
}
