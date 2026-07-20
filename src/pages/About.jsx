import { motion } from "framer-motion";
import { Award, Users, Heart, Star, MapPin } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Footer from "../components/Footer";

import heroImg from "../assets/view_from_veranda.jpg"; 
import aboutImg from "../assets/resort_veranda.png";
import teamImg from "../assets/resort_path.png";
import frontImg from "../assets/resort_front_car.jpg";
import houseImg from "../assets/resort_house.jpg";

const values = [
  {
    icon: Award,
    title: "Rural Authenticity",
    description:
      "A genuine farm resort experience rooted in the natural beauty of Wayanad.",
  },
  {
    icon: Heart,
    title: "Homemade Hospitality",
    description:
      "Warm, family-style care with delicious homemade local meals every day.",
  },
  {
    icon: Users,
    title: "Family Friendly",
    description:
      "Spacious family rooms, a play area, and a garden for guests of all ages.",
  },
  {
    icon: Star,
    title: "Nature Immersion",
    description:
      "Lush greenery, an outdoor fireplace, a terrace, and breathtaking Wayanad views.",
  },
];

// ─── Animation Variants ──────────────────────────────────────────────────────

const fadeUpViewport = {
  hidden: { opacity: 0, y: 25 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const imageReveal = {
  hidden: { opacity: 0, scale: 0.95 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.7, ease: "easeOut" } },
};

const cardStaggerContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const cardItem = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

const statItem = {
  hidden: { opacity: 0, scale: 0.8 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: "easeOut" } },
};

const statStaggerContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

// ─────────────────────────────────────────────────────────────────────────────

