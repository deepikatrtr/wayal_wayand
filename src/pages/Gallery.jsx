import { motion } from "framer-motion";
import { useState } from "react";
import Footer from "../components/Footer";
import heroImg from "../assets/1.png";

const categories = [
  "All",
  "Villas",
  "Pools",
  "Dining",
  "Spa",
  "Nature",
];

const galleryImages = [
  {
    category: "Villas",
    image:
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1600",
  },
  {
    category: "Pools",
    image:
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=1600",
  },
  {
    category: "Dining",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600",
  },
  {
    category: "Nature",
    image:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1600",
  },
  {
    category: "Spa",
    image:
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1600",
  },
  {
    category: "Villas",
    image:
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1600",
  },
  {
    category: "Pools",
    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1600",
  },
  {
    category: "Dining",
    image:
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1600",
  },
  {
    category: "Nature",
    image:
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1600",
  },
  {
    category: "Spa",
    image:
      "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=1600",
  },
  {
    category: "Villas",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1600",
  },
  {
    category: "Nature",
    image:
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1600",
  },
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredImages =
    activeCategory === "All"
      ? galleryImages
      : galleryImages.filter(
          (img) => img.category === activeCategory
        );

  return (
    <div className="bg-[#083b35] text-white">

      {/* HERO */}
      <section className="relative h-screen w-full overflow-hidden">

        <img
          src={heroImg}
          alt="Gallery Hero"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-[#163b34]/60" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#163b34]/10 via-[#163b34]/30 to-[#083b35]" />

        <div className="relative z-10 h-full flex items-center">

          <div className="max-w-7xl mx-auto w-full px-6 md:px-12 lg:px-16">

            <p className="uppercase tracking-[8px] text-white/80 mb-6">
              Resort Gallery
            </p>

            <h1 className="font-serif leading-none text-[4rem] md:text-[7rem] lg:text-[10rem]">
              Gallery
            </h1>

            <p className="mt-8 text-white/80 text-lg md:text-xl max-w-2xl">
              Explore breathtaking villas, luxury amenities,
              stunning landscapes, and unforgettable experiences.
            </p>

          </div>

        </div>

      </section>

      {/* INTRO CARD */}
      <section className="relative py-20 px-6">

        <div className="max-w-6xl mx-auto bg-[#0d4d46] border border-white/10 rounded-[40px] p-10 md:p-16 shadow-2xl">

          <p className="uppercase tracking-[5px] text-white/70 mb-4">
            Visual Journey
          </p>

          <h2 className="font-serif text-4xl md:text-6xl mb-6">
            Discover HillsideVista
          </h2>

          <p className="text-white/70 text-lg leading-relaxed">
            Browse our collection of luxury villas, infinity pools,
            gourmet dining, wellness experiences, and breathtaking scenery.
          </p>

        </div>

      </section>      {/* FILTERS */}
      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="flex flex-wrap justify-center gap-4">

          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-8 py-3 rounded-full transition-all ${
                activeCategory === category
                  ? "bg-white text-[#163b34]"
                  : "bg-[#0d4d46] text-white"
              }`}
            >
              {category}
            </button>
          ))}

        </div>

      </section>

      {/* GALLERY */}
      <section className="max-w-7xl mx-auto px-6 pb-28">

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {filteredImages.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -8 }}
              className="bg-[#0d4d46] rounded-[35px] overflow-hidden shadow-2xl border border-white/10"
            >
              <img
                src={item.image}
                alt=""
                className="w-full h-[350px] object-cover hover:scale-110 transition duration-700"
              />
            </motion.div>
          ))}

        </div>

      </section>

      {/* EXPERIENCE */}
      <section className="max-w-7xl mx-auto px-6 pb-28">

        <div className="grid lg:grid-cols-2 gap-20 items-center">

          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <img
              src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1800"
              alt=""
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
              Luxury Lifestyle
            </p>

            <h2 className="font-serif text-white text-5xl md:text-7xl lg:text-8xl leading-tight">
              Every Moment
              <br />
              Becomes A Memory
            </h2>

            <p className="text-lg text-white/70 mt-8 leading-relaxed">
              From breathtaking sunrise views and infinity pools
              to gourmet dining and wellness retreats,
              HillsideVista offers experiences designed
              to create unforgettable memories.
            </p>

            <button className="mt-10 bg-white text-[#163b34] px-8 py-4 rounded-full font-semibold">
              Explore More
            </button>

          </motion.div>

        </div>

      </section>

      {/* CTA */}
      <section className="bg-[#062f2a] py-32">

        <div className="max-w-4xl mx-auto text-center px-6">

          <h2 className="font-serif text-white text-5xl md:text-7xl">
            Experience It Yourself
          </h2>

          <p className="text-white/70 text-lg mt-8">
            Browse our gallery, discover the beauty,
            and begin your luxury journey today.
          </p>

          <button className="mt-10 bg-white text-[#163b34] px-10 py-4 rounded-full font-semibold">
            Book Your Stay
          </button>

        </div>

      </section>

      <Footer />

    </div>
  );
}