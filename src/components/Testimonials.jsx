import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Star, MapPin } from "lucide-react";
import { useNavigate } from "react-router-dom";

import resortPath from "../assets/resort_path.png";
import resortVeranda from "../assets/resort_veranda.png";
import viewFromVeranda from "../assets/view_from_veranda.jpg";

const attractions = [
  {
    name: "Kurumbalakotta Hill",
    location: "Kurumbalakotta, Wayanad",
    desc: "A popular nearby spot known for breathtaking sunrise views. It is a stunning monolith hill rising 990 meters above sea level, offering a 360-degree panoramic sight of Wayanad's valleys.",
    image: viewFromVeranda,
  },
  {
    name: "Kuruvadweep (Kuruva Island)",
    location: "Kabini River delta, Wayanad",
    desc: "A protected river delta known for bamboo rafting and dense evergreen river forest. Comprising a cluster of islands, it offers a peaceful walk through bamboo bridges and rich wildlife.",
    image: resortPath,
  },
  {
    name: "Banasura Sagar Dam",
    location: "Padinjarathara, Wayanad",
    desc: "India's largest earthen dam and the second largest in Asia. The dam supports a beautiful reservoir with floating islands, speedboats, and trekking trails towards Banasura Peak.",
    image: resortVeranda,
  }
];

const reviewsRow1 = [
  {
    name: "Amit Patel",
    role: "Traveler",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    review: "A peaceful rural escape! Waking up to birdsong and walking through the organic spice plantation was incredibly rejuvenating. Highly recommended for families.",
  },
  {
    name: "Andrew Piacquadio",
    role: "Explorer",
    rating: 4.8,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
    review: "Exceptional Wayanad hospitality! The local hosts cooked delicious home-cooked meals for us every day and recommended the best hidden paths around.",
  },
  {
    name: "Rohan Mehta",
    role: "Nature Lover",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
    review: "The cottage had a private entrance and a cozy outdoor fireplace. Sitting by the fire under stargazing skies made it a perfect holiday spot.",
  },
];

const reviewsRow2 = [
  {
    name: "Sneha Sharma",
    role: "Blogger",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop",
    review: "Banasura Sagar Dam and Kuruva Island are very close. It's the best base to explore Wayanad's major spots. The rooms are clean and spacious.",
  },
  {
    name: "Sarah Williams",
    role: "Designer",
    rating: 4.5,
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop",
    review: "A perfect blend of Kerala culture and comfort. The surroundings are quiet, free Wi-Fi is super fast, and the farm views are absolutely stunning.",
  },
  {
    name: "Vikram Sen",
    role: "Software Engineer",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=100&h=100&fit=crop",
    review: "Loved the shared kitchen and spacious rooms. The hosts make you feel at home. Wayal Wayanad Farm Resort is a true gem in Wayanad.",
  },
];

