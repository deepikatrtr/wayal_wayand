import { motion } from "framer-motion";
import { useState } from "react";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";

// Assets imports
import resortNight from "../assets/resort_night.png";
import resortHouse from "../assets/resort_house.jpg";
import resortVeranda from "../assets/resort_veranda.png";
import resortPath from "../assets/resort_path.png";
import resortFrontCar from "../assets/resort_front_car.jpg";
import viewFromVeranda from "../assets/view_from_veranda.jpg";
import verandaWalkway1 from "../assets/veranda_walkway_1.jpg";
import verandaWalkway2 from "../assets/veranda_walkway_2.jpg";

// Variants for stagger container
const gridContainerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
};

// Variants for each gallery image cell
const cellVariants = {
  hidden: { opacity: 0, scale: 0.92 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Gallery() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <div className="bg-[#fdfbf8] text-[#163b34] overflow-hidden">

      {/* 1. HERO BANNER - Matching Serenity/Carmelina theme */}
      <section className="relative h-[450px] w-full flex items-center justify-center text-center overflow-hidden">
        <img
          src={viewFromVeranda}
          alt="Gallery Banner"
          className="absolute inset-0 w-full h-full object-cover brightness-[0.5]"
        />
        
        <div className="absolute inset-0 bg-black/45 z-10" />

        <div className="relative z-20 max-w-4xl mx-auto px-6 mt-16 space-y-4">
          {/* Hero h1 — animate on mount */}
          <motion.h1
            className="text-white text-5xl md:text-7xl font-light uppercase tracking-wider"
            style={{ fontFamily: "'Playfair Display', serif" }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            Gallery
          </motion.h1>
          
          <p className="text-[#a3c4a0] text-[10px] md:text-xs uppercase tracking-[0.3em] font-bold">
            - Discover Wayal Wayanad Through Pictures -
          </p>

          <div className="text-white/60 text-xs font-sans tracking-widest uppercase pt-6">
            <Link to="/" className="hover:underline">Home</Link> • <span className="text-white">Gallery</span>
          </div>
        </div>
      </section>

      {/* 2. MASONRY GALLERY GRID */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-24">

        {/* Filter tabs — fade in on scroll */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        />

        {/* Gallery grid container — stagger children on scroll */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch"
          variants={gridContainerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >

          {/* Spot 1: Vertical Left Tall Cottage View */}
          <motion.div
            variants={cellVariants}
            whileHover={{ scale: 1.03, zIndex: 10 }}
            transition={{ duration: 0.3 }}
            className="lg:col-span-1 lg:row-span-2 h-[350px] lg:h-[720px] rounded-3xl overflow-hidden shadow-lg border border-gray-150 relative group cursor-pointer"
          >
            <img src={resortVeranda} alt="Cottage Veranda" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
              <span className="text-white font-serif text-lg">Cottage Veranda Deck</span>
            </div>
          </motion.div>

          {/* Spot 2: Center-Left Top Horizontal House View */}
          <motion.div
            variants={cellVariants}
            whileHover={{ scale: 1.03, zIndex: 10 }}
            transition={{ duration: 0.3 }}
            className="lg:col-span-1 lg:row-span-1 h-[220px] lg:h-[348px] rounded-3xl overflow-hidden shadow-lg border border-gray-150 relative group cursor-pointer"
          >
            <img src={resortHouse} alt="Resort Cottages" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
              <span className="text-white font-serif text-lg">Deluxe Cottages</span>
            </div>
          </motion.div>

          {/* Spot 3: Center-Right Top Horizontal Garden Entry */}
          <motion.div
            variants={cellVariants}
            whileHover={{ scale: 1.03, zIndex: 10 }}
            transition={{ duration: 0.3 }}
            className="lg:col-span-1 lg:row-span-1 h-[220px] lg:h-[348px] rounded-3xl overflow-hidden shadow-lg border border-gray-150 relative group cursor-pointer"
          >
            <img src={resortFrontCar} alt="Resort Garden Front" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
              <span className="text-white font-serif text-lg">Front Lawn Gardens</span>
            </div>
          </motion.div>

          {/* Spot 4: Vertical Right Tall Sunlit Walkway */}
          <motion.div
            variants={cellVariants}
            whileHover={{ scale: 1.03, zIndex: 10 }}
            transition={{ duration: 0.3 }}
            className="lg:col-span-1 lg:row-span-2 h-[350px] lg:h-[720px] rounded-3xl overflow-hidden shadow-lg border border-gray-150 relative group cursor-pointer"
          >
            <img src={verandaWalkway2} alt="Walkway Sunrise" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
              <span className="text-white font-serif text-lg">Sunlit Wooden Walkways</span>
            </div>
          </motion.div>

          {/* Spot 5: Wide Horizontal Center Scenic Valley View */}
          <motion.div
            variants={cellVariants}
            whileHover={{ scale: 1.03, zIndex: 10 }}
            transition={{ duration: 0.3 }}
            className="lg:col-span-2 lg:row-span-1 h-[250px] lg:h-[348px] rounded-3xl overflow-hidden shadow-lg border border-gray-150 relative group cursor-pointer"
          >
            <img src={viewFromVeranda} alt="Valley outlook" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
              <span className="text-white font-serif text-lg">Spectacular Valley View</span>
            </div>
          </motion.div>

          {/* Spot 6: Square-ish bottom center-left Spice Pathway */}
          <motion.div
            variants={cellVariants}
            whileHover={{ scale: 1.03, zIndex: 10 }}
            transition={{ duration: 0.3 }}
            className="lg:col-span-1 lg:row-span-1 h-[220px] lg:h-[348px] rounded-3xl overflow-hidden shadow-lg border border-gray-150 relative group cursor-pointer"
          >
            <img src={resortPath} alt="Spices plantation walking path" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
              <span className="text-white font-serif text-lg">Plantation Walking Paths</span>
            </div>
          </motion.div>

          {/* Spot 7: Square bottom center-right bonfire night cottages */}
          <motion.div
            variants={cellVariants}
            whileHover={{ scale: 1.03, zIndex: 10 }}
            transition={{ duration: 0.3 }}
            className="lg:col-span-1 lg:row-span-1 h-[220px] lg:h-[348px] rounded-3xl overflow-hidden shadow-lg border border-gray-150 relative group cursor-pointer"
          >
            <img src={resortNight} alt="Night resort bonfire" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
              <span className="text-white font-serif text-lg">Resort Night Bonfire</span>
            </div>
          </motion.div>

          {/* Spot 8: Horizontal bottom right Deck terrace */}
          <motion.div
            variants={cellVariants}
            whileHover={{ scale: 1.03, zIndex: 10 }}
            transition={{ duration: 0.3 }}
            className="lg:col-span-1 lg:row-span-1 h-[220px] lg:h-[348px] rounded-3xl overflow-hidden shadow-lg border border-gray-150 relative group cursor-pointer"
          >
            <img src={verandaWalkway1} alt="Cottage deck walkways" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
              <span className="text-white font-serif text-lg">Terrace Deck Sitting</span>
            </div>
          </motion.div>

        </motion.div>

      </section>

      {/* 3. NEWSLETTER EVENT BANNER SECTION - Carmelina theme */}
      <motion.section
        className="bg-[#0b211d] text-white py-16 px-6 relative overflow-hidden"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        
        {/* Subtle accent blur */}
        <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-white/5 blur-2xl pointer-events-none" />

        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-8 relative z-10">
          
          <h2
            className="text-white text-2xl md:text-3xl font-light font-serif tracking-wide text-center lg:text-left"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Join Our Newsletter &amp; Event
          </h2>

          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row items-center w-full lg:w-auto gap-4">
            <input
              type="email"
              required
              placeholder="Email Address..."
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-transparent border border-white/20 px-6 py-3.5 text-white text-xs w-full sm:w-[320px] focus:outline-none focus:border-white transition-colors"
            />
            
            <button
              type="submit"
              className="bg-white hover:bg-gray-100 text-[#0b211d] px-8 py-3.5 text-xs font-bold tracking-widest uppercase transition duration-300 w-full sm:w-auto"
            >
              {subscribed ? "Subscribed!" : "Subscribe"}
            </button>
          </form>

        </div>
      </motion.section>

      <Footer />

    </div>
  );
}