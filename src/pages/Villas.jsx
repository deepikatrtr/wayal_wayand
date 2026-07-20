import { motion } from "framer-motion";
import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { MapPin, Search, ChevronDown, Home as HomeIcon } from "lucide-react";
import Footer from "../components/Footer";

// Assets imports
import heroImg from "../assets/resort_house.jpg";
import villa1 from "../assets/resort_house.jpg";
import villa2 from "../assets/resort_veranda.png";
import villa3 from "../assets/resort_path.png";

const villasData = [
  {
    id: "family-room",
    name: "Spacious Family Room",
    price: "₹4,500",
    priceNum: 4500,
    image: villa1,
    location: "Wayal, Wayanad",
    tag: "Family Stay",
    beds: "2 Beds",
    baths: "1 Bath",
    size: "450 SQ FT",
    guests: 4,
    description: "Designed for families seeking a peaceful getaway, featuring ample space, modern comfort, and shared kitchen access.",
  },
  {
    id: "garden-cottage",
    name: "Deluxe Garden Cottage",
    price: "₹6,500",
    priceNum: 6500,
    image: villa2,
    location: "Wayal, Wayanad",
    tag: "Most Popular",
    beds: "1 Bed",
    baths: "1 Bath",
    size: "380 SQ FT",
    guests: 2,
    description: "Enjoy your own private entrance and cozy outdoor seating with direct views of our lush green farm and garden areas.",
  },
  {
    id: "farm-cottage",
    name: "Premium Farm Cottage",
    price: "₹8,500",
    priceNum: 8500,
    image: villa3,
    location: "Wayal, Wayanad",
    tag: "Premium Cottage",
    beds: "1 Bed",
    baths: "1 Bath",
    size: "500 SQ FT",
    guests: 3,
    description: "Our finest accommodation featuring a private entrance, spacious layout, and closest access to the cozy outdoor fireplace.",
  },
];

