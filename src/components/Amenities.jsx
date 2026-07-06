import { motion } from "framer-motion";
import {
  Plane,
  Wifi,
  Coffee,
  Car,
} from "lucide-react";

import VillaImage from "../assets/1.png";

const amenities = [
  {
    icon: <Plane size={26} />,
    title: "Pick Up & Drop",
    description:
      "Luxury airport transfers and private transportation services.",
  },
  {
    icon: <Wifi size={26} />,
    title: "Free Internet",
    description:
      "Fast and reliable high-speed internet throughout the property.",
  },
  {
    icon: <Coffee size={26} />,
    title: "Breakfast",
    description:
      "Complimentary gourmet breakfast prepared fresh every morning.",
  },
  {
    icon: <Car size={26} />,
    title: "Parking Space",
    description:
      "Safe and secure parking facilities available for every guest.",
  },
];

export default function Amenities() {
  return (
    <section className="bg-[#083b35] pb-8">
      <div className="w-full">
        <div className="bg-white mx-6 lg:mx-8 mt-0 rounded-[40px] overflow-hidden">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] items-stretch">

          {/* IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="h-full flex"
          >
            <img
              src={VillaImage}
              alt="Luxury Hillside Villa"
              className="
                w-full
                h-full
                md:h-[550px]
                lg:h-[620px]
                object-cover
                block
              "
            />
          </motion.div>

          {/* CONTENT */}
          <div className="p-8 md:p-10 lg:p-8">

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mb-8"
            >
              <p className="uppercase tracking-[6px] text-gray-400 text-sm mb-4">
                Villa Overview
              </p>

              <h2 className="font-serif text-[#163b34] text-4xl md:text-6xl leading-tight">
                Premium Amenities
                <br />
                For Your Comfort
              </h2>
            </motion.div>

            <div className="grid sm:grid-cols-2 gap-6">

              {amenities.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.8,
                    delay: index * 0.15,
                  }}
                  whileHover={{
                    y: -8,
                  }}
                  className="
                    bg-[#faf8f4]
                    rounded-[28px]
                    p-6
                    border border-[#e8e2d9]
                    hover:shadow-2xl
                    transition-all
                    duration-300
                  "
                >
                  <div className="mb-5 text-[#0d4d46]">
                    {item.icon}
                  </div>

                  <h3 className="text-[#163b34] text-2xl font-semibold mb-4">
                    {item.title}
                  </h3>

                  <p className="text-gray-600 leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              ))}

            </div>

          </div>

        </div></div>

      </div>
    </section>
  );
}