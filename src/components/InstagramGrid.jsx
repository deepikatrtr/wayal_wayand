import { motion } from "framer-motion";
// Instagram icon as inline SVG (not exported by this version of lucide-react)
const InstagramIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <circle cx="12" cy="12" r="4"/>
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
  </svg>
);

import Img1 from "../assets/resort_house.jpg";
import Img2 from "../assets/resort_veranda.png";
import Img3 from "../assets/resort_night.png";
import Img4 from "../assets/resort_path.png";
import Img5 from "../assets/view_from_veranda.jpg";
import Img6 from "../assets/veranda_walkway_1.jpg";

const photos = [Img1, Img2, Img3, Img4, Img5, Img6];

export default function InstagramGrid() {
  return (
    <section className="bg-[#fdfbf8] py-24 px-4 md:px-8">

      {/* Heading */}
      <div className="text-center mb-12">
        <p className="text-[#b89553] text-[10px] uppercase tracking-[0.35em] font-bold mb-3">Social Media</p>
        <h2
          className="text-[#163b34] text-3xl md:text-5xl font-light uppercase"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Follow Us on Instagram
        </h2>
      </div>

      {/* 3 x 2 Photo Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-3 md:grid-cols-6 gap-3">
        {photos.map((src, i) => (
          <motion.a
            key={i}
            href="https://www.instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.07, duration: 0.5 }}
            className="relative aspect-square rounded-[16px] overflow-hidden group col-span-1"
          >
            <img
              src={src}
              alt={`Instagram photo ${i + 1}`}
              className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/35 transition duration-400 flex items-center justify-center">
              <InstagramIcon size={24} className="text-white opacity-0 group-hover:opacity-100 transition duration-300" />
            </div>
          </motion.a>
        ))}
      </div>

      {/* Follow Button */}
      <div className="text-center mt-10">
        <a
          href="https://www.instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-[#183c2a] hover:bg-[#225039] text-white text-xs font-bold uppercase tracking-widest px-8 py-3.5 rounded-lg transition duration-300 shadow-md"
        >
          <InstagramIcon size={14} />
          Follow @wayalwayanad
        </a>
      </div>

    </section>
  );
}
