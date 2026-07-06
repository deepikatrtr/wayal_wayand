import { motion } from "framer-motion";
import { Award, Users, Heart, Star } from "lucide-react";
import Footer from "../components/Footer";
import heroImg from "../assets/1.png";
import aboutImg from "../assets/5.png";
import teamImg from "../assets/6.png";

const values = [
  {
    icon: Award,
    title: "Luxury Excellence",
    description:
      "Every detail is crafted to deliver world-class hospitality and comfort.",
  },
  {
    icon: Heart,
    title: "Personalized Service",
    description:
      "Tailored experiences designed around every guest's unique needs.",
  },
  {
    icon: Users,
    title: "Trusted Hospitality",
    description:
      "Creating unforgettable memories for families, couples, and travelers.",
  },
  {
    icon: Star,
    title: "Premium Experience",
    description:
      "Combining elegance, privacy, and exceptional service in every stay.",
  },
];

export default function About() {
  return (
    <div className="bg-[#083b35] text-white">

      {/* HERO */}
      <section className="relative h-screen w-full overflow-hidden">

        <img
          src={heroImg}
          alt="About Hero"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-[#163b34]/60" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#163b34]/10 via-[#163b34]/30 to-[#083b35]" />

        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto w-full px-6 md:px-12 lg:px-16">

            <p className="uppercase tracking-[8px] text-white/80 mb-6">
              Luxury Hospitality
            </p>

            <h1 className="font-serif leading-none text-[4rem] md:text-[7rem] lg:text-[10rem]">
              About
            </h1>

            <p className="mt-8 text-white/80 text-lg md:text-xl leading-relaxed max-w-2xl">
              Discover the story, passion, and vision behind our luxury villas,
              where unforgettable experiences meet world-class hospitality.
            </p>

          </div>
        </div>

      </section>

      {/* INTRO CARD */}
      <section className="relative py-20 px-6">
        <div className="max-w-6xl mx-auto bg-[#0d4d46] border border-white/10 rounded-[40px] p-10 md:p-16 shadow-2xl">

          <p className="uppercase tracking-[5px] text-white/70 mb-4">
            Welcome
          </p>

          <h2 className="font-serif text-4xl md:text-6xl mb-6">
            Crafted For Extraordinary Experiences
          </h2>

          <p className="text-white/70 text-lg leading-relaxed">
            Our commitment is to create exceptional destinations where luxury,
            comfort, privacy, and personalized service come together to create
            unforgettable memories.
          </p>

        </div>
      </section>
            {/* STORY */}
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
              alt="About Us"
              className="w-full rounded-[40px] shadow-2xl object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <p className="uppercase tracking-[5px] text-white/50 mb-4">
              Our Story
            </p>

            <h2 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-tight">
              Redefining
              <br />
              Luxury Living
            </h2>

            <p className="text-lg text-white/70 mt-8 leading-relaxed">
              We believe luxury is more than beautiful spaces. It is about
              creating experiences that leave lasting memories. Every villa is
              thoughtfully designed to blend comfort, elegance, and world-class
              hospitality.
            </p>

            <p className="text-lg text-white/70 mt-6 leading-relaxed">
              Nestled amidst breathtaking surroundings, our villas provide
              guests with unmatched comfort, privacy, and personalized
              experiences tailored to every journey.
            </p>

          </motion.div>

        </div>
      </section>

      {/* VALUES */}
      <section className="py-32 bg-[#0a443d]">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-20">

            <p className="uppercase tracking-[5px] text-white/50 mb-4">
              Our Values
            </p>

            <h2 className="font-serif text-5xl md:text-7xl lg:text-8xl">
              What We Stand For
            </h2>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

            {values.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{
                    y: -10,
                    scale: 1.02,
                  }}
                  className="bg-[#0d4d46] p-8 rounded-[35px] border border-white/10 shadow-2xl transition-all duration-500"
                >

                  <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center">
                    <Icon size={32} className="text-white" />
                  </div>

                  <h3 className="mt-6 text-2xl font-serif">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-white/70 leading-relaxed">
                    {item.description}
                  </p>

                </motion.div>
              );
            })}

          </div>

        </div>

      </section>      {/* TEAM */}
      <section className="max-w-7xl mx-auto px-6 py-32">

        <div className="grid lg:grid-cols-2 gap-20 items-center">

          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <img
              src={teamImg}
              alt="Team"
              className="w-full rounded-[40px] shadow-2xl object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >

            <p className="uppercase tracking-[5px] text-white/50 mb-4">
              Our Team
            </p>

            <h2 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-tight">
              Hospitality
              <br />
              Experts
            </h2>

            <p className="text-lg text-white/70 mt-8 leading-relaxed">
              Our passionate team is dedicated to delivering exceptional
              experiences, ensuring every guest enjoys a seamless and memorable
              stay from arrival to departure.
            </p>

            <p className="text-lg text-white/70 mt-6 leading-relaxed">
              From personalized concierge services to luxury amenities,
              every detail is carefully curated to exceed expectations and
              create unforgettable moments.
            </p>

          </motion.div>

        </div>

      </section>

      {/* CTA */}
      <section className="bg-[#062f2a] py-32">

        <div className="max-w-5xl mx-auto text-center px-6">

          <p className="uppercase tracking-[5px] text-white/50 mb-4">
            Experience Luxury
          </p>

          <h2 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-tight">
            Experience Luxury
            <br />
            With Us
          </h2>

          <p className="text-white/70 text-lg mt-8 max-w-2xl mx-auto">
            Discover unforgettable stays, premium hospitality,
            and extraordinary experiences designed for comfort,
            elegance, and relaxation.
          </p>

          <button className="mt-10 bg-white text-[#163b34] px-10 py-4 rounded-full font-semibold hover:scale-105 transition duration-300">
            Explore Villas
          </button>

        </div>

      </section>

      <Footer />

    </div>
  );
}