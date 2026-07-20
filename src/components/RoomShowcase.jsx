import { motion } from "framer-motion";

const rooms = [
  {
    title: "Spacious Family Room",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85",
  },
  {
    title: "Deluxe Garden Cottage",
    image:
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d",
  },
  {
    title: "Premium Farm Cottage",
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750",
  },
];

export default function RoomShowcase() {
  return (
    <section className="bg-[#f7f5f1] py-28">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-20">

          <p className="uppercase tracking-[6px] text-[#0f4c45]">
            Luxury Rooms
          </p>

          <h2 className="text-5xl lg:text-7xl font-serif mt-5 text-[#183b34]">
            Stay In Elegance
          </h2>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">

          {rooms.map((room, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: index * 0.15,
              }}
              viewport={{ once: true }}
              className="group overflow-hidden rounded-[30px] shadow-xl bg-white"
            >

              <div className="overflow-hidden">

                <img
                  src={room.image}
                  alt={room.title}
                  className="h-[400px] w-full object-cover group-hover:scale-110 transition duration-700"
                />

              </div>

              <div className="p-8">

                <h3 className="text-3xl font-serif text-[#183b34]">
                  {room.title}
                </h3>

                <p className="text-gray-600 mt-4">
                  Experience luxury, privacy, comfort and elegance.
                </p>

                <button className="mt-6 text-[#0f4c45] font-semibold">
                  Explore Room →
                </button>

              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}