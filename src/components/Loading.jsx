import { motion } from "framer-motion";
import profileImage from "../assets/1.png"; // Adjust the path if needed
export default function Loading() {
  return (
    <div className="fixed inset-0 bg-[#083b35] flex items-center justify-center z-[9999] overflow-hidden">

      {/* Background Glow */}
      <div className="absolute w-[500px] h-[500px] bg-[#d8b36a]/10 rounded-full blur-3xl" />

      <div className="relative flex flex-col items-center">

        {/* Logo */}
        <motion.div
  initial={{ scale: 0 }}
  animate={{ scale: 1 }}
  transition={{
    duration: 0.8,
    ease: "easeOut",
  }}
  className="
    w-24 h-24
    rounded-full
    bg-[#d8b36a]
    flex
    items-center
    justify-center
    shadow-2xl
    overflow-hidden
  "
>
  <img
    src={profileImage}
    alt="Profile"
    className="w-full h-full object-cover"
  />
</motion.div>

        {/* Brand Name */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.3,
            duration: 0.8,
          }}
          className="
            mt-8
            text-white
            text-3xl md:text-5xl
            font-serif
            tracking-wide
          "
        >
          Teczo Villas
        </motion.h1>

        {/* Progress Line */}
        <div className="w-64 h-[3px] bg-white/10 rounded-full mt-8 overflow-hidden">

          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: "100%" }}
            transition={{
              repeat: Infinity,
              duration: 1.8,
              ease: "linear",
            }}
            className="h-full w-24 bg-[#d8b36a]"
          />

        </div>

      </div>

    </div>
  );
}