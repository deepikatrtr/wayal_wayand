import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

import Villa1 from "../assets/1.png";
import Villa2 from "../assets/10.png";
import Villa3 from "../assets/5.png";

export default function VillaShowcase() {
  const navigate = useNavigate();

  return (
    <section className="bg-[#083b35] py-4">
      <div className="w-full">
        <div className="bg-[#F6F1E8] mx-6 lg:mx-8 mt-0 rounded-[40px] overflow-hidden">
            {/* HEADING */}
          <div className="px-8 md:px-14 lg:px-16 pt-10 pb-2 text-center">
            
              <h3
                className="
                  font-serif
                  text-[#2F3A3D]
                  text-4xl
                  md:text-6xl
                  leading-[1.1]
                "
              >
                A Private Sanctuary
                <br />
                Designed For
                <br />
                Extraordinary Moments
              </h3>
          </div>
        
{/* TWO IMAGES */}
{/*
<div className="px-8 md:px-14 lg:px-16">
  <div className="grid lg:grid-cols-2 gap-8">

    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <img
        src={Villa1}
        alt="Luxury Villa"
        className="
          w-[90%]
          mx-auto
          h-[350px]
          lg:h-[500px]
          object-cover
          rounded-[30px]
        "
      />
    </motion.div>

    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.2 }}
    >
      <img
        src={Villa2}
        alt="Luxury Resort"
        className="
          w-[90%]
          mx-auto
          h-[350px]
          lg:h-[500px]
          object-cover
          rounded-[30px]
        "
      />
    </motion.div>

  </div>
</div>
*/}
          {/* LARGE IMAGE */}
          <div className="px-4 md:px-14 lg:px-16 py-10">
          
            <motion.img
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              src={Villa3}
              alt="Villa Showcase"
              className="
                w-[92%]
                mx-auto
                h-[400px]
                md:h-[550px]
                object-cover
                rounded-[40px]
              "
            />
          </div>

          {/* CONTENT */}
          <div className="px-8 md:px-14 lg:px-16 pb-24">
            <div className="max-w-4xl mx-auto text-center">
              <p
                className="
                  mt-3
                  text-lg
                  text-[#55636A]
                  leading-relaxed
                "
              >
                Escape into a world where luxury and nature
                exist in perfect harmony. Every villa has been
                thoughtfully designed to offer privacy,
                breathtaking views, exceptional comfort,
                and unforgettable experiences.
              </p>

              <button
                onClick={() => navigate("/villas")}
                className="
                  mt-12
                  bg-[#2D6668]
                  text-white
                  px-10
                  py-4
                  rounded-full
                  hover:bg-[#24595B]
                  transition
                "
              >
                Explore Villas →
              </button>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}