import { motion } from "framer-motion";
import { useRef } from "react";
import { useInView } from "framer-motion";
import { useEffect, useState } from "react";

function CountUp({ end, suffix = "", start }) {
const [count, setCount] = useState(0);

useEffect(() => {
if (!start) return;

let frameId;

const duration = 2000;
const startTime = performance.now();

const updateCounter = (currentTime) => {
  const elapsed = currentTime - startTime;
  const progress = Math.min(elapsed / duration, 1);

  setCount(Math.floor(progress * end));

  if (progress < 1) {
    frameId = requestAnimationFrame(updateCounter);
  }
};

frameId = requestAnimationFrame(updateCounter);

return () => cancelAnimationFrame(frameId);


}, [start, end]);

return ( <span>
{count}
{suffix} </span>
);
}

export default function StatsSection() {
const statsRef = useRef(null);

const statsInView = useInView(statsRef, {
once: true,
amount: 0.5,
});

return ( <section className="bg-[#163b34] py-20">
  <div
    ref={statsRef}
    className="max-w-7xl mx-auto px-6"
  >

    <div className="grid md:grid-cols-3 gap-8">

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="
          bg-white/5
          border
          border-white/10
          rounded-[30px]
          p-10
          text-center
          backdrop-blur-md
        "
      >
        <h3 className="text-6xl md:text-7xl font-light text-white">
          <CountUp
            end={98}
            suffix="%"
            start={statsInView}
          />
        </h3>

        <p className="mt-5 text-[#d8b36a] uppercase tracking-[3px]">
          Positive Feedback
        </p>

        <p className="text-white/70 mt-4">
          Exceptional guest satisfaction across all stays.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.15 }}
        viewport={{ once: true }}
        className="
          bg-white/5
          border
          border-white/10
          rounded-[30px]
          p-10
          text-center
          backdrop-blur-md
        "
      >
        <h3 className="text-6xl md:text-7xl font-light text-white">
          <CountUp
            end={15}
            suffix="+"
            start={statsInView}
          />
        </h3>

        <p className="mt-5 text-[#d8b36a] uppercase tracking-[3px]">
          Years Experience
        </p>

        <p className="text-white/70 mt-4">
          Delivering premium hospitality experiences.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        viewport={{ once: true }}
        className="
          bg-white/5
          border
          border-white/10
          rounded-[30px]
          p-10
          text-center
          backdrop-blur-md
        "
      >
        <h3 className="text-6xl md:text-7xl font-light text-white">
          <CountUp
            end={25}
            suffix="K+"
            start={statsInView}
          />
        </h3>

        <p className="mt-5 text-[#d8b36a] uppercase tracking-[3px]">
          Happy Clients
        </p>

        <p className="text-white/70 mt-4">
          Guests from across India trust Wayal Wayanad Farm Resort.
        </p>
      </motion.div>

    </div>

  </div>

</section>
);
}
