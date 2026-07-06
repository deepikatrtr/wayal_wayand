import { motion, useInView } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useRef } from "react";

import VillaImage1 from "../assets/6.png";
import VillaImage2 from "../assets/7.png";

export default function AboutPreview() {
  const navigate = useNavigate();

  const statsRef = useRef(null);

  const statsInView = useInView(statsRef, {
    once: true,
    amount: 0.8,
  });

  return (
    <section className="bg-[#083b35] py-8">
      <div className="w-full">
        <div className="bg-[#F6F1E8] mx-6 lg:mx-8 mt-6 lg:mt-0 rounded-[40px] overflow-hidden">
          <div className="px-6 md:px-10 lg:px-14 py-16 md:py-20 lg:py-24">
            {/* Top Content */}
            <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
              {/* Left */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <p className="uppercase tracking-[4px] text-[#7C8B86] text-sm mb-6">
                  About Us
                </p>

                <h2 className="font-serif text-[#2F3A3D] leading-[1.1] text-3xl md:text-5xl lg:text-6xl">
                  Welcome To
                  <br />
                  HillsideVista
                  <br />
                  The Best Destination
                  <br />
                  For Tranquility
                </h2>

                <button
                  onClick={() => navigate("/about")}
                  className="
                    mt-10
                    bg-[#2D6668]
                    hover:bg-[#24595B]
                    text-white
                    px-8
                    py-4
                    rounded-full
                    transition-all
                    duration-300
                    shadow-lg
                    hover:shadow-xl
                    hover:-translate-y-1
                  "
                >
                  View Gallery →
                </button>
              </motion.div>

              {/* Right */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="flex items-center"
              >
                <p className="text-[#55636A] leading-relaxed text-base md:text-lg max-w-xl">
                  Our villas and resorts combine contemporary luxury with
                  breathtaking natural surroundings. Whether you seek a romantic
                  getaway, family retreat, wellness escape, or unforgettable
                  vacation, HillsideVista delivers world-class hospitality,
                  premium experiences, and timeless comfort. Nestled among lush
                  landscapes and spectacular views, every stay is designed to
                  create memories that last a lifetime.
                </p>
              </motion.div>
            </div>

            {/* Images */}
            <div className="grid lg:grid-cols-2 gap-8 mt-14 lg:mt-16">
              <motion.div
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <img
                  src={VillaImage1}
                  alt="Luxury Hillside Villa"
                  className="
                    w-full
                    h-[280px]
                    md:h-[380px]
                    lg:h-[420px]
                    object-cover
                    rounded-[30px]
                    shadow-[0_12px_35px_rgba(47,58,61,0.18)]
                    hover:scale-[1.02]
                    transition-all
                    duration-500
                  "
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <img
                  src={VillaImage2}
                  alt="Luxury Mountain Resort"
                  className="
                    w-full
                    h-[280px]
                    md:h-[380px]
                    lg:h-[420px]
                    object-cover
                    rounded-[30px]
                    shadow-[0_12px_35px_rgba(47,58,61,0.18)]
                    hover:scale-[1.02]
                    transition-all
                    duration-500
                  "
                />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}