export default function About() {
  const navigate = useNavigate();

  return (
    <div className="bg-[#fdfbf8] text-[#163b34] overflow-hidden">

      {/* HERO SECTION - Matching Serenity theme */}
      <section className="relative h-screen w-full overflow-hidden flex items-center justify-center text-center">

        <img
          src={heroImg}
          alt="Wayal Wayanad Valley View"
          className="absolute inset-0 w-full h-full object-cover brightness-[0.6]"
        />

        <div className="absolute inset-0 bg-[#071311]/50" />

        <div className="relative z-10 max-w-4xl mx-auto px-6 mt-16">
          {/* Breadcrumb line — delay 0.3 */}
          <motion.p
            className="text-white text-xs uppercase tracking-[0.3em] font-medium mb-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            THE
          </motion.p>
          
          {/* Hero H1 */}
          <motion.h1
            className="text-white text-4xl md:text-7xl font-light uppercase tracking-wider mb-6 leading-none"
            style={{ fontFamily: "'Playfair Display', serif" }}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1 }}
          >
            Wayal Wayanad
          </motion.h1>

          {/* Subtitle — delay 0.5 */}
          <motion.p
            className="text-[#a3c4a0] text-2xl md:text-3xl font-medium tracking-wide mb-10"
            style={{ fontFamily: "'Alex Brush', cursive" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            Escape to the Serene Beauty of Wayanad
          </motion.p>

          <motion.button
            onClick={() => navigate("/booking")}
            className="bg-[#183c2a] text-white text-xs font-bold tracking-[0.2em] uppercase py-4 px-10 hover:bg-[#225039] hover:scale-105 transition-all duration-300 shadow-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            Book Now
          </motion.button>
        </div>

      </section>

      {/* INTRO ABOUT CARD - Where Nature Meets Comfort (Split Container) */}
      <section className="relative py-28 px-6 bg-[#fdfbf8]">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 rounded-[32px] overflow-hidden shadow-2xl border border-gray-100">
          
          {/* Left Side: Sunlit Serene Image */}
          <motion.div
            className="relative h-[320px] md:h-auto overflow-hidden"
            variants={imageReveal}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
          >
            <img 
              src={aboutImg} 
              alt="Where Nature Meets Comfort" 
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-[#163b34]/15" />
          </motion.div>

          {/* Right Side: Olive Box Content */}
          <div className="bg-[#243525] pt-10 px-10 pb-[2px] md:pt-16 md:px-16 md:pb-[2px] flex flex-col justify-center text-left text-white relative">
            {/* Cursive subtitle */}
            <motion.p
              className="text-[#a3c4a0] text-2xl mb-2 font-medium"
              style={{ fontFamily: "'Alex Brush', cursive" }}
              variants={fadeUpViewport}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
            >
              Welcome to Wayal Wayanad
            </motion.p>

            {/* Heading */}
            <motion.h2
              className="text-white text-2xl md:text-3xl font-light uppercase tracking-widest leading-snug mb-5"
              style={{ fontFamily: "'Playfair Display', serif" }}
              variants={fadeUpViewport}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
            >
              Where Nature Meets Comfort
            </motion.h2>

            {/* Divider line */}
            <div className="h-[1px] w-16 bg-[#d0dfcd]/40 mb-6" />

            {/* Paragraph */}
            <motion.p
              className="text-white/80 text-sm md:text-base leading-relaxed mb-4"
              variants={fadeUpViewport}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
            >
              Wayal Wayanad Farm Resort, located in Panamaram, offers a peaceful rural getaway surrounded by lush greenery. Guests enjoy spacious family rooms, free Wi-Fi, and a shared kitchen.
            </motion.p>
            
            <motion.p
              className="text-white/80 text-sm md:text-base leading-relaxed"
              variants={fadeUpViewport}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
            >
              Our central location makes it the perfect base to explore major Wayanad attractions like Kuruvadweep river delta (16 km), Banasura Sagar Dam (21 km), and Kurumbalakotta Hill known for its sunrise views.
            </motion.p>
          </div>

        </div>
      </section>



      {/* STAYS SHOWCASE - Reverted to classic dark-theme card layout */}
      <section className="py-28 bg-[#083b35] text-white border-t border-white/5">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            variants={fadeUpViewport}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
          >
            <p 
              className="text-[#a3c4a0] text-3xl mb-2"
              style={{ fontFamily: "'Alex Brush', cursive" }}
            >
              Stay
            </p>

            <h2 
              className="text-3xl md:text-4xl uppercase tracking-widest font-light text-white"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              - Our Rooms -
            </h2>

            <p className="text-white/60 text-xs uppercase tracking-widest mt-4">
              We offer three distinct, peaceful spaces designed for your comfort
            </p>
          </motion.div>
        </div>

        {/* Stagger container for room cards */}
        <motion.div
          className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto px-6"
          variants={cardStaggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
        >
          
          {/* Card 1: Spacious Family Room */}
          <motion.div 
            variants={cardItem}
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="bg-[#0d4d46] rounded-[35px] overflow-hidden shadow-2xl border border-white/10 text-left flex flex-col justify-between"
          >
            <div>
              <div className="h-[250px] overflow-hidden">
                <img src={houseImg} alt="Spacious Family Room" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-8">
                <div className="flex justify-between items-baseline gap-2">
                  <h3 className="font-serif font-bold text-xl text-white">Family Room</h3>
                  <span className="text-[#a3c4a0] font-bold text-sm whitespace-nowrap">₹4,500/night</span>
                </div>
                <p className="text-white/70 text-xs mt-4 leading-relaxed">Designed for families seeking a peaceful getaway, featuring ample space and shared kitchen access.</p>
                
                {/* Features Pills */}
                <div className="grid grid-cols-2 gap-2 mt-6">
                  {["Free Wi-Fi", "Daily Housekeeping", "Shared Kitchen", "Play Area Access"].map((f, i) => (
                    <div key={i} className="bg-white/10 rounded-full px-3 py-1.5 text-[10px] text-white text-center whitespace-nowrap overflow-hidden text-ellipsis">
                      {f}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="p-8 pt-0">
              <button onClick={() => navigate("/room/family-room")} className="w-full bg-[#183c2a] text-white py-2.5 rounded-full hover:bg-[#225039] hover:scale-[1.02] transition font-semibold text-xs shadow-md">
                View Details
              </button>
            </div>
          </motion.div>

          {/* Card 2: Deluxe Garden Cottage */}
          <motion.div 
            variants={cardItem}
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="bg-[#0d4d46] rounded-[35px] overflow-hidden shadow-2xl border border-white/10 text-left flex flex-col justify-between"
          >
            <div>
              <div className="h-[250px] overflow-hidden">
                <img src={aboutImg} alt="Deluxe Garden Cottage" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-8">
                <div className="flex justify-between items-baseline gap-2">
                  <h3 className="font-serif font-bold text-xl text-white">Garden Cottage</h3>
                  <span className="text-[#a3c4a0] font-bold text-sm whitespace-nowrap">₹6,500/night</span>
                </div>
                <p className="text-white/70 text-xs mt-4 leading-relaxed">Enjoy your own private entrance and cozy outdoor seating with direct views of our green farm areas.</p>
                
                {/* Features Pills */}
                <div className="grid grid-cols-2 gap-2 mt-6">
                  {["Private Entrance", "Free Wi-Fi", "Daily Housekeeping", "Garden Terrace"].map((f, i) => (
                    <div key={i} className="bg-white/10 rounded-full px-3 py-1.5 text-[10px] text-white text-center whitespace-nowrap overflow-hidden text-ellipsis">
                      {f}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="p-8 pt-0">
              <button onClick={() => navigate("/room/garden-cottage")} className="w-full bg-[#183c2a] text-white py-2.5 rounded-full hover:bg-[#225039] hover:scale-[1.02] transition font-semibold text-xs shadow-md">
                View Details
              </button>
            </div>
          </motion.div>

          {/* Card 3: Premium Farm Cottage */}
          <motion.div 
            variants={cardItem}
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="bg-[#0d4d46] rounded-[35px] overflow-hidden shadow-2xl border border-white/10 text-left flex flex-col justify-between"
          >
            <div>
              <div className="h-[250px] overflow-hidden">
                <img src={teamImg} alt="Premium Farm Cottage" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-8">
                <div className="flex justify-between items-baseline gap-2">
                  <h3 className="font-serif font-bold text-xl text-white">Farm Cottage</h3>
                  <span className="text-[#a3c4a0] font-bold text-sm whitespace-nowrap">₹8,500/night</span>
                </div>
                <p className="text-white/70 text-xs mt-4 leading-relaxed">Our finest cottage featuring close access to the outdoor fireplace, private entrance, and backup power.</p>
                
                {/* Features Pills */}
                <div className="grid grid-cols-2 gap-2 mt-6">
                  {["Private Entrance", "Fireplace Access", "Free Wi-Fi", "Backup Power"].map((f, i) => (
                    <div key={i} className="bg-white/10 rounded-full px-3 py-1.5 text-[10px] text-white text-center whitespace-nowrap overflow-hidden text-ellipsis">
                      {f}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="p-8 pt-0">
              <button onClick={() => navigate("/room/farm-cottage")} className="w-full bg-[#183c2a] text-white py-2.5 rounded-full hover:bg-[#225039] hover:scale-[1.02] transition font-semibold text-xs shadow-md">
                View Details
              </button>
            </div>
          </motion.div>

        </motion.div>

      </section>

      {/* VALUES - Modern elegant grid cards */}
      <section className="py-32 bg-[#243525] text-white">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-24">
            <motion.div
              variants={fadeUpViewport}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
            >
              <p className="text-[#a3c4a0] text-xs uppercase tracking-[0.25em] font-medium mb-3">Our Core</p>
              <h2 
                className="text-4xl md:text-5xl font-light uppercase tracking-widest font-serif"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                What We Stand For
              </h2>
            </motion.div>
          </div>

          {/* Values stagger container */}
          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={cardStaggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
          >
            {values.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={index}
                  variants={cardItem}
                  whileHover={{ y: -8 }}
                  className="bg-white/5 border border-white/10 p-8 rounded-[24px] shadow-lg transition-all duration-300 text-left hover:bg-white/10 hover:border-white/20"
                >
                  <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-[#a3c4a0] mb-6">
                    <Icon size={24} />
                  </div>
                  <h3 
                    className="text-xl font-bold font-serif mb-3 text-white"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-white/60 text-xs leading-relaxed leading-normal font-sans">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>

        </div>
      </section>

      {/* TEAM SECTION - Splitscreen style */}
      <section className="max-w-7xl mx-auto px-6 py-32 bg-[#fdfbf8]">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-16 items-center">
          
          <motion.div
            variants={imageReveal}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
          >
            <img
              src={frontImg}
              alt="Wayal Wayanad Local Team"
              className="w-full rounded-[30px] shadow-2xl object-cover h-[450px]"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-left"
          >
            <p className="text-gray-400 text-xs uppercase tracking-widest mb-3">Our Team</p>
            <motion.h2
              className="text-4xl md:text-5xl font-light text-[#163b34] uppercase tracking-wide leading-tight mb-8"
              style={{ fontFamily: "'Playfair Display', serif" }}
              variants={fadeUpViewport}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
            >
              Warm Local Hosts
            </motion.h2>

            <p className="text-gray-600 text-sm leading-relaxed mb-6">
              Our friendly team is passionate about Wayanad and dedicated to making every guest feel truly at home. From cooking traditional local meals to recommending the best hidden spots, we're here for you every step of the way.
            </p>

            <p className="text-gray-600 text-sm leading-relaxed">
              Daily housekeeping, private entrances for each cottage, indoor play areas for children, and an outdoor fireplace — thoughtful touches crafted to ensure your stay is seamless and memorable.
            </p>
          </motion.div>

        </div>
      </section>

      {/* CTA SECTION - Discover Wayanad */}
      <section className="bg-[#243525] py-28 text-white relative">
        {/* Accent background blur */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(163,196,160,0.03),transparent)] pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center px-6 relative z-10">
          <motion.p
            className="text-[#a3c4a0] text-xs uppercase tracking-[0.2em] font-medium mb-3"
            variants={fadeUpViewport}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
          >
            Explore Wayanad
          </motion.p>
          
          <motion.h2
            className="text-4xl md:text-6xl font-light uppercase tracking-wider leading-tight mb-6"
            style={{ fontFamily: "'Playfair Display', serif" }}
            variants={fadeUpViewport}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
          >
            Discover Wayanad <br /> With Us
          </motion.h2>

          <motion.p
            className="text-white/70 text-sm md:text-base mt-6 max-w-xl mx-auto leading-relaxed"
            variants={fadeUpViewport}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
          >
            Book your stay at Wayal Wayanad Farm Resort and wake up surrounded by greenery, enjoy homemade local meals, and set off on adventures to Wayanad's most beautiful spots.
          </motion.p>

          <motion.button
            onClick={() => navigate("/booking")}
            className="mt-10 bg-[#183c2a] text-white text-xs font-bold tracking-[0.2em] uppercase py-4 px-10 hover:bg-[#225039] hover:scale-105 transition-all duration-300 shadow-lg"
            variants={fadeUpViewport}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
          >
            Book Your Stay
          </motion.button>
        </div>
      </section>

      <Footer />

    </div>
  );
}