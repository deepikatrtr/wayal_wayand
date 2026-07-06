import { motion } from "framer-motion";

const features = [
  {
    title: "Private Villas & Gardens",
    description:
      "Experience complete privacy surrounded by lush greenery and breathtaking landscapes.",
  },
  {
    title: "Luxurious Interiors",
    description:
      "Carefully designed interiors combining elegance, comfort, and timeless sophistication.",
  },
  {
    title: "Secluded Dining Areas",
    description:
      "Enjoy gourmet cuisine in exclusive spaces crafted for memorable moments.",
  },
  {
    title: "Entertainment Spaces",
    description:
      "Premium lounges and leisure areas designed for relaxation and enjoyment.",
  },
];

export default function Features() {
  return (
    <section className="bg-[#083b35] pb-8">

      <div className="w-full">

        <div className="relative overflow-hidden rounded-[40px] mx-6 lg:mx-8">

          {/* BACKGROUND IMAGE */}

          <div
            className="relative min-h-[700px] lg:min-h-[750px]"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1566073771259-6a8506099945?w=2200')",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >

            {/* OVERLAY */}

            <div className="absolute inset-0 bg-black/65" />

            <div className="relative z-10 px-8 md:px-14 lg:px-16 py-24 lg:py-28">

              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <p className="uppercase tracking-[4px] text-white/60 text-sm mb-6">
                  Luxury Features
                </p>

                <h2
                  className="
                    text-white
                    font-serif
                    leading-[1.05]
                    text-4xl
                    md:text-6xl
                    lg:text-7xl
                    max-w-4xl
                  "
                >
                  Discover The Exceptional Features
                  That Make Our Villa Truly
                  Unforgettable
                </h2>
              </motion.div>

              {/* FEATURE LIST */}

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mt-24">

                {features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.6,
                      delay: index * 0.15,
                    }}
                    className="border-t border-white/20 pt-6"
                  >
                    <h3 className="text-white text-xl font-serif mb-4">
                      {feature.title}
                    </h3>

                    <p className="text-white/70 leading-relaxed text-sm">
                      {feature.description}
                    </p>
                  </motion.div>
                ))}

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}