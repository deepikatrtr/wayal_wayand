import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import HeroImage1 from "../assets/1.png";
import HeroImage2 from "../assets/2.png";
import HeroImage3 from "../assets/3.png";
import HeroImage4 from "../assets/4.png";
import HeroImage5 from "../assets/5.png";
import AboutImage from "../assets/6.png";
const heroImages = [
  HeroImage1,
  HeroImage2,
  HeroImage3,
  HeroImage4,
  HeroImage5,
];

export default function Hero() {
  const [currentImage, setCurrentImage] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="w-full">
      <div className="w-full">

        {/* HERO SECTION */}
        <div className="relative h-screen w-full overflow-hidden">

          <motion.img
  key={currentImage}
  src={heroImages[currentImage]}
  alt="Luxury Villa"
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  exit={{ opacity: 0 }}
  transition={{ duration: 1 }}
  className="absolute inset-0 w-full h-full object-cover brightness-100"
/>
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/20" />
          {/* Gradient Overlay */}
          <div
        className="
        absolute
        inset-0
        bg-gradient-to-r
        from-[#071A1F]/25
via-[#071A1F]/10
        to-transparent
        "
      />

          {/* Main Title */}
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2 }}
            className="absolute bottom-20 left-0 right-0 z-20 px-6 md:px-10 lg:px-16"
          >
            <h1
              className="
                text-white
                font-serif
                font-light
                leading-none
                text-left
                text-5xl
                sm:text-6xl
                md:text-7xl
                lg:text-8xl
                xl:text-[9rem]
                drop-shadow-2xl
              "
            >
              TECZO VILLAS
            </h1>
          </motion.div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-12 right-10 hidden lg:block z-20">
            <div className="w-[1px] h-20 bg-white/30 relative">
              <motion.div
                animate={{ y: [0, 50, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 2,
                }}
                className="absolute w-1 h-6 bg-white left-1/2 -translate-x-1/2 rounded-full"
              />
            </div>
          </div>
        </div>       
        {/* WHITE SECTION */}
        {/* WHITE SECTION */}
<div className="bg-white mx-4 lg:mx-8 mt-4 lg:mt-8 px-6 py-12 md:px-12 md:py-16 lg:px-20 lg:py-20 rounded-[40px]">

  <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

    {/* IMAGE */}
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <img
        src={AboutImage}
        alt="Teczo Villas"
        className="
          w-full
          h-[300px]
          md:h-[450px]
          lg:h-[550px]
          object-cover
          rounded-[30px]
          shadow-2xl
        "
      />
    </motion.div>

    {/* CONTENT */}
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
            <h2 className="font-serif text-[#163b34] text-3xl md:text-5xl leading-tight">
        Welcome to Teczo Villas
        <br />
        The Best Destination
        <br />
        For Tranquility
      </h2>

      <p className="text-gray-600 leading-relaxed text-lg mt-8">
        Our villas and resorts combine contemporary luxury with
        breathtaking natural surroundings. Whether you seek a
        romantic getaway, family retreat, wellness escape,
        or unforgettable vacation, Teczo Villas delivers
        world-class hospitality, premium experiences,
        and timeless comfort.
      </p>

      <p className="text-gray-600 leading-relaxed text-lg mt-4">
        Nestled among lush landscapes and spectacular views,
        every stay is designed to create memories that last
        a lifetime.
      </p>

      <button
        onClick={() => navigate("/villas")}
        className="
          mt-8
          bg-[#0d4d46]
          hover:bg-[#14635a]
          text-white
          px-8
          py-4
          rounded-full
          transition-all
          duration-300
        "
      >
        Explore Villas →
      </button>

    </motion.div>

  </div>

</div>

      </div>
    </section>
  );
}