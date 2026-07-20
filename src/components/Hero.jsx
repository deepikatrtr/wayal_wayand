import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  Calendar,
  PlayCircle,
  Leaf,
  Award,
  ChevronDown,
  User,
  X,
  MapPin,
  Home,
} from "lucide-react";

import HeroImage1 from "../assets/resort_house.jpg";
import HeroImage2 from "../assets/resort_night.png";
import HeroImage3 from "../assets/resort_veranda.png";
import HeroImage4 from "../assets/resort_path.png";
import HeroImage5 from "../assets/resort_front_car.jpg";
import HeroImage6 from "../assets/view_from_veranda.jpg";
import HeroImage7 from "../assets/veranda_walkway_1.jpg";
import HeroImage8 from "../assets/veranda_walkway_2.jpg";

const heroImages = [
  HeroImage1,
  HeroImage2,
  HeroImage3,
  HeroImage4,
  HeroImage5,
  HeroImage6,
  HeroImage7,
  HeroImage8,
];
const AboutImage = HeroImage5;

export default function Hero() {
  const [currentImage, setCurrentImage] = useState(0);
  const [storyOpen, setStoryOpen] = useState(false);
  const navigate = useNavigate();

  // Booking fields
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2 Adults, 0 Children");
  const [villaType, setVillaType] = useState("Any");
  const [showGuestDropdown, setShowGuestDropdown] = useState(false);
  const [showVillaDropdown, setShowVillaDropdown] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  const handleSearch = () => {
    navigate(`/booking?in=${checkIn}&out=${checkOut}&guests=${encodeURIComponent(guests)}&villa=${encodeURIComponent(villaType)}`);
  };

  return (
    <section className="w-full">
      <div className="w-full">

        {/* HERO SECTION */}
        <div className="relative min-h-screen w-full flex items-center pt-32 pb-44 lg:pb-40 overflow-hidden">
          
          {/* Background Images with AnimatePresence */}
          <div className="absolute inset-0 z-0">
            <AnimatePresence mode="wait">
              <motion.img
                key={currentImage}
                src={heroImages[currentImage]}
                alt="Wayal Wayanad Farm Resort"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.0 }}
                className="absolute inset-0 w-full h-full object-cover brightness-[0.7]"
              />
            </AnimatePresence>
            {/* Vignette Gradients */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/45 to-black/20" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/45" />
          </div>

          {/* Hero Content */}
          <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-12 lg:px-16 mt-8">
            <div className="max-w-3xl">

              {/* Left Content Column */}
              <div className="text-left">

                {/* Subtitle with Leaf icon */}
                <motion.p
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="text-[#a3c4a0] font-semibold tracking-[0.25em] text-xs uppercase flex items-center gap-2 mb-4"
                >
                  <Leaf size={14} className="text-[#a3c4a0]" />
                  Kerala · India
                </motion.p>

                {/* Main Heading */}
                <motion.h1
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
                  className="text-white text-5xl md:text-7xl lg:text-[4.8rem] font-light leading-[1.1] mb-5 drop-shadow-lg font-serif"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Wayal Wayanad <br />
                  <span className="italic font-normal text-[#a3c4a0]">A Farm Sanctuary</span>
                </motion.h1>

                {/* Divider Line with Leaf Ornament */}
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.7, delay: 0.4 }}
                  className="flex items-center gap-3 my-5"
                >
                  <div className="h-[1px] w-12 bg-white/20" />
                  <Leaf size={12} className="text-white/70 fill-white/20" />
                  <div className="h-[1px] w-12 bg-white/20" />
                </motion.div>

                {/* Paragraph */}
                <motion.p
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.5 }}
                  className="text-white/85 text-base md:text-lg leading-relaxed max-w-xl mb-8 font-light"
                >
                  Find your stillness.
                </motion.p>

                {/* Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  className="flex flex-wrap gap-4"
                >
                  <Link
                    to="/villas"
                    className="bg-[#183c2a] hover:bg-[#225039] text-white px-8 py-3.5 rounded-xl font-bold flex items-center gap-2.5 transition duration-300 text-xs uppercase tracking-widest hover:-translate-y-0.5 shadow-[0_4px_20px_rgba(24,60,42,0.3)]"
                  >
                    <Calendar size={16} className="text-white" />
                    Book Stay
                  </Link>

                  <button
                    onClick={() => setStoryOpen(true)}
                    className="border border-white/35 hover:border-white hover:bg-white/10 text-white px-8 py-3.5 rounded-xl font-bold flex items-center gap-2.5 transition duration-300 text-xs uppercase tracking-widest hover:-translate-y-0.5"
                  >
                    <PlayCircle size={16} className="text-white" />
                    Explore
                  </button>
                </motion.div>

                {/* Location Badge */}
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.7, delay: 0.7 }}
                  className="mt-8 flex items-center gap-2 border border-white/25 bg-black/20 rounded-full px-4 py-2 w-fit text-white/80 text-xs font-sans tracking-wide"
                >
                  <MapPin size={12} className="text-white" />
                  Panamaram, Wayanad
                </motion.div>

              </div>

            </div>
          </div>
        </div>


        {/* BOTTOM SECTION WITH BEIGE/GREEN BACKGROUND */}
        <div className="relative bg-[#083b35] pt-10 lg:pt-16 pb-10 lg:pb-2 border-b border-white/10">
          
          {/* BOOKING availability pill floating exactly on the boundary on desktop, inline on mobile */}
          <div className="w-full lg:absolute lg:-top-12 lg:left-0 lg:right-0 z-30 max-w-7xl mx-auto px-6">
            <div className="bg-white/95 backdrop-blur-md rounded-[24px] md:rounded-[32px] shadow-[0_25px_60px_rgba(0,0,0,0.12)] p-3 md:p-4 border border-white/20 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-2">
              
              {/* Input Check-In */}
              <div className="flex-1 flex items-center gap-3.5 px-5 py-3 rounded-2xl hover:bg-gray-50/60 transition duration-200 border-b lg:border-b-0 lg:border-r border-gray-100 pb-2 lg:pb-0">
                <Calendar className="text-[#183c2a] flex-shrink-0" size={18} />
                <div className="flex-1">
                  <label className="block text-gray-400 text-[10px] font-semibold uppercase tracking-widest">Check-in</label>
                  <input 
                    type="date" 
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="block w-full text-gray-800 font-bold text-sm outline-none mt-0.5 bg-transparent cursor-pointer"
                  />
                </div>
              </div>

              {/* Input Check-Out */}
              <div className="flex-1 flex items-center gap-3.5 px-5 py-3 rounded-2xl hover:bg-gray-50/60 transition duration-200 border-b lg:border-b-0 lg:border-r border-gray-100 pb-2 lg:pb-0">
                <Calendar className="text-[#183c2a] flex-shrink-0" size={18} />
                <div className="flex-1">
                  <label className="block text-gray-400 text-[10px] font-semibold uppercase tracking-widest">Check-out</label>
                  <input 
                    type="date" 
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="block w-full text-gray-800 font-bold text-sm outline-none mt-0.5 bg-transparent cursor-pointer"
                  />
                </div>
              </div>

              {/* Input Guests */}
              <div className="flex-1 flex items-center gap-3.5 px-5 py-3 rounded-2xl hover:bg-gray-50/60 transition duration-200 border-b lg:border-b-0 lg:border-r border-gray-100 pb-2 lg:pb-0 relative">
                <User className="text-[#183c2a] flex-shrink-0" size={18} />
                <div className="flex-1 cursor-pointer" onClick={() => { setShowGuestDropdown(!showGuestDropdown); setShowVillaDropdown(false); }}>
                  <label className="block text-gray-400 text-[10px] font-semibold uppercase tracking-widest">Guests</label>
                  <div className="flex items-center justify-between mt-0.5">
                    <span className="text-gray-800 font-bold text-sm">{guests}</span>
                    <ChevronDown className="text-gray-400 flex-shrink-0 ml-1" size={14} />
                  </div>
                </div>

                {/* Guest Dropdown */}
                {showGuestDropdown && (
                  <div className="absolute top-full left-0 right-0 mt-3 bg-white rounded-2xl border border-gray-100 shadow-[0_15px_45px_rgba(0,0,0,0.1)] p-4 z-40 text-gray-800 animate-scaleIn">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Select Guests</p>
                    <div className="space-y-1">
                      {[
                        "1 Adult, 0 Children",
                        "2 Adults, 0 Children",
                        "2 Adults, 1 Child",
                        "2 Adults, 2 Children",
                        "4 Adults, 0 Children",
                      ].map((opt, idx) => (
                        <button
                          key={idx}
                          onClick={() => {
                            setGuests(opt);
                            setShowGuestDropdown(false);
                          }}
                          className="w-full text-left py-2 px-3 rounded-xl hover:bg-gray-50 text-sm font-semibold text-gray-700 hover:text-[#183c2a] transition duration-150"
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Input Cottage type selector */}
              <div className="flex-1 flex items-center gap-3.5 px-5 py-3 rounded-2xl hover:bg-gray-50/60 transition duration-200 relative pb-2 lg:pb-0">
                <Home className="text-[#183c2a] flex-shrink-0" size={18} />
                <div className="flex-1 cursor-pointer" onClick={() => { setShowVillaDropdown(!showVillaDropdown); setShowGuestDropdown(false); }}>
                  <label className="block text-gray-400 text-[10px] font-semibold uppercase tracking-widest">Cottage Type</label>
                  <div className="flex items-center justify-between mt-0.5">
                    <span className="text-gray-800 font-bold text-sm">{villaType}</span>
                    <ChevronDown className="text-gray-400 flex-shrink-0 ml-1" size={14} />
                  </div>
                </div>

                {/* Villa Dropdown */}
                {showVillaDropdown && (
                  <div className="absolute top-full left-0 right-0 mt-3 bg-white rounded-2xl border border-gray-100 shadow-[0_15px_45px_rgba(0,0,0,0.1)] p-4 z-40 text-gray-800 animate-scaleIn">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Select Room / Cottage</p>
                    <div className="space-y-1">
                      {[
                        "Any",
                        "Spacious Family Room",
                        "Deluxe Garden Cottage",
                        "Premium Farm Cottage",
                      ].map((opt, idx) => (
                        <button
                          key={idx}
                          onClick={() => {
                            setVillaType(opt);
                            setShowVillaDropdown(false);
                          }}
                          className="w-full text-left py-2 px-3 rounded-xl hover:bg-gray-50 text-sm font-semibold text-gray-700 hover:text-[#183c2a] transition duration-150"
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Check Availability Button - Styled Premium Green */}
              <button 
                onClick={handleSearch}
                className="bg-[#183c2a] hover:bg-[#225039] text-white px-8 py-4.5 rounded-2xl font-bold transition-all duration-300 text-sm whitespace-nowrap shadow-[0_10px_25px_rgba(24,60,42,0.25)] hover:shadow-[0_15px_30px_rgba(24,60,42,0.35)] hover:-translate-y-0.5 cursor-pointer ml-0 lg:ml-2 mt-2 lg:mt-0"
              >
                Check Availability
              </button>

            </div>
          </div>


        </div>


        {/* WHITE WELCOME SECTION */}
        <div className="bg-white mx-4 lg:mx-8 mt-10 lg:mt-4 px-6 pt-16 pb-12 md:px-12 md:pt-20 md:pb-16 lg:px-20 lg:pt-24 lg:pb-16 rounded-[40px] shadow-sm">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">

            {/* Welcome Image with Offset Frame */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative pl-6 pb-6"
            >
              {/* Decorative background border */}
              <div className="absolute top-6 left-0 right-6 bottom-0 border-2 border-[#a3c4a0] rounded-[30px] -z-0" />
              <img
                src={AboutImage}
                alt="Wayal Wayanad Farm Resort Front View"
                className="w-full h-[300px] md:h-[450px] lg:h-[520px] object-cover rounded-[30px] shadow-2xl relative z-10"
              />
            </motion.div>

            {/* Welcome Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-left"
            >
              <span className="text-[#a3c4a0] text-xs font-bold uppercase tracking-[0.25em] mb-1.5 block">
                Welcome to Wayal Wayanad
              </span>
              
              <h2 
                className="text-[#163b34] text-4xl md:text-5xl lg:text-6xl font-extralight leading-[1.1] mb-3.5 font-serif"
              >
                Farm Resort <br />
                <span className="font-semibold italic text-[#a3c4a0]">Your Rural Escape</span>
              </h2>

              <div className="h-[1px] w-20 bg-[#a3c4a0] mb-4" />

              <div className="space-y-4 text-gray-600 text-base md:text-lg font-light leading-relaxed">
                <p>
                  Nestled in Panamaram, Wayanad, our farm resort offers a peaceful
                  rural getaway surrounded by lush greenery. Enjoy spacious family
                  rooms, free Wi-Fi, a shared kitchen, a sunny terrace, garden,
                  and a children's play area — all in the heart of nature.
                </p>

                <p>
                  Savour delicious homemade local meals and explore the best of
                  Wayanad — from Kuruva Island and Banasura Sagar Dam to
                  Edakkal Caves and breathtaking sunrise viewpoints.
                </p>
              </div>

              <button
                onClick={() => navigate("/villas")}
                className="mt-6 bg-[#163b34] hover:bg-[#235334] text-white px-9 py-4 rounded-full font-bold text-xs uppercase tracking-widest transition-all duration-300 shadow-[0_10px_25px_rgba(22,83,52,0.15)] hover:-translate-y-0.5 cursor-pointer inline-flex items-center gap-2.5"
              >
                <span>Explore Rooms</span>
                <span className="text-[#a3c4a0] font-serif text-base">→</span>
              </button>
            </motion.div>

          </div>
        </div>

      </div>

      {/* Story Video Modal */}
      {storyOpen && (
        <div className="fixed inset-0 bg-black/85 z-[10000] flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-[#083b35] border border-white/10 rounded-2xl w-full max-w-4xl p-6 relative shadow-2xl">
            <button 
              onClick={() => setStoryOpen(false)}
              className="absolute top-4 right-4 text-white/80 hover:text-white"
            >
              <X size={24} />
            </button>
            
            <h3 
              className="text-white text-3xl mb-6 text-center"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Our Story - Wayal Wayanad
            </h3>
            
            {/* Embed Placeholder Video */}
            <div className="relative aspect-video rounded-xl overflow-hidden bg-black border border-white/5">
              <iframe 
                className="absolute inset-0 w-full h-full"
                src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1" 
                title="Wayal Wayanad Resort Video Story"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
            
            <p className="text-white/60 text-sm mt-4 text-center">
              Watch how we combine agriculture, nature, and peaceful family hospitality in Kerala.
            </p>
          </div>
        </div>
      )}

    </section>
  );
}