export default function Villas() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // Parse check-in, check-out, guests and cottage type from URL query parameters
  const initIn = searchParams.get("in") || "";
  const initOut = searchParams.get("out") || "";
  const initGuests = searchParams.get("guests") || "2 Adults, 0 Children";
  const initVilla = searchParams.get("villa") || "";

  // Booking Form State
  const [formName, setFormName] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formPhone, setFormPhone] = useState("");
  const [formCottage, setFormCottage] = useState(initVilla === "Any" ? "" : initVilla);
  const [formCheckIn, setFormCheckIn] = useState(initIn);
  const [formCheckOut, setFormCheckOut] = useState(initOut);
  const [formGuests, setFormGuests] = useState(initGuests);
  const [formRequests, setFormRequests] = useState("");

  // Filter states
  const [selectedType, setSelectedType] = useState("Any");
  const [selectedPrice, setSelectedPrice] = useState("Any");
  const [selectedGuests, setSelectedGuests] = useState("Any");

  const [appliedType, setAppliedType] = useState("Any");
  const [appliedPrice, setAppliedPrice] = useState("Any");
  const [appliedGuests, setAppliedGuests] = useState("Any");

  const handleFilterSearch = (e) => {
    e.preventDefault();
    setAppliedType(selectedType);
    setAppliedPrice(selectedPrice);
    setAppliedGuests(selectedGuests);
  };

  // Filtered villas list
  const filteredVillas = villasData.filter((v) => {
    // 1. Filter by Room/Cottage Type
    if (appliedType !== "Any") {
      if (appliedType === "Family Room" && v.id !== "family-room") return false;
      if (appliedType === "Garden Cottage" && v.id !== "garden-cottage") return false;
      if (appliedType === "Farm Cottage" && v.id !== "farm-cottage") return false;
    }

    // 2. Filter by Price
    if (appliedPrice !== "Any") {
      if (appliedPrice === "Under ₹6,000" && v.priceNum >= 6000) return false;
      if (appliedPrice === "₹6,000 - ₹8,000" && (v.priceNum < 6000 || v.priceNum > 8000)) return false;
      if (appliedPrice === "Above ₹8,000" && v.priceNum <= 8000) return false;
    }

    // 3. Filter by Guest capacity
    if (appliedGuests !== "Any") {
      if (Number(appliedGuests) !== v.guests) return false;
    }

    return true;
  });

  return (
    <div className="bg-[#f0f4f2] text-[#163b34] overflow-hidden min-h-screen">

      {/* 1. HERO BANNER — full bleed edge-to-edge, no rounding, no padding */}
      <section className="relative w-full h-[520px] md:h-[580px] flex flex-col justify-between overflow-hidden">

        {/* Background image — truly fills the full viewport width */}
        <img
          src={heroImg}
          alt="Wayal Wayanad Stays"
          className="absolute inset-0 w-full h-full object-cover brightness-[0.5] z-0"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/25 to-black/60 z-10" />

        {/* Heading content — top left */}
        <div className="relative z-20 text-left px-6 md:px-14 pt-32 max-w-3xl">
          <span className="text-[#a3c4a0] text-xs uppercase font-bold tracking-[0.25em]">WAYAL WAYANAD</span>
          <h1
            className="text-white text-3xl md:text-5xl font-light uppercase tracking-wide leading-tight mt-3"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Your Peaceful Sanctuary <br /> In The Heart Of Wayanad
          </h1>
        </div>

        {/* Floating Search Filter Bar — pinned to bottom of hero */}
        <form
          onSubmit={handleFilterSearch}
          className="relative z-20 w-full px-6 md:px-14 pb-10"
        >
          <div className="max-w-4xl bg-white rounded-3xl md:rounded-full p-4 shadow-2xl border border-gray-150 grid grid-cols-1 md:grid-cols-4 gap-4 items-center">

            
            {/* Type Filter */}
            <div className="flex flex-col text-left px-4 border-b md:border-b-0 md:border-r border-gray-100 pb-3 md:pb-0">
              <label className="text-gray-400 text-[10px] uppercase font-bold tracking-wider">Type</label>
              <div className="relative mt-1">
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="w-full bg-transparent text-gray-700 font-bold text-sm focus:outline-none appearance-none pr-6 cursor-pointer"
                >
                  <option value="Any">Any Accommodation</option>
                  <option value="Family Room">Family Room</option>
                  <option value="Garden Cottage">Garden Cottage</option>
                  <option value="Farm Cottage">Farm Cottage</option>
                </select>
                <ChevronDown size={14} className="absolute right-0 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* Price Filter */}
            <div className="flex flex-col text-left px-4 border-b md:border-b-0 md:border-r border-gray-100 pb-3 md:pb-0">
              <label className="text-gray-400 text-[10px] uppercase font-bold tracking-wider">Price Range</label>
              <div className="relative mt-1">
                <select
                  value={selectedPrice}
                  onChange={(e) => setSelectedPrice(e.target.value)}
                  className="w-full bg-transparent text-gray-700 font-bold text-sm focus:outline-none appearance-none pr-6 cursor-pointer"
                >
                  <option value="Any">Any Price</option>
                  <option value="Under ₹6,000">Under ₹6,000</option>
                  <option value="₹6,000 - ₹8,000">₹6,000 - ₹8,000</option>
                  <option value="Above ₹8,000">Above ₹8,000</option>
                </select>
                <ChevronDown size={14} className="absolute right-0 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* Guests Filter */}
            <div className="flex flex-col text-left px-4 border-b md:border-b-0 md:border-r border-gray-100 pb-3 md:pb-0 last:border-none">
              <label className="text-gray-400 text-[10px] uppercase font-bold tracking-wider">Guests Capacity</label>
              <div className="relative mt-1">
                <select
                  value={selectedGuests}
                  onChange={(e) => setSelectedGuests(e.target.value)}
                  className="w-full bg-transparent text-gray-700 font-bold text-sm focus:outline-none appearance-none pr-6 cursor-pointer"
                >
                  <option value="Any">Any Guests</option>
                  <option value="2">2 Guests</option>
                  <option value="3">3 Guests</option>
                  <option value="4">4 Guests</option>
                </select>
                <ChevronDown size={14} className="absolute right-0 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* Search Button */}
            <button 
              type="submit"
              className="bg-[#183c2a] hover:bg-[#225039] text-white rounded-2xl md:rounded-full py-4 px-6 font-semibold flex items-center justify-center gap-2 transition duration-300 shadow-md text-sm cursor-pointer mt-2 md:mt-0"
            >
              <Search size={16} />
              <span>Search</span>
            </button>

          </div>
        </form>

      </section>

      {/* 2. PROPERTY LISTING CARDS GRID */}
      <section className="max-w-7xl mx-auto px-6 pb-28">
        
        {/* Results counter */}
        <div className="text-left mb-8 flex justify-between items-center px-2">
          <span className="text-gray-500 text-xs font-bold uppercase tracking-wider">
            Showing {filteredVillas.length} Accommodations
          </span>
          { (appliedType !== "Any" || appliedPrice !== "Any" || appliedGuests !== "Any") && (
            <button 
              onClick={() => {
                setSelectedType("Any");
                setSelectedPrice("Any");
                setSelectedGuests("Any");
                setAppliedType("Any");
                setAppliedPrice("Any");
                setAppliedGuests("Any");
              }}
              className="text-xs text-[#183c2a] font-bold underline cursor-pointer"
            >
              Clear Filters
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {filteredVillas.map((villa, index) => (
            <motion.div
              key={villa.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="bg-[#f8f5ee] rounded-[32px] overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.015)] border border-[#d0dfcd]/40 flex flex-col justify-between hover:border-[#a3c4a0] hover:shadow-[0_20px_45px_rgba(24,60,42,0.06)] transition-all duration-300"
            >
              
              {/* Image & tag */}
              <div className="relative h-[240px] overflow-hidden">
                <img
                  src={villa.image}
                  alt={villa.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
                
                {/* Badge Overlay */}
                <span className="absolute top-4 left-4 bg-[#183c2a] text-white text-[9px] font-bold uppercase tracking-[0.25em] px-3.5 py-1.5 rounded-full shadow-md">
                  {villa.tag}
                </span>
              </div>

              {/* Card Body */}
              <div className="p-6 text-left space-y-4">
                
                {/* Location pin */}
                <div className="flex items-center gap-1 text-gray-400 text-xs">
                  <MapPin size={14} className="text-gray-400" />
                  <span>{villa.location}</span>
                </div>

                {/* Title */}
                <h3 
                  className="text-xl font-bold text-[#163b34] font-serif"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {villa.name}
                </h3>

                {/* Specs row */}
                <div className="flex items-center gap-4 text-xs font-semibold text-gray-500 pt-1">
                  <div className="flex items-center gap-1">
                    <span>🛏️</span>
                    <span>{villa.beds}</span>
                  </div>

                  <div className="flex items-center gap-1">
                    <span>🛁</span>
                    <span>{villa.baths}</span>
                  </div>

                  <div className="flex items-center gap-1">
                    <span>📐</span>
                    <span>{villa.size}</span>
                  </div>
                </div>

                <div className="h-[1px] bg-gray-100 w-full" />

                {/* Bottom Bar: Price and Details button */}
                <div className="flex justify-between items-center pt-2">
                  
                  <div className="text-left">
                    <span className="block text-gray-400 text-[9px] uppercase tracking-wider font-bold">Price</span>
                    <span className="text-lg font-bold text-[#163b34]">{villa.price} / night</span>
                  </div>

                  <button 
                    onClick={() => navigate(`/room/${villa.id}`)}
                    className="bg-[#183c2a] hover:bg-[#225039] text-white text-xs font-bold py-3 px-5 rounded-xl transition duration-300 shadow-md flex items-center gap-1"
                  >
                    <span>View Details</span>
                    <span>→</span>
                  </button>

                </div>

              </div>

            </motion.div>
          ))}

        </div>

        {filteredVillas.length === 0 && (
          <div className="bg-white rounded-3xl p-16 text-center border border-gray-200/60 shadow-sm max-w-xl mx-auto mt-12">
            <HomeIcon className="mx-auto text-gray-300 mb-4" size={48} />
            <h4 className="font-serif text-lg font-bold text-gray-800">No Accommodations Found</h4>
            <p className="text-gray-500 text-sm mt-2">No rooms match your active search filters. Try adjusting your selections or clearing filters.</p>
            <button 
              onClick={() => {
                setSelectedType("Any");
                setSelectedPrice("Any");
                setSelectedGuests("Any");
                setAppliedType("Any");
                setAppliedPrice("Any");
                setAppliedGuests("Any");
              }}
              className="mt-6 bg-[#183c2a] text-white hover:bg-[#225039] px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider transition"
            >
              Reset All Filters
            </button>
          </div>
        )}

      </section>

      {/* BOOKING FORM SECTION */}
      <section className="bg-[#f0f4f2] px-6 md:px-12 lg:px-16 py-24 max-w-7xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-[#183c2a] text-xs uppercase tracking-[0.25em] font-bold mb-3">Reserve Your Stay</p>
          <h2 className="text-[#163b34] text-3xl md:text-5xl font-light" style={{ fontFamily: "'Playfair Display', serif" }}>
            Book Your Perfect Cottage
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-[1fr_380px] gap-10 items-start">

          {/* LEFT — Booking Form */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="bg-white rounded-[32px] p-8 md:p-10 shadow-[0_8px_40px_rgba(0,0,0,0.06)] border border-gray-100"
          >
            <h3 className="text-[#163b34] text-2xl font-bold mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>
              Booking Details
            </h3>
            <p className="text-gray-400 text-xs mb-8">Fill in the details below and we'll confirm your reservation.</p>

            <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); alert("Reservation request submitted! We will contact you shortly."); }}>

              <div className="grid md:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="block text-[#163b34] text-xs font-bold uppercase tracking-wide">Full Name</label>
                  <input 
                    type="text" 
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="Enter your full name" 
                    className="w-full bg-[#f8f6f1] border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#183c2a] transition placeholder:text-gray-400" 
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-[#163b34] text-xs font-bold uppercase tracking-wide">Email Address</label>
                  <input 
                    type="email" 
                    value={formEmail}
                    onChange={(e) => setFormEmail(e.target.value)}
                    placeholder="Enter your email" 
                    className="w-full bg-[#f8f6f1] border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#183c2a] transition placeholder:text-gray-400" 
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="block text-[#163b34] text-xs font-bold uppercase tracking-wide">Phone Number</label>
                  <input 
                    type="tel" 
                    value={formPhone}
                    onChange={(e) => setFormPhone(e.target.value)}
                    placeholder="+91 00000 00000" 
                    className="w-full bg-[#f8f6f1] border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#183c2a] transition placeholder:text-gray-400" 
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-[#163b34] text-xs font-bold uppercase tracking-wide">Select Room / Cottage</label>
                  <select 
                    value={formCottage}
                    onChange={(e) => setFormCottage(e.target.value)}
                    className="w-full bg-[#f8f6f1] border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 focus:outline-none focus:border-[#183c2a] transition appearance-none cursor-pointer"
                  >
                    <option value="">Select a room</option>
                    <option value="Spacious Family Room">Spacious Family Room</option>
                    <option value="Deluxe Garden Cottage">Deluxe Garden Cottage</option>
                    <option value="Premium Farm Cottage">Premium Farm Cottage</option>
                  </select>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="block text-[#163b34] text-xs font-bold uppercase tracking-wide">Check-In Date</label>
                  <input 
                    type="date" 
                    value={formCheckIn}
                    onChange={(e) => setFormCheckIn(e.target.value)}
                    className="w-full bg-[#f8f6f1] border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 focus:outline-none focus:border-[#183c2a] transition cursor-pointer" 
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-[#163b34] text-xs font-bold uppercase tracking-wide">Check-Out Date</label>
                  <input 
                    type="date" 
                    value={formCheckOut}
                    onChange={(e) => setFormCheckOut(e.target.value)}
                    className="w-full bg-[#f8f6f1] border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 focus:outline-none focus:border-[#183c2a] transition cursor-pointer" 
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-[#163b34] text-xs font-bold uppercase tracking-wide">Number Of Guests</label>
                <select 
                  value={formGuests}
                  onChange={(e) => setFormGuests(e.target.value)}
                  className="w-full bg-[#f8f6f1] border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 focus:outline-none focus:border-[#183c2a] transition appearance-none cursor-pointer"
                >
                  <option value="1 Adult, 0 Children">1 Adult, 0 Children</option>
                  <option value="2 Adults, 0 Children">2 Adults, 0 Children</option>
                  <option value="2 Adults, 1 Child">2 Adults, 1 Child</option>
                  <option value="2 Adults, 2 Children">2 Adults, 2 Children</option>
                  <option value="4 Adults, 0 Children">4 Adults, 0 Children</option>
                  <option value="1 Guest">1 Guest</option>
                  <option value="2 Guests">2 Guests</option>
                  <option value="3 Guests">3 Guests</option>
                  <option value="4 Guests">4 Guests</option>
                  <option value="5+ Guests">5+ Guests</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="block text-[#163b34] text-xs font-bold uppercase tracking-wide">Special Requests</label>
                <textarea 
                  rows={4} 
                  value={formRequests}
                  onChange={(e) => setFormRequests(e.target.value)}
                  placeholder="Any dietary needs, accessibility requirements, or special occasions..." 
                  className="w-full bg-[#f8f6f1] border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#183c2a] transition placeholder:text-gray-400 resize-none" 
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full bg-[#183c2a] hover:bg-[#225039] text-white py-4 rounded-xl font-bold uppercase tracking-widest text-xs transition duration-300 shadow-[0_4px_20px_rgba(24,60,42,0.25)] mt-2"
              >
                Confirm Reservation
              </motion.button>

            </form>
          </motion.div>

          {/* RIGHT — Booking Benefits */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="space-y-5 sticky top-28"
          >
            <div className="bg-[#183c2a] rounded-[28px] p-8 text-white">
              <p className="text-[#a3c4a0] text-[10px] uppercase tracking-[0.25em] font-bold mb-2">Booking Benefits</p>
              <h3 className="text-white text-2xl font-light leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
                Why Book <br /><span className="font-bold">Directly?</span>
              </h3>
            </div>

            {[
              { icon: "🏷️", title: "Best Price Guarantee", desc: "Book directly with us and always get the lowest available rate — no third-party markup." },
              { icon: "🔄", title: "Flexible Cancellation", desc: "Plans change. We offer hassle-free cancellation with easy rescheduling options." },
              { icon: "🔒", title: "Secure Payments", desc: "Your payment details are fully encrypted and processed through trusted secure channels." },
              { icon: "🛎️", title: "24/7 Concierge Support", desc: "Our team is always available to assist you before, during, and after your stay." },
            ].map((benefit, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -4 }}
                className="bg-white rounded-[22px] p-6 border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)] flex gap-4 items-start hover:border-[#a3c4a0] hover:shadow-[0_8px_30px_rgba(24,60,42,0.07)] transition-all duration-300"
              >
                <span className="text-2xl flex-shrink-0">{benefit.icon}</span>
                <div>
                  <h4 className="font-serif font-bold text-[#163b34] text-sm mb-1">{benefit.title}</h4>
                  <p className="text-gray-500 text-xs leading-relaxed">{benefit.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </section>

      <Footer />

    </div>
  );
}