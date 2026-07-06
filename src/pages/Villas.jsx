import { motion } from "framer-motion";
import {
  Wifi,
  Waves,
  Car,
  Coffee,
  Tv,
  ShieldCheck,
} from "lucide-react";

import heroImg from "../assets/1.png";
import aboutImg from "../assets/5.png";
import villa1 from "../assets/1.png";
import villa2 from "../assets/2.png";
import villa3 from "../assets/3.png";
import villa4 from "../assets/4.png";
import villa5 from "../assets/5.png";
import villa6 from "../assets/6.png";
import villa7 from "../assets/7.png";
import villa8 from "../assets/8.png";
import villa9 from "../assets/9.png";
import villa10 from "../assets/10.png";

import Footer from "../components/Footer";

const villas = [
  // KEEP YOUR CURRENT VILLAS ARRAY
];

const amenities = [
  { icon: Wifi, title: "High-Speed WiFi" },
  { icon: Waves, title: "Private Pool" },
  { icon: Coffee, title: "Breakfast Included" },
  { icon: Car, title: "Airport Transfer" },
  { icon: Tv, title: "Smart Entertainment" },
  { icon: ShieldCheck, title: "24/7 Concierge" },
];

export default function Villas() {
  return (
    <div className="bg-[#083b35] text-white overflow-hidden">

      {/* HERO */}
      <section className="relative h-screen w-full overflow-hidden">

        <img
          src={heroImg}
          alt="Luxury Villa"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-[#163b34]/60" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#163b34]/10 via-[#163b34]/30 to-[#083b35]" />

        <div className="relative z-10 h-full flex items-center">

          <div className="max-w-7xl mx-auto w-full px-6 md:px-12 lg:px-16">

            <p className="uppercase tracking-[8px] text-white/80 mb-6">
              Luxury Villas Collection
            </p>

            <h1 className="font-serif leading-none text-[4rem] md:text-[7rem] lg:text-[10rem]">
              Villas
            </h1>

            <p className="mt-8 text-white/80 text-lg md:text-xl leading-relaxed max-w-2xl">
              Discover our exclusive collection of luxury villas,
              thoughtfully designed to deliver privacy, elegance,
              comfort, and unforgettable experiences.
            </p>

          </div>

        </div>

      </section>

      {/* INTRO CARD */}
      <section className="relative py-20 px-6">

        <div className="max-w-6xl mx-auto bg-[#0d4d46] border border-white/10 rounded-[40px] p-10 md:p-16 shadow-2xl">

          <p className="uppercase tracking-[5px] text-white/70 mb-4">
            Luxury Living
          </p>

          <h2 className="font-serif text-4xl md:text-6xl mb-6">
            Discover Your Perfect Villa Escape
          </h2>

          <p className="text-white/70 text-lg leading-relaxed">
            Experience world-class hospitality, breathtaking locations,
            premium amenities, and personalized services designed to make
            every stay extraordinary.
          </p>

        </div>

      </section>      {/* VILLAS */}
      <section className="max-w-7xl mx-auto px-6 py-28">

        <div className="text-center mb-20">

          <span className="uppercase tracking-[5px] text-white/70">
            Featured Villas
          </span>

          <h2 className="text-5xl md:text-6xl font-serif text-white mt-4">
            Find Your Perfect Escape
          </h2>

        </div>

        <div className="grid lg:grid-cols-2 gap-10">

          {villas.map((villa, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="bg-[#0d4d46] rounded-[35px] overflow-hidden shadow-2xl border border-white/10"
            >
              <div className="overflow-hidden">
                <img
                  src={villa.image}
                  alt={villa.name}
                  className="w-full h-[350px] object-cover hover:scale-110 transition duration-700"
                />
              </div>

              <div className="p-8">

                <div className="flex justify-between items-center">

                  <h3 className="text-3xl font-serif text-white">
                    {villa.name}
                  </h3>

                  <span className="text-white font-bold text-xl">
                    {villa.price}/night
                  </span>

                </div>

                <p className="text-white/70 mt-5 leading-relaxed">
                  {villa.description}
                </p>

                <div className="grid grid-cols-2 gap-3 mt-6">

                  {villa.features.map((feature, idx) => (
                    <div
                      key={idx}
                      className="bg-white/10 rounded-full px-4 py-2 text-sm text-white"
                    >
                      {feature}
                    </div>
                  ))}

                </div>

                <button className="mt-8 bg-white text-[#163b34] px-8 py-3 rounded-full hover:scale-105 transition">
                  Book Now
                </button>

              </div>

            </motion.div>
          ))}

        </div>

      </section>

      {/* AMENITIES */}
      <section className="py-28 bg-[#0a443d]">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-20">

            <span className="uppercase tracking-[5px] text-white/60">
              Included Amenities
            </span>

            <h2 className="text-5xl md:text-6xl font-serif text-white mt-4">
              Everything You Need
            </h2>

          </div>

          <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-8">

            {amenities.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -8 }}
                  className="bg-[#0d4d46] p-8 rounded-3xl text-center shadow-2xl border border-white/10"
                >
                  <Icon size={42} className="mx-auto text-white" />

                  <h3 className="mt-5 font-semibold text-white">
                    {item.title}
                  </h3>

                </motion.div>
              );
            })}

          </div>

        </div>

      </section>

      {/* EXPERIENCE */}
      <section className="max-w-7xl mx-auto px-6 py-32">

        <div className="grid lg:grid-cols-2 gap-20 items-center">

          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <img
              src={aboutImg}
              alt="Luxury Experience"
              className="rounded-[40px] shadow-2xl"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >

            <p className="uppercase tracking-[5px] text-white/50 mb-4">
              Luxury Experience
            </p>

            <h2 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-tight">
              More Than
              <br />
              A Stay
            </h2>

            <p className="text-lg text-white/70 mt-8 leading-relaxed">
              Every villa is carefully designed to provide privacy,
              elegance, and exceptional comfort.
            </p>

            <button className="mt-10 bg-white text-[#163b34] px-10 py-4 rounded-full font-semibold hover:scale-105 transition">
              Explore Experiences
            </button>

          </motion.div>

        </div>

      </section>

      <Footer />

    </div>
  );
}