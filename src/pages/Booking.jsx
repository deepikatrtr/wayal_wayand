import { motion } from "framer-motion";
import {
  Calendar,
  Users,
  ShieldCheck,
  CreditCard,
  BadgeCheck,
  Check,
} from "lucide-react";
import Footer from "../components/Footer";
import heroImg from "../assets/resort_house.jpg";
import package1 from "../assets/resort_house.jpg";
import package2 from "../assets/resort_veranda.png";
import package3 from "../assets/resort_path.png";

const packages = [
  {
    name: "Spacious Family Room",
    price: "₹4,500",
    image: package1,
  },
  {
    name: "Deluxe Garden Cottage",
    price: "₹6,500",
    image: package2,
  },
  {
    name: "Premium Farm Cottage",
    price: "₹8,500",
    image: package3,
  },
];

// ─── Animation Variants ──────────────────────────────────────────────────────

const fadeUpViewport = {
  hidden: { opacity: 0, y: 25 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const packageStagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const packageCard = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

const badgeStagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const badgeItem = {
  hidden: { opacity: 0, scale: 0.85 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.45, ease: "easeOut" } },
};

// ─────────────────────────────────────────────────────────────────────────────

export default function Booking() {
  return (
    <div className="bg-[#083b35] text-white">

      {/* HERO */}
      <section className="relative h-screen w-full overflow-hidden">

        <img
          src={heroImg}
          alt="Booking Hero"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-[#163b34]/60" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#163b34]/10 via-[#163b34]/30 to-[#083b35]" />

        <div className="relative z-10 h-full flex items-center">

          <div className="max-w-7xl mx-auto w-full px-6 md:px-12 lg:px-16">

            {/* Hero subtext — delay 0.4 */}
            <motion.p
              className="uppercase tracking-[8px] text-white/80 mb-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.7 }}
            >
              Reserve Your Stay
            </motion.p>

            {/* Hero H1 — custom ease */}
            <motion.h1
              className="font-serif leading-none text-[4rem] md:text-[7rem] lg:text-[10rem]"
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              Booking
            </motion.h1>

            {/* Hero body copy — delay 0.4 */}
            <motion.p
              className="mt-8 text-white/80 text-lg md:text-xl max-w-2xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.7 }}
            >
              Experience warm hospitality, authentic local meals,
              and a peaceful rural getaway designed for exceptional family memories.
            </motion.p>

          </div>

        </div>

      </section>

      {/* INTRO CARD */}
      <section className="relative py-20 px-6">

        <motion.div
          className="max-w-6xl mx-auto bg-[#0d4d46] border border-white/10 rounded-[40px] p-10 md:p-16 shadow-2xl"
          variants={fadeUpViewport}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
        >

          <p className="uppercase tracking-[5px] text-white/70 mb-4">
            Resort Reservations
          </p>

          <h2 className="font-serif text-4xl md:text-6xl mb-6">
            Your Perfect Escape Starts Here
          </h2>

          <p className="text-white/70 text-lg leading-relaxed">
            Reserve your room or cottage and enjoy a peaceful rural hospitality
            experience crafted around comfort, nature, and organic farm beauty.
          </p>

        </motion.div>

      </section>

      <div className="bg-[#083b35]">        {/* BOOKING FORM */}
        <section className="max-w-7xl mx-auto px-6 py-28">

          <div className="grid lg:grid-cols-2 gap-20">

            {/* FORM */}
            <motion.div
              initial={{ opacity: 0, x: -80 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-[#0d4d46] border border-white/10 rounded-[40px] p-10 shadow-2xl"
            >

              {/* Form section heading — whileInView fadeUp */}
              <motion.h2
                className="font-serif text-white text-5xl mb-10"
                variants={fadeUpViewport}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-60px" }}
              >
                Booking Details
              </motion.h2>

              <form className="space-y-6">

                {/* Field rows — staggered whileInView with x:-20 */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.05 }}
                  viewport={{ once: true }}
                >
                  <input
                    type="text"
                    placeholder="Full Name"
                    className="w-full p-4 rounded-xl bg-white/10 border border-white/10 text-white placeholder:text-white/50 outline-none"
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  viewport={{ once: true }}
                >
                  <input
                    type="email"
                    placeholder="Email Address"
                    className="w-full p-4 rounded-xl bg-white/10 border border-white/10 text-white placeholder:text-white/50 outline-none"
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.15 }}
                  viewport={{ once: true }}
                >
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    className="w-full p-4 rounded-xl bg-white/10 border border-white/10 text-white placeholder:text-white/50 outline-none"
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  viewport={{ once: true }}
                >
                  <select
                    className="w-full p-4 rounded-xl bg-white/10 border border-white/10 text-white outline-none"
                  >
                    <option>Select Room / Cottage</option>
                    <option>Spacious Family Room</option>
                    <option>Deluxe Garden Cottage</option>
                    <option>Premium Farm Cottage</option>
                  </select>
                </motion.div>

                <motion.div
                  className="grid md:grid-cols-2 gap-4"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.25 }}
                  viewport={{ once: true }}
                >

                  <input
                    type="date"
                    className="p-4 rounded-xl bg-white/10 border border-white/10 text-white outline-none"
                  />

                  <input
                    type="date"
                    className="p-4 rounded-xl bg-white/10 border border-white/10 text-white outline-none"
                  />

                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  viewport={{ once: true }}
                >
                  <input
                    type="number"
                    placeholder="Number Of Guests"
                    className="w-full p-4 rounded-xl bg-white/10 border border-white/10 text-white placeholder:text-white/50 outline-none"
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.35 }}
                  viewport={{ once: true }}
                >
                  <textarea
                    rows="5"
                    placeholder="Special Requests"
                    className="w-full p-4 rounded-xl bg-white/10 border border-white/10 text-white placeholder:text-white/50 outline-none"
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  viewport={{ once: true }}
                >
                  <button
                    type="submit"
                    className="w-full bg-white text-[#163b34] py-4 rounded-xl font-semibold hover:scale-[1.02] transition"
                  >
                    Confirm Reservation
                  </button>
                </motion.div>

              </form>

            </motion.div>

            {/* BENEFITS */}
            <motion.div
              initial={{ opacity: 0, x: 80 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >

              <p className="uppercase tracking-[5px] text-white/50 mb-4">
                Booking Benefits
              </p>

              <h2 className="font-serif text-white text-5xl md:text-7xl lg:text-8xl leading-tight">
                Why Book
                <br />
                Directly?
              </h2>

              {/* Trust badges — stagger whileInView */}
              <motion.div
                className="space-y-6 mt-12"
                variants={badgeStagger}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-60px" }}
              >

                {[
                  {
                    icon: BadgeCheck,
                    title: "Best Price Guarantee",
                  },
                  {
                    icon: ShieldCheck,
                    title: "Flexible Cancellation",
                  },
                  {
                    icon: CreditCard,
                    title: "Secure Payments",
                  },
                  {
                    icon: Users,
                    title: "24/7 Concierge Support",
                  },
                ].map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <motion.div
                      key={index}
                      variants={badgeItem}
                      className="bg-[#0d4d46] border border-white/10 p-8 rounded-[30px] shadow-2xl flex gap-5"
                    >
                      <Icon
                        size={36}
                        className="text-[#d8b36a]"
                      />

                      <div>
                        <h3 className="text-xl font-semibold text-white">
                          {item.title}
                        </h3>

                        <p className="text-white/70 mt-2">
                          Premium guest experience with traditional farm hospitality.
                        </p>
                      </div>

                    </motion.div>
                  );
                })}

              </motion.div>

            </motion.div>

          </div>

        </section>

        {/* PACKAGES */}
        <section className="max-w-7xl mx-auto px-6 pb-28">

          <div className="text-center mb-20">

            <motion.div
              variants={fadeUpViewport}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
            >
              <p className="uppercase tracking-[5px] text-white/50 mb-4">
                Resort Packages
              </p>

              <h2 className="font-serif text-white text-5xl md:text-7xl lg:text-8xl">
                Choose Your Stay
              </h2>
            </motion.div>

          </div>

          {/* Package cards stagger container */}
          <motion.div
            className="grid lg:grid-cols-3 gap-10"
            variants={packageStagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
          >

            {packages.map((pkg, index) => (
              <motion.div
                key={index}
                variants={packageCard}
                whileHover={{ y: -6 }}
                className="bg-[#0d4d46] rounded-[35px] overflow-hidden shadow-2xl border border-white/10"
              >
                <img
                  src={pkg.image}
                  alt={pkg.name}
                  className="w-full h-[280px] object-cover"
                />

                <div className="p-8">

                  <h3 className="font-serif text-3xl text-white">
                    {pkg.name}
                  </h3>

                  <div className="text-[#d8b36a] text-4xl font-bold mt-4">
                    {pkg.price}
                  </div>

                  <ul className="space-y-3 mt-8 text-white">

                    <li className="flex items-center gap-2">
                      <Check size={18} />
                      Luxury Accommodation
                    </li>

                    <li className="flex items-center gap-2">
                      <Check size={18} />
                      Complimentary Breakfast
                    </li>

                    <li className="flex items-center gap-2">
                      <Check size={18} />
                      Concierge Services
                    </li>

                  </ul>

                  <button className="mt-8 w-full bg-white text-[#163b34] py-3 rounded-full font-semibold">
                    Select Package
                  </button>

                </div>

              </motion.div>
            ))}

          </motion.div>

        </section>

        {/* CTA */}
        <section className="bg-[#062f2a] py-32">

          <div className="max-w-4xl mx-auto text-center px-6">

            <motion.div
              variants={fadeUpViewport}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
            >
              <Calendar
                size={60}
                className="mx-auto text-[#d8b36a] mb-8"
              />

              <h2 className="font-serif text-white text-5xl md:text-7xl lg:text-8xl">
                Your Rural
                <br />
                Getaway Awaits
              </h2>

              <p className="text-white/70 mt-8 text-lg">
                Reserve today and experience authentic homemade food,
                breathtaking natural views, and unforgettable memories.
              </p>

              <button className="mt-10 bg-white text-[#163b34] px-10 py-4 rounded-full font-semibold hover:scale-105 transition">
                Book Now
              </button>
            </motion.div>

          </div>

        </section>

      </div>
    <Footer />
    </div>

  );
}