import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
} from "lucide-react";

import Footer from "../components/Footer";
import heroImg from "../assets/1.png";

export default function Contact() {
  return (
    <div className="bg-[#083b35] text-white">

      {/* HERO */}
      <section className="relative h-screen w-full overflow-hidden">

        <img
          src={heroImg}
          alt="Contact Hero"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-[#163b34]/60" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#163b34]/10 via-[#163b34]/30 to-[#083b35]" />

        <div className="relative z-10 h-full flex items-center">

          <div className="max-w-7xl mx-auto w-full px-6 md:px-12 lg:px-16">

            <p className="uppercase tracking-[8px] text-white/80 mb-6">
              Contact HillsideVista
            </p>

            <h1 className="font-serif leading-none text-[4rem] md:text-[7rem] lg:text-[10rem]">
              Contact
            </h1>

            <p className="mt-8 text-white/80 text-lg md:text-xl max-w-2xl">
              We are here to help you plan the perfect luxury stay.
              Reach out to our hospitality specialists anytime.
            </p>

          </div>

        </div>

      </section>

      {/* INTRO CARD */}
      <section className="relative py-20 px-6">

        <div className="max-w-6xl mx-auto bg-[#0d4d46] border border-white/10 rounded-[40px] p-10 md:p-16 shadow-2xl">

          <p className="uppercase tracking-[5px] text-white/70 mb-4">
            Get In Touch
          </p>

          <h2 className="font-serif text-4xl md:text-6xl mb-6">
            We'd Love To Hear From You
          </h2>

          <p className="text-white/70 text-lg leading-relaxed">
            Whether you're planning a getaway, making a reservation,
            or simply have questions, our team is ready to assist.
          </p>

        </div>

      </section>      {/* CONTACT SECTION */}
      <section className="max-w-7xl mx-auto px-6 py-28">

        <div className="grid lg:grid-cols-2 gap-20 items-start">

          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >

            <p className="uppercase tracking-[5px] text-white/50 mb-4">
              Get In Touch
            </p>

            <h2 className="font-serif text-white text-5xl md:text-7xl lg:text-8xl leading-tight">
              We'd Love
              <br />
              To Hear From You
            </h2>

            <div className="space-y-6 mt-12">

              {[
                {
                  icon: Phone,
                  title: "Phone",
                  text: "+91 98765 43210",
                },
                {
                  icon: Mail,
                  title: "Email",
                  text: "reservations@hillsidevista.com",
                },
                {
                  icon: MapPin,
                  title: "Address",
                  text: "HillsideVista Resort, Manali, Himachal Pradesh, India",
                },
                {
                  icon: Clock,
                  title: "Open Hours",
                  text: "Open 24 Hours • Concierge Available",
                },
              ].map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={index}
                    className="bg-[#0d4d46] border border-white/10 p-8 rounded-[30px] shadow-2xl flex gap-5"
                  >
                    <Icon size={36} className="text-[#d8b36a]" />

                    <div>
                      <h3 className="text-xl font-semibold text-white">
                        {item.title}
                      </h3>

                      <p className="text-white/70 mt-2">
                        {item.text}
                      </p>
                    </div>

                  </div>
                );
              })}

            </div>

          </motion.div>

          {/* RIGHT */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-[#0d4d46] border border-white/10 rounded-[40px] p-10 shadow-2xl"
          >

            <h3 className="font-serif text-white text-4xl mb-8">
              Send A Message
            </h3>

            <form className="space-y-6">

              <input
                type="text"
                placeholder="Full Name"
                className="w-full p-4 rounded-xl bg-white/10 border border-white/10 text-white placeholder:text-white/50 outline-none"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="w-full p-4 rounded-xl bg-white/10 border border-white/10 text-white placeholder:text-white/50 outline-none"
              />

              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full p-4 rounded-xl bg-white/10 border border-white/10 text-white placeholder:text-white/50 outline-none"
              />

              <input
                type="text"
                placeholder="Subject"
                className="w-full p-4 rounded-xl bg-white/10 border border-white/10 text-white placeholder:text-white/50 outline-none"
              />

              <textarea
                rows={6}
                placeholder="Your Message"
                className="w-full p-4 rounded-xl bg-white/10 border border-white/10 text-white placeholder:text-white/50 outline-none"
              />

              <button className="w-full bg-white text-[#163b34] py-4 rounded-xl font-semibold hover:scale-[1.02] transition">
                Send Message
              </button>

            </form>

          </motion.div>

        </div>

      </section>

      {/* CTA */}
      <section className="bg-[#062f2a] py-32">

        <div className="max-w-4xl mx-auto text-center px-6">

          <h2 className="font-serif text-white text-5xl md:text-7xl lg:text-8xl">
            Ready To Experience Luxury?
          </h2>

          <p className="text-white/70 mt-8 text-lg">
            Our hospitality specialists are ready to help
            plan your perfect luxury getaway.
          </p>

          <button className="mt-10 bg-white text-[#163b34] px-10 py-4 rounded-full font-semibold hover:scale-105 transition">
            Book Your Stay
          </button>

        </div>

      </section>

      <Footer />

    </div>
  );
}