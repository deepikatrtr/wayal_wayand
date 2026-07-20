import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

import Villa1 from "../assets/resort_veranda.png";
import Villa2 from "../assets/resort_path.png";
import Villa3 from "../assets/resort_house.jpg";
import Villa4 from "../assets/resort_front_car.jpg";

const cabins = [
  {
    id: "family-room",
    tag: "Best Value",
    tagColor: "bg-[#d4a847]",
    title: "One Day Stay In A Room",
    subtitle: "Spacious Family Room",
    desc: "Designed for families seeking a peaceful getaway with modern comfort, garden views, and shared kitchen access.",
    image: Villa1,
    price: "₹4,500",
  },
  {
    id: "garden-cottage",
    tag: "Most Popular",
    tagColor: "bg-[#183c2a]",
    title: "Full Weekend In A Cottage",
    subtitle: "Deluxe Garden Cottage",
    desc: "A private cottage surrounded by lush greenery with a cosy sit-out and full garden views. Perfect for couples.",
    image: Villa2,
    price: "₹6,500",
  },
  {
    id: "farm-cottage",
    tag: "Premium",
    tagColor: "bg-[#2c5f4a]",
    title: "Farm Life Experience",
    subtitle: "Premium Farm Cottage",
    desc: "Immerse in authentic Wayanad farm life with plantation walks, organic meals, and breathtaking nature views.",
    image: Villa3,
    price: "₹7,500",
  },
  {
    id: "garden-cottage",
    tag: "Romantic",
    tagColor: "bg-[#7a3e2e]",
    title: "Dinner Only Package",
    subtitle: "Farm-to-Table Dining",
    desc: "Savour an authentic Kerala farm dinner under the stars with local spices, fresh produce, and warm hospitality.",
    image: Villa4,
    price: "₹1,200 / person",
  },
];

export default function VillaShowcase() {
  const navigate = useNavigate();
  const [start, setStart] = useState(0);

  const visible = cabins.slice(start, start + 3);
  const canPrev = start > 0;
  const canNext = start + 3 < cabins.length;

  return (
    <section className="bg-[#fdfbf8] py-24 px-4 md:px-8">
      {/* Heading */}
      <div className="text-center mb-14">
        <p className="text-[#b89553] text-[10px] uppercase tracking-[0.35em] font-bold mb-3">Best Cabins</p>
        <h2
          className="text-[#163b34] text-4xl md:text-6xl font-light uppercase leading-tight"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Blend Yourself
          <br />
          With Nature
        </h2>
      </div>

      {/* Cards + Arrows */}
      <div className="relative max-w-7xl mx-auto flex items-center gap-4">

        {/* Prev */}
        <button
          onClick={() => canPrev && setStart(s => s - 1)}
          disabled={!canPrev}
          className={`hidden md:flex w-10 h-10 rounded-full border items-center justify-center transition flex-shrink-0 ${canPrev ? "border-[#183c2a] text-[#183c2a] hover:bg-[#183c2a] hover:text-white" : "border-gray-200 text-gray-300 cursor-not-allowed"}`}
        >
          <ChevronLeft size={18} />
        </button>

        {/* Cards Grid */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-6">
          {visible.map((c, i) => (
            <motion.div
              key={`${c.id}-${start + i}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group bg-white rounded-[24px] overflow-hidden shadow-[0_4px_30px_rgba(0,0,0,0.06)] hover:shadow-[0_12px_45px_rgba(0,0,0,0.12)] transition-all duration-400"
            >
              {/* Image */}
              <div className="relative h-[220px] overflow-hidden">
                <img
                  src={c.image}
                  alt={c.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-600"
                />
                <span className={`absolute top-3 left-3 ${c.tagColor} text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full`}>
                  {c.tag}
                </span>
              </div>

              {/* Body */}
              <div className="p-6">
                <h3
                  className="text-[#163b34] text-lg font-semibold mb-1"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {c.title}
                </h3>
                <p className="text-[#b89553] text-[10px] uppercase tracking-widest font-bold mb-3">{c.subtitle}</p>
                <p className="text-gray-500 text-sm leading-relaxed mb-5">{c.desc}</p>

                <div className="flex items-center justify-between">
                  <span className="text-[#163b34] font-bold text-sm">{c.price}<span className="text-gray-400 font-normal text-xs"> /night</span></span>
                  <button
                    onClick={() => navigate(`/room/${c.id}`)}
                    className="bg-[#183c2a] hover:bg-[#225039] text-white text-[10px] font-bold uppercase tracking-widest px-5 py-2.5 rounded-lg transition duration-300"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Next */}
        <button
          onClick={() => canNext && setStart(s => s + 1)}
          disabled={!canNext}
          className={`hidden md:flex w-10 h-10 rounded-full border items-center justify-center transition flex-shrink-0 ${canNext ? "border-[#183c2a] text-[#183c2a] hover:bg-[#183c2a] hover:text-white" : "border-gray-200 text-gray-300 cursor-not-allowed"}`}
        >
          <ChevronRight size={18} />
        </button>

      </div>

      {/* See All */}
      <div className="text-center mt-12">
        <button
          onClick={() => navigate("/villas")}
          className="border border-[#183c2a]/30 hover:border-[#183c2a] text-[#183c2a] text-xs font-bold uppercase tracking-widest px-8 py-3.5 rounded-lg transition duration-300"
        >
          View All Rooms & Cottages →
        </button>
      </div>
    </section>
  );
}