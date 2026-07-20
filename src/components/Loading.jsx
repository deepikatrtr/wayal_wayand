import { motion } from "framer-motion";

export default function Loading() {
  const text = "WAYAL WAYANAD";
  const letters = text.split("");

  return (
    <div className="fixed inset-0 bg-[#071311] flex flex-col items-center justify-center z-[9999] overflow-hidden">

      {/* Ambient radial glow */}
      <motion.div
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1.2 }}
        transition={{ duration: 2.5, ease: "easeOut" }}
        className="absolute w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(24,60,42,0.45) 0%, transparent 70%)",
        }}
      />

      {/* Letter-by-letter animated brand name */}
      <div className="relative z-10 flex flex-col items-center gap-5 select-none">

        <div className="flex items-center gap-[0.12em] overflow-hidden">
          {letters.map((char, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: i * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`text-3xl md:text-5xl font-light tracking-[0.25em] ${
                char === " " ? "w-4 md:w-6" : "text-white"
              }`}
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
        </div>

        {/* Thin sage green underline that draws in */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.9, duration: 0.9, ease: "easeInOut" }}
          className="h-[1px] w-48 bg-[#a3c4a0] origin-left"
        />

        {/* Subtitle fade in */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.45 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="text-white text-[9px] tracking-[0.5em] uppercase font-medium"
        >
          Farm Resort · Wayanad
        </motion.p>

      </div>

    </div>
  );
}