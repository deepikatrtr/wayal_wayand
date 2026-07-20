import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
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
        <div className="bg-black/35 backdrop-blur-md border border-white/10 rounded-xl px-4 md:px-8 py-3 flex items-center justify-between shadow-2xl">

          {/* DESKTOP NAVBAR */}
          <div className="hidden xl:flex items-center w-full">

            <Link
              to="/"
              className="flex items-center gap-3 group"
            >
              {/* Gold Leaf Sprout logo */}
              <svg className="w-9 h-9 text-[#a3c4a0] stroke-current" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3v18" />
                <path d="M12 18c-3.5 0-6-2.5-6-6 0 0 2.5.5 6 1" />
                <path d="M12 18c3.5 0 6-2.5 6-6 0 0-2.5.5-6 1" />
                <path d="M12 13c-3-1-5-3-5-5.5 0 0 2-.2 5 .5" />
                <path d="M12 13c3-1 5-3 5-5.5 0 0-2-.2-5 .5" />
                <path d="M12 8C10 7 9 5.5 9 4.5c0 0 1.5-.2 3 .5" />
                <path d="M12 8c2-1 3-2.5 3-3.5 0 0-1.5-.2-3 .5" />
              </svg>

              <div className="flex items-center leading-none">
                <span className="text-white text-xl font-serif tracking-wide group-hover:text-[#a3c4a0] transition">WAYAL WAYANAD</span>
              </div>
            </Link>

            <div className="ml-auto mr-6 flex items-center gap-4 xl:gap-6 text-white/90 text-sm tracking-wide">

              <Link
                to="/"
                className="hover:text-[#a3c4a0] transition duration-300 relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#a3c4a0] hover:after:w-full after:transition-all after:duration-300"
              >
                Home
              </Link>

              <Link
                to="/about"
                className="hover:text-[#a3c4a0] transition duration-300 relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#a3c4a0] hover:after:w-full after:transition-all after:duration-300"
              >
                About Us
              </Link>

              <Link
                to="/villas"
                className="hover:text-[#a3c4a0] transition duration-300 relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#a3c4a0] hover:after:w-full after:transition-all after:duration-300"
              >
                Stays
              </Link>



              <Link
                to="/gallery"
                className="hover:text-[#a3c4a0] transition duration-300 relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#a3c4a0] hover:after:w-full after:transition-all after:duration-300"
              >
                Gallery
              </Link>

              <Link
                to="/blog"
                className="hover:text-[#a3c4a0] transition duration-300 relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#a3c4a0] hover:after:w-full after:transition-all after:duration-300"
              >
                Blog
              </Link>

              <Link
                to="/contact"
                className="hover:text-[#a3c4a0] transition duration-300 relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#a3c4a0] hover:after:w-full after:transition-all after:duration-300"
              >
                Contact
              </Link>

            </div>

            <Link
              to="/booking"
              className="
                bg-[#183c2a]
                hover:bg-[#205037]
                px-5
                py-2.5
                rounded-full
                text-white
                font-medium
                flex items-center gap-2.5
                transition-all
                duration-300
                shadow-md
                group
              "
            >
              Book Now
              <div className="w-5 h-5 rounded-full bg-white flex items-center justify-center text-[#183c2a] group-hover:scale-110 transition duration-300">
                <ArrowUpRight size={12} className="stroke-[3]" />
              </div>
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
                  bg-[#a3c4a0]
                  flex
                  items-center
                  justify-center
                  text-[#083b35]
                  font-bold
                "
              >
                WW
              </div>

              <h2 className="text-white text-lg sm:text-xl font-serif whitespace-nowrap">
                Wayal Wayanad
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
              className="text-white hover:text-[#a3c4a0]"
            >
              Home
            </Link>

            <Link
              to="/about"
              onClick={() => setMobileMenu(false)}
              className="text-white hover:text-[#a3c4a0]"
            >
              About Us
            </Link>

            <Link
              to="/villas"
              onClick={() => setMobileMenu(false)}
              className="text-white hover:text-[#a3c4a0]"
            >
              Stays
            </Link>



            <Link
              to="/gallery"
              onClick={() => setMobileMenu(false)}
              className="text-white hover:text-[#a3c4a0]"
            >
              Gallery
            </Link>

            <Link
              to="/blog"
              onClick={() => setMobileMenu(false)}
              className="text-white hover:text-[#a3c4a0]"
            >
              Blog
            </Link>

            <Link
              to="/contact"
              onClick={() => setMobileMenu(false)}
              className="text-white hover:text-[#a3c4a0]"
            >
              Contact
            </Link>

            <Link
              to="/booking"
              onClick={() => setMobileMenu(false)}
              className="
                bg-[#183c2a]
                text-white
                py-3
                rounded-full
                font-semibold
                mt-2
                flex items-center justify-center gap-2
              "
            >
              Book Now
              <div className="w-5 h-5 rounded-full bg-white flex items-center justify-center text-[#183c2a]">
                <ArrowUpRight size={12} className="stroke-[3]" />
              </div>
            </Link>

          </div>

        </div>
      </motion.div>

    </>
  );
}