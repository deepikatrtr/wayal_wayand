import { motion } from "framer-motion";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const testimonials = [
  {
    name: "Michael Johnson",
    role: "Business Traveler",
    rating: 5,
    review:
      "The villa exceeded every expectation. Stunning views and exceptional hospitality.",
  },
  {
    name: "Sarah Williams",
    role: "Travel Blogger",
    rating: 5,
    review:
      "One of the most beautiful luxury resorts I've ever visited. Every detail felt premium.",
  },
  {
    name: "David Smith",
    role: "Entrepreneur",
    rating: 5,
    review:
      "Infinity pool, private dining, and mountain views made this unforgettable.",
  },
  {
    name: "Ananya Rao",
    role: "Content Creator",
    rating: 5,
    review:
      "A perfect blend of nature and luxury. Absolutely stunning experience.",
  },
  {
    name: "Rahul Verma",
    role: "Software Engineer",
    rating: 5,
    review:
      "Peaceful environment, top-notch service, and amazing food experience.",
  },
  {
    name: "Emily Clark",
    role: "Photographer",
    rating: 5,
    review:
      "Every corner of the property is Instagram-worthy. Loved it completely.",
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  const isMobile = typeof window !== "undefined" && window.innerWidth < 768;

  const nextSlide = () => {
    setIndex((prev) =>
      prev + 2 >= testimonials.length ? 0 : prev + 2
    );
  };

  const prevSlide = () => {
    setIndex((prev) =>
      prev - 2 < 0 ? testimonials.length - 2 : prev - 2
    );
  };

  const visibleTestimonials = isMobile
    ? [testimonials[index]]
    : testimonials.slice(index, index + 2);

  return (
    <section className="bg-[#083b35] pb-8">
      <div className="w-full">

        <div className="bg-white mx-6 lg:mx-8 mt-0 rounded-[40px] overflow-hidden">
          <div className="p-6 md:p-10 lg:p-14">
          {/* HEADER */}
          <div className="text-center mb-10">
            <p className="uppercase tracking-[4px] text-gray-400 text-xs">
              Testimonials
            </p>

            <h2 className="font-serif text-[#163b34] text-4xl md:text-5xl leading-tight mt-2">
              What Our Guests Say
            </h2>
          </div>

          {/* CARDS */}
          <div className="grid md:grid-cols-2 gap-6">
            {visibleTestimonials.map((t, i) => (
              <motion.div
                key={index + i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-gray-50 p-6 rounded-2xl shadow-sm"
              >
                {/* STARS */}
                <div className="flex gap-1 mb-3">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      fill="#0d4d46"
                      stroke="#0d4d46"
                    />
                  ))}
                </div>

                {/* REVIEW */}
                <p className="text-gray-600 mb-5">
                  "{t.review}"
                </p>

                {/* AUTHOR */}
                <div>
                  <h3 className="font-serif text-xl text-[#163b34]">
                    {t.name}
                  </h3>
                  <p className="text-xs uppercase tracking-wider text-[#0d4d46]">
                    {t.role}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* NAVIGATION */}
          <div className="flex items-center justify-between mt-10">

            <button
              onClick={prevSlide}
              className="w-11 h-11 rounded-full border border-[#0d4d46] text-[#0d4d46] hover:bg-[#0d4d46] hover:text-white flex items-center justify-center"
            >
              <ChevronLeft size={18} />
            </button>

            <button
              onClick={nextSlide}
              className="w-11 h-11 rounded-full bg-[#0d4d46] text-white hover:bg-[#14635a] flex items-center justify-center"
            >
              <ChevronRight size={18} />
            </button>

          </div>

        </div>
      </div>
      </div>
    </section>
  );
}