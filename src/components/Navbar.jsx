import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [mobileMenu, setMobileMenu] = useState(false);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        className="fixed top-3 md:top-5 left-1/2 -translate-x-1/2 z-[999] w-[96%] max-w-7xl"
      >
        <div className="bg-black/25 backdrop-blur-md border border-white/10 rounded-full px-4 md:px-8 py-3 md:py-4 flex items-center justify-between shadow-2xl">

          {/* DESKTOP NAVBAR */}
          <div className="hidden xl:flex items-center w-full">

            <Link
              to="/"
              className="flex items-center gap-3"
            >
              <div
                className="
                  w-12 h-12
                  rounded-full
                  bg-[#d8b36a]
                  flex
                  items-center
                  justify-center
                  text-[#083b35]
                  font-bold
                  text-lg
                "
              >
                TR
              </div>

              <h2 className="text-white text-2xl font-serif whitespace-nowrap">
                Teczo Villas
              </h2>
            </Link>

            <div className="ml-auto mr-6 flex items-center gap-5 xl:gap-7 text-white/90 text-sm tracking-wide">

              <Link
                to="/"
                className="hover:text-[#d8b36a] transition duration-300"
              >
                Home
              </Link>

              <Link
                to="/about"
                className="hover:text-[#d8b36a] transition duration-300"
              >
                About
              </Link>

              <Link
                to="/villas"
                className="hover:text-[#d8b36a] transition duration-300"
              >
                Villas
              </Link>

              <Link
                to="/gallery"
                className="hover:text-[#d8b36a] transition duration-300"
              >
                Gallery
              </Link>

              <Link
                to="/blog"
                className="hover:text-[#d8b36a] transition duration-300"
              >
                Blog
              </Link>

              <Link
                to="/contact"
                className="hover:text-[#d8b36a] transition duration-300"
              >
                Contact
              </Link>

            </div>

            <Link
              to="/booking"
              className="
                bg-[#0f4c45]
                hover:bg-[#145d54]
                px-5
                py-3
                rounded-full
                text-white
                font-medium
                transition-all
                duration-300
              "
            >
              Book Now →
            </Link>

          </div>

          {/* MOBILE HEADER */}
          <div className="flex xl:hidden items-center justify-between w-full">

            <Link
              to="/"
              className="flex items-center gap-3"
            >
              <div
                className="
                  w-10 h-10
                  rounded-full
                  bg-[#d8b36a]
                  flex
                  items-center
                  justify-center
                  text-[#083b35]
                  font-bold
                "
              >
                TR
              </div>

              <h2 className="text-white text-lg sm:text-xl font-serif whitespace-nowrap">
                Teczo Villas
              </h2>
            </Link>

            <button
              onClick={() => setMobileMenu(!mobileMenu)}
              className="text-white"
            >
              {mobileMenu ? (
                <X size={30} />
              ) : (
                <Menu size={30} />
              )}
            </button>

          </div>

        </div>
      </motion.nav>      {/* MOBILE MENU */}
      <motion.div
        initial={false}
        animate={{
          opacity: mobileMenu ? 1 : 0,
          y: mobileMenu ? 0 : -20,
          pointerEvents: mobileMenu ? "auto" : "none",
        }}
        transition={{ duration: 0.25 }}
        className="
          fixed
          top-24
          left-1/2
          -translate-x-1/2
          w-[95%]
          max-w-lg
          z-[998]
          xl:hidden
        "
      >
        <div className="bg-[#0d4d46]/95 backdrop-blur-xl rounded-3xl p-6 border border-white/10 shadow-2xl">

          <div className="flex flex-col gap-5 text-center">

            <Link
              to="/"
              onClick={() => setMobileMenu(false)}
              className="text-white hover:text-[#d8b36a]"
            >
              Home
            </Link>

            <Link
              to="/about"
              onClick={() => setMobileMenu(false)}
              className="text-white hover:text-[#d8b36a]"
            >
              About
            </Link>

            <Link
              to="/villas"
              onClick={() => setMobileMenu(false)}
              className="text-white hover:text-[#d8b36a]"
            >
              Villas
            </Link>

            <Link
              to="/gallery"
              onClick={() => setMobileMenu(false)}
              className="text-white hover:text-[#d8b36a]"
            >
              Gallery
            </Link>

            <Link
              to="/blog"
              onClick={() => setMobileMenu(false)}
              className="text-white hover:text-[#d8b36a]"
            >
              Blog
            </Link>

            <Link
              to="/contact"
              onClick={() => setMobileMenu(false)}
              className="text-white hover:text-[#d8b36a]"
            >
              Contact
            </Link>

            <Link
              to="/booking"
              onClick={() => setMobileMenu(false)}
              className="
                bg-white
                text-[#163b34]
                py-3
                rounded-full
                font-semibold
                mt-2
              "
            >
              Book Now →
            </Link>

          </div>

        </div>
      </motion.div>

    </>
  );
}