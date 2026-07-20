import { motion } from "framer-motion";

const articles = [
  {
    title: "Wayanad Bamboo Rafting Guide",
    image:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200",
    date: "May 15, 2026",
  },
  {
    title: "Top Places to Visit in Wayanad",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200",
    date: "May 18, 2026",
  },
  {
    title: "Authentic Malabar Flavors & Meals",
    image:
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200",
    date: "May 25, 2026",
  },
];

export default function Articles() {
  return (
    <section className="bg-[#083b35] px-4 lg:px-8 py-20">
  <div className="max-w-7xl mx-auto">

    <div className="mb-14">
      <p className="uppercase tracking-[6px] text-white/70 text-xs mb-4">
        News & Articles
      </p>

      <h2 className="font-serif text-white text-5xl md:text-7xl font-light">
        Latest Stories
      </h2>
    </div>

    <div className="grid lg:grid-cols-3 gap-8">

      {articles.map((article, index) => (
        <motion.div
          key={index}
          whileHover={{ y: -10 }}
          className="
            relative
            overflow-hidden
            rounded-[35px]
            h-[550px]
            group
          "
        >

          <img
            src={article.image}
            alt={article.title}
            className="
              absolute inset-0
              w-full h-full
              object-cover
              group-hover:scale-110
              transition duration-700
            "
          />

          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

          <div className="absolute bottom-0 p-8">

            <p className="text-white/70 text-sm mb-3 tracking-[2px] uppercase">
              {article.date}
            </p>

            <h3 className="font-serif text-white text-3xl leading-tight">
              {article.title}
            </h3>

            <button
              className="
                mt-6
                text-white
                border border-white/30
                px-6 py-3
                rounded-full
                hover:bg-white
                hover:text-[#083b35]
                transition
              "
            >
              Read More →
            </button>

          </div>

        </motion.div>
      ))}

    </div>

  </div>
</section>
  );
}