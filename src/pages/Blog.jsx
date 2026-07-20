import { motion } from "framer-motion";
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
    transition: { staggerChildren: 0.08 },
  },
};

// Variants for each blog card
const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Blog() {
  return (
    <div className="bg-[#fdfbf8] text-[#163b34] overflow-hidden">

      {/* 1. HERO BANNER - Matching Serenity/Carmelina theme */}
      <section className="relative h-[450px] w-full flex items-center justify-center text-center overflow-hidden">
        <img
          src={resortPath}
          alt="Blog Banner"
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
            Blog
          </motion.h1>

          {/* Breadcrumb — fade in after hero */}
          <motion.div
            className="text-white/60 text-xs font-sans tracking-widest uppercase pt-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <Link to="/" className="hover:underline">Home</Link> &gt; <span className="text-white">Blog</span>
          </motion.div>
        </div>
      </section>

      {/* 2. MAIN SECTION HEADER */}
      <section className="max-w-7xl mx-auto px-6 md:px-8 pt-24 pb-12">
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Section heading — scroll-reveal */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-[#d8b36a] text-xs uppercase tracking-[0.25em] font-bold mb-3">OUR BLOG</p>
            <h2
              className="text-3xl md:text-5xl font-light text-[#163b34] font-serif"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Our News &amp; Article
            </h2>
          </motion.div>
          <div className="text-gray-500 text-sm md:text-base leading-relaxed lg:pt-6">
            Stay connected with the latest travel stories, local sightseeing guides, traditional culinary recipes, and authentic hospitality updates from Wayal Wayanad Farm Resort in Kerala.
          </div>
        </div>
      </section>

      {/* 3. ASYMMETRIC GRID OF ARTICLES/CARDS */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 pb-28">

        {/* Grid container — stagger children on scroll */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
          variants={gridContainerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >

          {/* Spot 1: Tall Left Card (spans row 1 and 2 in Column 1) */}
          <motion.div
            variants={cardVariants}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.25 }}
            className="group lg:col-span-1 lg:row-span-2 h-[350px] lg:h-[620px] rounded-3xl overflow-hidden shadow-lg border border-gray-150 relative cursor-pointer"
          >
            <img src={resortVeranda} alt="Safety Tips" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent z-10" />
            
            <div className="absolute bottom-0 p-6 z-20 text-left space-y-2">
              <span className="text-white/70 text-[10px] font-bold tracking-widest uppercase">
                🕒 December 26, 2026
              </span>
              <h3
                className="text-white text-xl font-bold font-serif leading-tight"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Safety And Security Tips For Travelers
              </h3>
            </div>
          </motion.div>

          {/* Spot 2: Center Top Card */}
          <motion.div
            variants={cardVariants}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.25 }}
            className="group lg:col-span-1 lg:row-span-1 h-[220px] lg:h-[298px] rounded-3xl overflow-hidden shadow-lg border border-gray-150 relative cursor-pointer"
          >
            <img src={resortHouse} alt="Choose Destination" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent z-10" />
            
            <div className="absolute bottom-0 p-6 z-20 text-left space-y-2">
              <span className="text-white/70 text-[10px] font-bold tracking-widest uppercase">
                🕒 December 26, 2026
              </span>
              <h3
                className="text-white text-lg font-bold font-serif leading-tight"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Steps To Choose The Best Destination
              </h3>
            </div>
          </motion.div>

          {/* Spot 3: Right Top Card */}
          <motion.div
            variants={cardVariants}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.25 }}
            className="group lg:col-span-1 lg:row-span-1 h-[220px] lg:h-[298px] rounded-3xl overflow-hidden shadow-lg border border-gray-150 relative cursor-pointer"
          >
            <img src={resortFrontCar} alt="Planning Trip" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent z-10" />
            
            <div className="absolute bottom-0 p-6 z-20 text-left space-y-2">
              <span className="text-white/70 text-[10px] font-bold tracking-widest uppercase">
                🕒 December 26, 2026
              </span>
              <h3
                className="text-white text-lg font-bold font-serif leading-tight"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                18 Easy Steps To Planning Your Trip
              </h3>
            </div>
          </motion.div>

          {/* Spot 4: Center Bottom Card */}
          <motion.div
            variants={cardVariants}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.25 }}
            className="group lg:col-span-1 lg:row-span-1 h-[220px] lg:h-[298px] rounded-3xl overflow-hidden shadow-lg border border-gray-150 relative cursor-pointer"
          >
            <img src={viewFromVeranda} alt="Best Hotels" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent z-10" />
            
            <div className="absolute bottom-0 p-6 z-20 text-left space-y-2">
              <span className="text-white/70 text-[10px] font-bold tracking-widest uppercase">
                🕒 December 26, 2026
              </span>
              <h3
                className="text-white text-lg font-bold font-serif leading-tight"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                These Are The 7 Best Hotels In The World
              </h3>
            </div>
          </motion.div>

          {/* Spot 5: Right Bottom Card */}
          <motion.div
            variants={cardVariants}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.25 }}
            className="group lg:col-span-1 lg:row-span-1 h-[220px] lg:h-[298px] rounded-3xl overflow-hidden shadow-lg border border-gray-150 relative cursor-pointer"
          >
            <img src={resortNight} alt="Selected Resort" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent z-10" />
            
            <div className="absolute bottom-0 p-6 z-20 text-left space-y-2">
              <span className="text-white/70 text-[10px] font-bold tracking-widest uppercase">
                🕒 December 26, 2026
              </span>
              <h3
                className="text-white text-lg font-bold font-serif leading-tight"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Wayal Selected As Top 3 Farm Resort
              </h3>
            </div>
          </motion.div>

          {/* Spot 6: Wide Bottom Left Horizontal Card */}
          <motion.div
            variants={cardVariants}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.25 }}
            className="group lg:col-span-2 lg:row-span-1 h-[250px] lg:h-[320px] rounded-3xl overflow-hidden shadow-lg border border-gray-150 relative cursor-pointer"
          >
            <img src={verandaWalkway1} alt="Walkway Deck" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent z-10" />
            
            <div className="absolute bottom-0 p-6 z-20 text-left space-y-2">
              <span className="text-white/70 text-[10px] font-bold tracking-widest uppercase">
                🕒 December 26, 2026
              </span>
              <h3
                className="text-white text-xl font-bold font-serif leading-tight"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                18 Easy Steps To Planning Your Trip
              </h3>
            </div>
          </motion.div>

          {/* Spot 7: Wide Bottom Right Horizontal Card */}
          <motion.div
            variants={cardVariants}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.25 }}
            className="group lg:col-span-1 lg:row-span-1 h-[250px] lg:h-[320px] rounded-3xl overflow-hidden shadow-lg border border-gray-150 relative cursor-pointer"
          >
            <img src={verandaWalkway2} alt="Walkway Sunlit" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent z-10" />
            
            <div className="absolute bottom-0 p-6 z-20 text-left space-y-2">
              <span className="text-white/70 text-[10px] font-bold tracking-widest uppercase">
                🕒 December 26, 2026
              </span>
              <h3
                className="text-white text-xl font-bold font-serif leading-tight"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                These Are The 7 Best Hotels In The World
              </h3>
            </div>
          </motion.div>

        </motion.div>

      </section>

      <Footer />

    </div>
  );
}