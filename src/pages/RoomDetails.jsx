import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Wifi, Tv, Bath, Clock, Key, Wind, Lock, Coffee, Flame, Zap, 
  Volume2, Archive, CheckCircle, MapPin, Star, Users, Share2, 
  ChevronDown, Check, ArrowLeft, Calendar
} from "lucide-react";
import Footer from "../components/Footer";

// Assets imports
import houseImg from "../assets/resort_house.jpg";
import aboutImg from "../assets/resort_veranda.png";
import teamImg from "../assets/resort_path.png";
import viewFromVeranda from "../assets/view_from_veranda.jpg";

const rooms = {
  "family-room": {
    name: "Spacious Family Room",
    type: "Family Room",
    category: "Luxury Rooms",
    rating: "4.9",
    reviewsCount: "186 Reviews",
    location: "Wayal, Wayanad, Panamaram, Kerala - 670721",
    price: "₹4,500",
    beds: "2 Double Beds",
    baths: "1 Attached Bath",
    size: "450 sqft",
    guests: "4 Guests",
    images: [houseImg, aboutImg, teamImg, viewFromVeranda],
    overview: "Our Spacious Family Room is designed for families seeking a peaceful getaway in the lap of nature. It features two large double beds, modern bathroom fixtures, an attached balcony overlooking the garden, and access to our shared kitchen facility. Located near the kids' indoor play area, it ensures a safe and delightful stay for families of all ages.",
    amenities: [
      { name: "Free Wi-Fi", icon: <Wifi size={16} /> },
      { name: "Flat-Screen TV", icon: <Tv size={16} /> },
      { name: "Bathtubs", icon: <Bath size={16} /> },
      { name: "Alarm clock", icon: <Clock size={16} /> },
      { name: "Shared Kitchen", icon: <Coffee size={16} /> },
      { name: "Daily Housekeeping", icon: <CheckCircle size={16} /> },
      { name: "Play Area Access", icon: <Users size={16} /> },
      { name: "Power Backup", icon: <Zap size={16} /> },
    ],
    rules: {
      checkIn: [
        "Check-in from 12:00 PM onwards.",
        "Please present a valid ID card (Aadhaar/Passport).",
        "Early check-in subject to availability.",
      ],
      checkOut: [
        "Check-out time is strictly by 11:00 AM.",
        "Late checkout is subject to extra charges.",
        "Please return keys to the host desk.",
      ]
    }
  },
  "garden-cottage": {
    name: "Deluxe Garden Cottage",
    type: "Garden Cottage",
    category: "Luxury Cottages",
    rating: "4.9",
    reviewsCount: "215 Reviews",
    location: "Wayal, Wayanad, Panamaram, Kerala - 670721",
    price: "₹6,500",
    beds: "1 King Bed",
    baths: "1 Deluxe Bath",
    size: "380 sqft",
    guests: "2 Guests",
    images: [aboutImg, houseImg, teamImg, viewFromVeranda],
    overview: "Perfect for couples and solo travelers, the Deluxe Garden Cottage features a private entrance, custom wooden furnishings, and a spacious outdoor seating veranda facing our lush spice gardens. Enjoy fast Wi-Fi, daily service, and easy access to the central plantation walk paths.",
    amenities: [
      { name: "Private Entrance", icon: <Key size={16} /> },
      { name: "Free Wi-Fi", icon: <Wifi size={16} /> },
      { name: "Flat-Screen TV", icon: <Tv size={16} /> },
      { name: "Bathtubs", icon: <Bath size={16} /> },
      { name: "Air Conditioning", icon: <Wind size={16} /> },
      { name: "Electric Safe", icon: <Lock size={16} /> },
      { name: "Daily Housekeeping", icon: <CheckCircle size={16} /> },
      { name: "Electric Kettle", icon: <Coffee size={16} /> },
    ],
    rules: {
      checkIn: [
        "Check-in starts at 12:00 PM.",
        "Couples-friendly, government IDs required.",
        "Complimentary welcome herbal drink.",
      ],
      checkOut: [
        "Check-out by 11:00 AM.",
        "Express check-out is available.",
        "Keys must be left in the key drop box.",
      ]
    }
  },
  "farm-cottage": {
    name: "Premium Farm Cottage",
    type: "Farm Cottage",
    category: "Luxury Cottages",
    rating: "4.9",
    reviewsCount: "245 Reviews",
    location: "Wayal, Wayanad, Panamaram, Kerala - 670721",
    price: "₹8,500",
    beds: "1 Super King Bed",
    baths: "1 Premium Bath",
    size: "500 sqft",
    guests: "3 Guests",
    images: [teamImg, houseImg, aboutImg, viewFromVeranda],
    overview: "Our signature accommodation, the Premium Farm Cottage, offers ultimate peace. Positioned close to the outdoor campfire site, it features a massive super-king bed, premium bath amenities, full power backup, an electric fireplace, and private plantation views. Perfect for travelers seeking premium hospitality.",
    amenities: [
      { name: "Private Entrance", icon: <Key size={16} /> },
      { name: "Fireplace Access", icon: <Flame size={16} /> },
      { name: "Free Wi-Fi", icon: <Wifi size={16} /> },
      { name: "Backup Power", icon: <Zap size={16} /> },
      { name: "Daily Housekeeping", icon: <CheckCircle size={16} /> },
      { name: "Air Conditioning", icon: <Wind size={16} /> },
      { name: "Sound System", icon: <Volume2 size={16} /> },
      { name: "Mini Bar Fridge", icon: <Archive size={16} /> },
    ],
    rules: {
      checkIn: [
        "Check-in starts at 12:00 PM.",
        "Welcome drink and farm orientation tour.",
        "Valet cottage check-in service.",
      ],
      checkOut: [
        "Check-out by 11:00 AM.",
        "Late check-out available upon request.",
        "Luggage assistance provided.",
      ]
    }
  }
};

