import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Footer from "../components/Footer";
import heroImg from "../assets/1.png";
import featuredImg from "../assets/5.png";
import blog1 from "../assets/2.png";
import blog2 from "../assets/3.png";
import blog3 from "../assets/4.png";
import blog4 from "../assets/6.png";
import blog5 from "../assets/7.png";
import blog6 from "../assets/8.png";

const blogs = [
  {
    title: "Luxury Travel Trends In 2026",
    image: blog1,
    category: "Travel",
  },
  {
    title: "Top Reasons To Choose Private Villas",
    image: blog2,
    category: "Luxury",
  },
  {
    title: "Wellness Retreats For Mind & Body",
    image: blog3,
    category: "Wellness",
  },
  {
    title: "Best Romantic Getaways",
    image: blog4,
    category: "Travel",
  },
  {
    title: "Fine Dining Experiences",
    image: blog5,
    category: "Dining",
  },
  {
    title: "Family Vacation Guide",
    image: blog6,
    category: "Lifestyle",
  },
];

export default function Blog() {
  return (
    <div className="bg-[#083b35] text-white">

      {/* HERO */}
      <section className="relative h-screen w-full overflow-hidden">

        <img
          src={heroImg}
          alt="Blog Hero"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-[#163b34]/60" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#163b34]/10 via-[#163b34]/30 to-[#083b35]" />

        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto w-full px-6 md:px-12 lg:px-16">

            <p className="uppercase tracking-[8px] text-white/80 mb-6">
              Travel Journal
            </p>

            <h1 className="font-serif leading-none text-[4rem] md:text-[7rem] lg:text-[10rem]">
              Blog
            </h1>

            <p className="mt-8 text-white/80 text-lg md:text-xl leading-relaxed max-w-2xl">
              Discover luxury destinations, travel inspiration,
              wellness escapes, and exclusive experiences curated
              for modern travelers.
            </p>

          </div>
        </div>

      </section>

      {/* INTRO CARD */}
      <section className="relative py-20 px-6">

        <div className="max-w-6xl mx-auto bg-[#0d4d46] border border-white/10 rounded-[40px] p-10 md:p-16 shadow-2xl">

          <p className="uppercase tracking-[5px] text-white/70 mb-4">
            Latest Stories
          </p>

          <h2 className="font-serif text-4xl md:text-6xl mb-6">
            Explore Luxury Travel Inspiration
          </h2>

          <p className="text-white/70 text-lg leading-relaxed">
            From exclusive villa experiences to wellness retreats and
            destination guides, discover stories designed to inspire
            your next unforgettable journey.
          </p>

        </div>

      </section>

      {/* FEATURED ARTICLE */}
      <section className="max-w-7xl mx-auto px-6 py-32">

        <div className="grid lg:grid-cols-2 gap-20 items-center">

          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <img
              src={featuredImg}
              alt="Featured Story"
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
              Featured Story
            </p>

            <h2 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-tight">
              Luxury Travel
              <br />
              Trends In 2026
            </h2>

            <p className="text-lg text-white/70 mt-8 leading-relaxed">
              Discover how modern travelers are embracing luxury villas,
              wellness escapes, private experiences, and personalized hospitality.
            </p>

            <button className="mt-10 bg-white text-[#163b34] px-10 py-4 rounded-full font-semibold hover:scale-105 transition">
              Read Article
            </button>

          </motion.div>

        </div>

      </section>
            {/* ARTICLES */}
      <section className="py-32 bg-[#0a443d]">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-20">

            <p className="uppercase tracking-[5px] text-white/50 mb-4">
              Latest Articles
            </p>

            <h2 className="font-serif text-5xl md:text-7xl lg:text-8xl">
              Travel Inspiration
            </h2>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">

            {blogs.map((blog, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="bg-[#0d4d46] rounded-[35px] overflow-hidden shadow-2xl border border-white/10"
              >
                <div className="overflow-hidden">
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="w-full h-[280px] object-cover hover:scale-110 transition duration-700"
                  />
                </div>

                <div className="p-8">

                  <span className="text-white/70 text-sm uppercase tracking-[3px]">
                    {blog.category}
                  </span>

                  <h3 className="font-serif text-3xl text-white mt-4">
                    {blog.title}
                  </h3>

                  <button className="mt-6 flex items-center gap-2 text-white font-semibold">
                    Read More
                    <ArrowRight size={18} />
                  </button>

                </div>

              </motion.div>
            ))}

          </div>

        </div>

      </section>

      {/* CTA */}
      <section className="bg-[#062f2a] py-32">

        <div className="max-w-5xl mx-auto text-center px-6">

          <h2 className="font-serif text-5xl md:text-7xl lg:text-8xl">
            Stay Inspired
          </h2>

          <p className="text-white/70 mt-8 text-lg max-w-2xl mx-auto">
            Receive travel stories, luxury destination guides,
            and exclusive experiences directly to your inbox.
          </p>

          <div className="mt-10 flex flex-col md:flex-row gap-4 justify-center">

            <input
              type="email"
              placeholder="Enter your email"
              className="md:w-[420px] px-6 py-4 rounded-full outline-none bg-white/10 border border-white/10 text-white placeholder:text-white/50"
            />

            <button className="bg-white text-[#163b34] px-8 py-4 rounded-full font-semibold hover:scale-105 transition">
              Subscribe
            </button>

          </div>

        </div>

      </section>

      <Footer />

    </div>
  );
}