export default function Testimonials() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const navigate = useNavigate();

  const handleNext = () => {
    setCurrentIdx((prev) => (prev + 1) % attractions.length);
  };

  const handlePrev = () => {
    setCurrentIdx((prev) => (prev - 1 + attractions.length) % attractions.length);
  };

  return (
    <section className="relative w-full min-h-[600px] overflow-hidden bg-[#071311] text-white flex items-center py-24">
      
      {/* Background Image with AnimatePresence */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.img
            key={currentIdx}
            src={attractions[currentIdx].image}
            alt={attractions[currentIdx].name}
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 w-full h-full object-cover brightness-[0.55]"
          />
        </AnimatePresence>
        {/* Soft Transparent Gradient Overlay - Blends beautifully with background image */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#071311]/90 via-[#071311]/55 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071311]/80 via-transparent to-[#071311]/30 z-10" />
      </div>

      {/* Floating Overall Rating Badge in Top Right Corner */}
      <div className="absolute top-8 right-8 z-30 bg-white rounded-full px-3.5 py-1.5 flex items-center gap-1 text-gray-800 text-xs font-bold shadow-lg">
        <span className="text-[#d8b36a]">⭐</span>
        <span>4.9</span>
      </div>

      <div className="relative z-20 max-w-7xl mx-auto w-full px-6 md:px-12 lg:px-16 grid lg:grid-cols-[1fr_1.3fr] gap-12 items-center">
        
        {/* Left Column: Attraction Info & Slider Navigation */}
        <div className="text-left">
          
          {/* Slide Arrow Navigation & indicators on a single line */}
          <div className="flex items-center gap-4 mb-10">
            
            <button 
              onClick={handlePrev}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition duration-300"
            >
              <ChevronLeft size={18} />
            </button>

            {/* Dash Indicators in between */}
            <div className="flex items-center gap-1.5">
              {attractions.map((_, idx) => (
                <div 
                  key={idx}
                  className={`h-[3px] rounded-full transition-all duration-300 ${
                    idx === currentIdx ? "w-8 bg-white" : "w-4 bg-white/30"
                  }`}
                />
              ))}
            </div>
            
            <button 
              onClick={handleNext}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition duration-300"
            >
              <ChevronRight size={18} />
            </button>

          </div>

          {/* Attraction content details */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIdx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="space-y-4"
            >
              
              {/* Location pin tag */}
              <div className="flex items-center gap-1.5 text-white/70 text-xs font-sans uppercase tracking-[0.18em]">
                <MapPin size={12} className="text-white/60" />
                {attractions[currentIdx].location}
              </div>

              {/* Title */}
              <h3 
                className="text-white text-3xl md:text-5xl font-bold leading-tight font-serif drop-shadow-sm"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {attractions[currentIdx].name}
              </h3>

              {/* Description */}
              <p className="text-white/80 text-sm leading-relaxed max-w-md font-sans">
                {attractions[currentIdx].desc}
              </p>

            </motion.div>
          </AnimatePresence>

          {/* Call to action button */}
          <button 
            onClick={() => navigate("/about")}
            className="mt-8 bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-full text-xs font-semibold tracking-wide transition duration-300"
          >
            See other experience
          </button>

        </div>

        {/* Right Column: Staggered Floating Review Cards */}
        <div className="w-full flex flex-col gap-6 overflow-hidden py-4 select-none relative">
          
          {/* Shadow vignette gradients on sides */}
          <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-transparent to-transparent z-20 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-transparent to-transparent z-20 pointer-events-none" />

          {/* Row 1 - Sliding left-ward */}
          <div className="w-full overflow-hidden">
            <motion.div 
              animate={{ x: [0, -400] }}
              transition={{
                repeat: Infinity,
                duration: 35,
                ease: "linear"
              }}
              className="flex gap-6 w-max"
            >
              {[...reviewsRow1, ...reviewsRow1].map((rev, idx) => (
                <div 
                  key={idx}
                  className="bg-white/10 backdrop-blur-md border border-white/15 text-white rounded-2xl p-5 shadow-2xl w-[320px] flex-shrink-0 flex flex-col gap-4 hover:bg-white/20 hover:border-white/30 transition-all duration-300"
                >
                  {/* Card Header info */}
                  <div className="flex justify-between items-start">
                    
                    <div className="flex items-center gap-3">
                      <img 
                        src={rev.avatar} 
                        alt={rev.name}
                        className="w-10 h-10 rounded-full object-cover border border-white/20" 
                      />
                      <div className="text-left">
                        <span className="block font-bold text-white text-sm leading-tight">{rev.name}</span>
                        <span className="block text-white/50 text-[10px] font-sans tracking-wide mt-0.5">{rev.role}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 text-xs font-semibold text-white/90 bg-white/10 px-2 py-0.5 rounded-full">
                      <Star size={10} fill="#d8b36a" className="text-[#d8b36a]" />
                      <span className="ml-1 text-xs font-bold text-white">{rev.rating}</span>
                    </div>

                  </div>

                  {/* Card Body text */}
                  <p className="text-white/80 text-xs leading-relaxed text-left font-sans">
                    "{rev.review}"
                  </p>

                </div>
              ))}
            </motion.div>
          </div>

          {/* Row 2 - Sliding right-ward */}
          <div className="w-full overflow-hidden">
            <motion.div 
              animate={{ x: [-400, 0] }}
              transition={{
                repeat: Infinity,
                duration: 35,
                ease: "linear"
              }}
              className="flex gap-6 w-max"
            >
              {[...reviewsRow2, ...reviewsRow2].map((rev, idx) => (
                <div 
                  key={idx}
                  className="bg-white/10 backdrop-blur-md border border-white/15 text-white rounded-2xl p-5 shadow-2xl w-[320px] flex-shrink-0 flex flex-col gap-4 hover:bg-white/20 hover:border-white/30 transition-all duration-300"
                >
                  {/* Card Header info */}
                  <div className="flex justify-between items-start">
                    
                    <div className="flex items-center gap-3">
                      <img 
                        src={rev.avatar} 
                        alt={rev.name}
                        className="w-10 h-10 rounded-full object-cover border border-white/20" 
                      />
                      <div className="text-left">
                        <span className="block font-bold text-white text-sm leading-tight">{rev.name}</span>
                        <span className="block text-white/50 text-[10px] font-sans tracking-wide mt-0.5">{rev.role}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 text-xs font-semibold text-white/90 bg-white/10 px-2 py-0.5 rounded-full">
                      <Star size={10} fill="#d8b36a" className="text-[#d8b36a]" />
                      <span className="ml-1 text-xs font-bold text-white">{rev.rating}</span>
                    </div>

                  </div>

                  {/* Card Body text */}
                  <p className="text-white/80 text-xs leading-relaxed text-left font-sans">
                    "{rev.review}"
                  </p>

                </div>
              ))}
            </motion.div>
          </div>

        </div>

      </div>

    </section>
  );
}