export default function RoomDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  // Resolve key, default to family-room if invalid
  const roomKey = rooms[id] ? id : "family-room";
  const room = rooms[roomKey];

  // Gallery state
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  // Booking Form state
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [adults, setAdults] = useState("1");
  const [children, setChildren] = useState("0");
  const [numRooms, setNumRooms] = useState("1");
  const [showSuccess, setShowSuccess] = useState(false);

  const handleBookSubmit = (e) => {
    e.preventDefault();
    if (!name || !phone || !checkIn || !checkOut) {
      alert("Please fill in all required fields.");
      return;
    }
    setShowSuccess(true);
  };

  const shareRoom = () => {
    if (navigator.share) {
      navigator.share({
        title: room.name,
        text: `Check out the ${room.name} at Wayal Wayanad Farm Resort!`,
        url: window.location.href,
      }).catch(console.error);
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("Link copied to clipboard!");
    }
  };

  return (
    <div className="bg-[#fdfbf8] text-[#163b34] min-h-screen overflow-hidden pt-20">
      
      {/* 1. Header/Hero Banner Section */}
      <section className="relative h-[250px] w-full flex items-center justify-center text-center overflow-hidden">
        <img 
          src={room.images[0]} 
          alt={room.name}
          className="absolute inset-0 w-full h-full object-cover brightness-[0.55]" 
        />
        <div className="absolute inset-0 bg-[#071311]/55" />
        
        <div className="relative z-10 space-y-3 px-6">
          <Link to="/villas" className="inline-flex items-center gap-1 text-white/70 hover:text-[#a3c4a0] text-xs font-semibold uppercase tracking-wider transition mb-2">
            <ArrowLeft size={12} /> Back to Rooms
          </Link>
          <h1 
            className="text-white text-3xl md:text-5xl font-light uppercase tracking-wider"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Room Details
          </h1>
          <div className="text-white/60 text-xs font-sans tracking-widest uppercase">
            <Link to="/" className="hover:underline">Home</Link> | <span className="text-white">{room.name}</span>
          </div>
        </div>
      </section>

      {/* 2. Main Page Layout (Two Columns: details on left, booking widget on right) */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 grid lg:grid-cols-[1.9fr_1.1fr] gap-12">
        
        {/* Left Column: Gallery, Specs, Details */}
        <div className="space-y-12 text-left">
          
          {/* Image Gallery Grid (1 large on right, 4 thumbnails on left stack) */}
          <div className="grid md:grid-cols-[0.3fr_1.7fr] gap-4 h-[300px] md:h-[450px]">
            
            {/* Thumbnails stack on left */}
            <div className="flex md:flex-col gap-3 overflow-x-auto md:overflow-x-visible">
              {room.images.map((img, idx) => (
                <div 
                  key={idx}
                  onClick={() => setActiveImageIdx(idx)}
                  className={`relative flex-shrink-0 w-[80px] md:w-full h-[65px] md:h-[95px] rounded-2xl overflow-hidden cursor-pointer border-2 transition duration-300 ${
                    idx === activeImageIdx ? "border-[#2e5939] shadow-md" : "border-transparent"
                  }`}
                >
                  <img src={img} alt={`${room.name} Thumb ${idx+1}`} className="w-full h-full object-cover" />
                  {idx === 3 && (
                    <div className="absolute inset-0 bg-black/55 flex items-center justify-center text-white text-[10px] font-bold uppercase tracking-wider p-1 text-center">
                      View All
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Large Active Preview Panel */}
            <div className="relative rounded-3xl overflow-hidden shadow-lg border border-gray-150 flex-1">
              <AnimatePresence mode="wait">
                <motion.img 
                  key={activeImageIdx}
                  src={room.images[activeImageIdx]}
                  alt={room.name}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
            </div>

          </div>

          {/* Title, rating, price header card */}
          <div className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-sm space-y-6">
            
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-2">
                
                {/* Title and Category pill */}
                <div className="flex items-center flex-wrap gap-3">
                  <h2 
                    className="text-2xl md:text-3xl font-bold font-serif text-[#163b34]"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {room.name}
                  </h2>
                  <span className="bg-[#183c2a]/10 text-[#183c2a] text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-full">
                    {room.category}
                  </span>
                </div>

                {/* Location text */}
                <div className="flex items-center gap-1.5 text-gray-500 text-xs">
                  <MapPin size={14} className="text-gray-400" />
                  <span>{room.location}</span>
                </div>

              </div>

              {/* Star Rating details */}
              <div className="flex items-center gap-1.5 bg-[#a3c4a0]/20 text-[#163b34] px-3.5 py-1.5 rounded-full text-xs font-semibold">
                <Star size={14} fill="#a3c4a0" className="text-[#a3c4a0]" />
                <span className="font-bold">{room.rating}</span>
                <span className="text-gray-400">({room.reviewsCount})</span>
              </div>
            </div>

            <div className="h-[1px] bg-gray-100 w-full" />

            {/* Price line */}
            <div className="flex items-baseline gap-1">
              <span className="text-2xl md:text-3xl font-bold text-[#163b34]">{room.price}</span>
              <span className="text-gray-500 text-sm">/ night</span>
            </div>

            {/* Info Specification bar */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 pt-2">
              
              <div className="flex items-center gap-2 text-xs font-semibold text-gray-600 bg-[#fbf9f4] p-3 rounded-2xl border border-gray-100">
                <span>🛏️</span>
                <span>{room.beds}</span>
              </div>

              <div className="flex items-center gap-2 text-xs font-semibold text-gray-600 bg-[#fbf9f4] p-3 rounded-2xl border border-gray-100">
                <span>🛁</span>
                <span>{room.baths}</span>
              </div>

              <div className="flex items-center gap-2 text-xs font-semibold text-gray-600 bg-[#fbf9f4] p-3 rounded-2xl border border-gray-100">
                <span>📐</span>
                <span>{room.size}</span>
              </div>

              <div className="flex items-center gap-2 text-xs font-semibold text-gray-600 bg-[#fbf9f4] p-3 rounded-2xl border border-gray-100">
                <span>👥</span>
                <span>{room.guests}</span>
              </div>

              <button 
                onClick={shareRoom}
                className="flex items-center justify-center gap-2 text-xs font-bold text-gray-700 bg-[#fbf9f4] hover:bg-gray-100 p-3 rounded-2xl border border-gray-200 transition duration-300 w-full"
              >
                <Share2 size={14} />
                <span>Share</span>
              </button>

            </div>

          </div>

          {/* Overview text block */}
          <div className="space-y-4">
            <h3 
              className="text-2xl font-bold font-serif text-[#163b34]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Overview
            </h3>
            <p className="text-gray-600 text-sm md:text-base leading-relaxed">
              {room.overview}
            </p>
          </div>

          {/* Room Amenities Grid */}
          <div className="space-y-6">
            <div>
              <h3 
                className="text-2xl font-bold font-serif text-[#163b34]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Room Amenities
              </h3>
              <p className="text-gray-500 text-xs mt-1">Thoughtful additions crafted to ensure your stay is comfortable and quiet.</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {room.amenities.map((am, idx) => (
                <div 
                  key={idx}
                  className="flex items-center gap-3 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm"
                >
                  <div className="w-8 h-8 rounded-lg bg-[#183c2a]/10 text-[#183c2a] flex items-center justify-center">
                    {am.icon}
                  </div>
                  <span className="text-gray-700 text-xs font-semibold">{am.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Booking Rules section */}
          <div className="space-y-6">
            <h3 
              className="text-2xl font-bold font-serif text-[#163b34]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Booking Rules
            </h3>
            
            <div className="grid md:grid-cols-2 gap-8">
              
              {/* Check In */}
              <div className="bg-[#fbf9f4] p-6 rounded-3xl border border-gray-100 text-left">
                <h4 className="font-serif font-bold text-base text-[#163b34] mb-4">Check In</h4>
                <ul className="space-y-3">
                  {room.rules.checkIn.map((rule, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-gray-600">
                      <CheckCircle size={14} className="text-[#183c2a] mt-0.5 flex-shrink-0" />
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Check Out */}
              <div className="bg-[#fbf9f4] p-6 rounded-3xl border border-gray-100 text-left">
                <h4 className="font-serif font-bold text-base text-[#163b34] mb-4">Check Out</h4>
                <ul className="space-y-3">
                  {room.rules.checkOut.map((rule, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-gray-600">
                      <CheckCircle size={14} className="text-[#183c2a] mt-0.5 flex-shrink-0" />
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          </div>

          {/* Location mock-up Map card */}
          <div className="space-y-6">
            <h3 
              className="text-2xl font-bold font-serif text-[#163b34]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Location
            </h3>
            
            {/* Custom stylized local map mockup */}
            <div className="relative w-full h-[250px] rounded-3xl overflow-hidden border border-gray-200 bg-[#e8efe9]">
              
              {/* Abstract Road patterns */}
              <div className="absolute inset-0 opacity-[0.25] pointer-events-none">
                <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                  <line x1="0" y1="50" x2="100%" y2="50" stroke="#163b34" strokeWidth="6" />
                  <line x1="30%" y1="0" x2="30%" y2="100%" stroke="#163b34" strokeWidth="6" />
                  <line x1="75%" y1="0" x2="75%" y2="100%" stroke="#163b34" strokeWidth="4" />
                  <line x1="0" y1="200" x2="100%" y2="100" stroke="#163b34" strokeWidth="3" />
                </svg>
              </div>

              {/* Greenery / forest patches block */}
              <div className="absolute top-4 left-6 w-32 h-20 rounded-full bg-[#183c2a]/10 blur-md pointer-events-none" />
              <div className="absolute bottom-6 right-12 w-48 h-24 rounded-full bg-[#183c2a]/15 blur-lg pointer-events-none" />

              {/* Bouncing Pin Icon */}
              <div className="absolute top-1/2 left-[30%] transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1 z-10">
                <motion.div 
                  animate={{ y: [0, -8, 0] }}
                  transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                  className="w-10 h-10 rounded-full bg-[#183c2a] text-white flex items-center justify-center shadow-lg border border-white/20"
                >
                  <MapPin size={18} />
                </motion.div>
                <span className="bg-white/95 backdrop-blur-sm text-gray-800 text-[10px] font-bold uppercase tracking-wider py-1 px-2.5 rounded-md shadow-sm border border-gray-100">
                  Wayal Wayanad Farm Resort
                </span>
              </div>

              {/* Map road tags */}
              <div className="absolute top-[42%] left-[10%] text-gray-400 text-[9px] font-bold tracking-widest uppercase transform -rotate-90 pointer-events-none">
                Panamaram Road
              </div>
              <div className="absolute bottom-[35%] right-[10%] text-gray-400 text-[9px] font-bold tracking-widest uppercase pointer-events-none">
                To Kuruva Island (16 km)
              </div>

            </div>
          </div>

        </div>

        {/* Right Column: Book Room Sidebar Form Widget */}
        <div className="relative">
          
          <div className="bg-white border border-gray-150/70 rounded-3xl p-6 md:p-8 shadow-xl sticky top-28 space-y-6 text-left">
            
            <h3 
              className="text-[#163b34] text-xl font-bold font-serif border-b border-gray-100 pb-4"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Book Room
            </h3>

            <form onSubmit={handleBookSubmit} className="space-y-4">
              
              {/* Your Name */}
              <div className="space-y-1.5">
                <label className="block text-[#163b34] text-xs font-bold uppercase tracking-wide">Your Name *</label>
                <input 
                  type="text"
                  required
                  placeholder="Ex. John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#fbf9f4] border border-gray-200/80 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#183c2a] transition"
                />
              </div>

              {/* Phone Number */}
              <div className="space-y-1.5">
                <label className="block text-[#163b34] text-xs font-bold uppercase tracking-wide">Phone Number *</label>
                <input 
                  type="tel"
                  required
                  placeholder="Enter Phone Number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-[#fbf9f4] border border-gray-200/80 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#183c2a] transition"
                />
              </div>

              {/* Dates */}
              <div className="grid grid-cols-2 gap-4">
                
                <div className="space-y-1.5">
                  <label className="block text-[#163b34] text-xs font-bold uppercase tracking-wide">Check-in *</label>
                  <input 
                    type="date"
                    required
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full bg-[#fbf9f4] border border-gray-200/80 rounded-xl px-3 py-3 text-sm focus:outline-none focus:border-[#183c2a] transition text-gray-600"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-[#163b34] text-xs font-bold uppercase tracking-wide">Check-out *</label>
                  <input 
                    type="date"
                    required
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full bg-[#fbf9f4] border border-gray-200/80 rounded-xl px-3 py-3 text-sm focus:outline-none focus:border-[#183c2a] transition text-gray-600"
                  />
                </div>

              </div>

              {/* Adults & Children */}
              <div className="grid grid-cols-2 gap-4">
                
                <div className="space-y-1.5">
                  <label className="block text-[#163b34] text-xs font-bold uppercase tracking-wide">Adults *</label>
                  <div className="relative">
                    <select 
                      value={adults}
                      onChange={(e) => setAdults(e.target.value)}
                      className="w-full bg-[#fbf9f4] border border-gray-200/80 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#183c2a] transition appearance-none text-gray-600"
                    >
                      <option value="1">1 Adult</option>
                      <option value="2">2 Adults</option>
                      <option value="3">3 Adults</option>
                      <option value="4">4 Adults</option>
                    </select>
                    <ChevronDown size={14} className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-[#163b34] text-xs font-bold uppercase tracking-wide">Children</label>
                  <div className="relative">
                    <select 
                      value={children}
                      onChange={(e) => setChildren(e.target.value)}
                      className="w-full bg-[#fbf9f4] border border-gray-200/80 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#183c2a] transition appearance-none text-gray-600"
                    >
                      <option value="0">0 Children</option>
                      <option value="1">1 Child</option>
                      <option value="2">2 Children</option>
                      <option value="3">3 Children</option>
                    </select>
                    <ChevronDown size={14} className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
                  </div>
                </div>

              </div>

              {/* Room Type (Pre-selected read-only dropdown) */}
              <div className="space-y-1.5">
                <label className="block text-[#163b34] text-xs font-bold uppercase tracking-wide">Room Type *</label>
                <div className="relative">
                  <select 
                    disabled
                    value={roomKey}
                    className="w-full bg-gray-50 border border-gray-200/80 rounded-xl px-4 py-3 text-sm focus:outline-none appearance-none text-gray-500 font-medium"
                  >
                    <option value="family-room">Spacious Family Room</option>
                    <option value="garden-cottage">Deluxe Garden Cottage</option>
                    <option value="farm-cottage">Premium Farm Cottage</option>
                  </select>
                  <Lock size={12} className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                </div>
              </div>

              {/* Number of Rooms */}
              <div className="space-y-1.5">
                <label className="block text-[#163b34] text-xs font-bold uppercase tracking-wide">Number of Rooms *</label>
                <div className="relative">
                  <select 
                    value={numRooms}
                    onChange={(e) => setNumRooms(e.target.value)}
                    className="w-full bg-[#fbf9f4] border border-gray-200/80 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#183c2a] transition appearance-none text-gray-600"
                  >
                    <option value="1">1 Room / Cottage</option>
                    <option value="2">2 Rooms / Cottages</option>
                    <option value="3">3 Rooms / Cottages</option>
                  </select>
                  <ChevronDown size={14} className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
              </div>

              {/* Submit button styled brand green bg-[#183c2a] */}
              <button 
                type="submit"
                className="w-full bg-[#183c2a] text-white hover:bg-[#225039] py-3.5 rounded-xl font-bold uppercase tracking-widest text-xs transition duration-300 shadow-md mt-4"
              >
                Book Now
              </button>

            </form>

          </div>

        </div>

      </div>

      {/* Success Booking confirmation modal overlay */}
      <AnimatePresence>
        {showSuccess && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-[32px] p-8 max-w-md w-full text-center space-y-6 shadow-2xl border border-gray-150"
            >
              <div className="w-16 h-16 rounded-full bg-[#183c2a]/10 text-[#183c2a] flex items-center justify-center mx-auto">
                <Check size={32} className="stroke-[3]" />
              </div>

              <div className="space-y-2">
                <h4 className="font-serif text-[#163b34] text-2xl font-bold">Booking Inquiry Sent!</h4>
                <p className="text-gray-500 text-sm leading-relaxed">
                  Thank you, <span className="font-bold text-[#163b34]">{name}</span>! We have received your booking inquiry for the <span className="font-bold text-[#163b34]">{room.name}</span>. Our team will contact you shortly on WhatsApp or Call.
                </p>
              </div>

              <div className="bg-[#fbf9f4] p-4 rounded-2xl border border-gray-100 text-left space-y-2 text-xs text-gray-600">
                <div className="flex justify-between"><span>Check-in:</span> <span className="font-bold text-gray-900">{checkIn}</span></div>
                <div className="flex justify-between"><span>Check-out:</span> <span className="font-bold text-gray-900">{checkOut}</span></div>
                <div className="flex justify-between"><span>Accomodation:</span> <span className="font-bold text-gray-900">{numRooms} x {room.type}</span></div>
                <div className="flex justify-between"><span>Guests:</span> <span className="font-bold text-gray-900">{adults} Adults, {children} Children</span></div>
              </div>

              <div className="flex flex-col gap-3">
                {/* Instant WhatsApp chat link button */}
                <a 
                  href={`https://wa.me/919876543210?text=Hi! I submitted a booking inquiry on your website for the ${room.name}. Name: ${name}, Phone: ${phone}, Dates: ${checkIn} to ${checkOut}`}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full bg-[#25d366] text-white py-3 rounded-full font-bold uppercase tracking-wider text-xs shadow-md flex items-center justify-center gap-2 hover:scale-[1.02] transition"
                >
                  Chat on WhatsApp
                </a>

                <button 
                  onClick={() => {
                    setShowSuccess(false);
                    setName("");
                    setPhone("");
                    setCheckIn("");
                    setCheckOut("");
                    navigate("/villas");
                  }}
                  className="w-full bg-[#183c2a] text-white py-3 rounded-full font-bold uppercase tracking-wider text-xs shadow-md hover:scale-[1.02] transition"
                >
                  Close & Back
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <Footer />

    </div>
  );
}
