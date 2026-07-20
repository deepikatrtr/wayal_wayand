import { motion } from "framer-motion";
import {
  Wifi,
  UtensilsCrossed,
  Flame,
  Trees,
} from "lucide-react";

import VillaImage from "../assets/resort_house.jpg";

const amenities = [
  {
    icon: <Wifi size={26} />,
    title: "Free Wi-Fi",
    description:
      "Stay connected with fast, complimentary Wi-Fi throughout the entire resort property.",
  },
  {
    icon: <UtensilsCrossed size={26} />,
    title: "Homemade Local Meals",
    description:
      "Savour authentic, delicious homemade Wayanad cuisine prepared fresh by our hosts.",
  },
  {
    icon: <Flame size={26} />,
    title: "Outdoor Fireplace",
    description:
      "Gather around a crackling outdoor fireplace for cozy evenings under the stars.",
  },
  {
    icon: <Trees size={26} />,
    title: "Garden & Play Area",
    description:
      "A lush garden with a children's indoor play area and a sunny terrace to relax.",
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
              alt="Wayal Wayanad Farm Resort"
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
                Resort Facilities
              </p>

              <h2 className="font-serif text-[#163b34] text-4xl md:text-6xl leading-tight">
                All The Comforts
                <br />
                Of Home In Nature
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