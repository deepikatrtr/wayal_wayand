import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { PlayCircle } from "lucide-react";

import Img1 from "../assets/resort_house.jpg";
import Img2 from "../assets/resort_veranda.png";

export default function AboutPreview() {
  const navigate = useNavigate();

  return (
    <section className="bg-[#f9f7f2] py-24 lg:py-32 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 xl:gap-24 items-center">

        {/* ── LEFT: Text ── */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col gap-6"
        >
          {/* Label */}
          <p
            className="text-[#b89553] text-[10px] uppercase tracking-[0.42em] font-semibold"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            About Us
          </p>

          {/* Heading */}
          <h2
            className="text-[#163b34] font-light leading-[1.12]"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(2rem, 4vw, 3.4rem)",
            }}
          >
            A Legendary Welcome,
            <br />
            Every Time
          </h2>

          {/* Body paragraphs */}
          <p className="text-gray-500 text-[15px] leading-relaxed max-w-lg">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
            ac fermentum diam. Vestibulum ante ipsum primis in faucibus orci
            luctus et ultrices posuere cubilia curae; Fusce ornare accumsan.
          </p>
          <p className="text-gray-500 text-[15px] leading-relaxed max-w-lg">
            Nestled in Panamaram, Wayanad, our farm resort offers a peaceful
            rural getaway surrounded by lush greenery, spice gardens, and
            plantation walks. Enjoy authentic Kerala hospitality every day.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 pt-2">
            <button
              onClick={() => navigate("/booking")}
              className="bg-[#183c2a] hover:bg-[#225039] text-white text-[11px] font-bold uppercase tracking-[0.25em] px-8 py-4 rounded-md transition duration-300 shadow-md"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Get Your Reservation
            </button>
            <button
              onClick={() => navigate("/about")}
              className="border border-[#163b34]/25 hover:border-[#163b34] text-[#163b34] text-[11px] font-bold uppercase tracking-[0.25em] px-8 py-4 rounded-md transition duration-300"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Learn More
            </button>
          </div>
        </motion.div>

        {/* ── RIGHT: Image Collage ── */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="relative flex gap-4 items-end justify-center"
          style={{ height: "520px" }}
        >
          {/* Left image — slightly shorter, sits lower */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative w-[44%] h-[80%] rounded-[22px] overflow-hidden shadow-xl self-end"
          >
            <img
              src={Img2}
              alt="Veranda"
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Right image — taller, full height */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="relative w-[52%] h-full rounded-[22px] overflow-hidden shadow-2xl"
          >
            <img
              src={Img1}
              alt="Resort"
              className="w-full h-full object-cover"
            />

            {/* Play button overlay */}
            <div className="absolute inset-0 flex items-center justify-center">
              <button
                onClick={() => navigate("/gallery")}
                className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm border border-white/50 flex items-center justify-center hover:scale-110 hover:bg-white/30 transition duration-300 shadow-2xl"
              >
                <PlayCircle size={34} className="text-white" />
              </button>
            </div>

            {/* 30+ badge — bottom-left of right image */}
            <div className="absolute bottom-4 left-4 bg-[#183c2a]/90 backdrop-blur-sm text-white px-4 py-2.5 rounded-xl shadow-lg">
              <span
                className="block text-2xl font-bold leading-none"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                30+
              </span>
              <span className="text-[10px] uppercase tracking-wider text-white/70 font-semibold">
                Years Hosting
              </span>
            </div>
          </motion.div>

        </motion.div>

      </div>
    </section>
  );
}