import { Link } from "react-router-dom";
import {
  MapPin,
  Phone,
  Mail,
  ArrowUp,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#083b35] text-white px-6 lg:px-8 pb-8">

      <div
        className="
          max-w-[calc(100%-3rem)]
          lg:max-w-[calc(100%-4rem)]
          mx-auto
          bg-gradient-to-br
          from-[#0b4a42]
          to-[#083b35]
          rounded-[40px]
          shadow-[0_25px_80px_rgba(0,0,0,0.45)]
          border
          border-white/10
          overflow-hidden
        "
      >
        {/* MAIN FOOTER */}
        <div className="px-6 lg:px-8 py-16 lg:py-20">

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12">

            {/* BRAND */}
            <div>
              <h2 className="font-serif text-4xl md:text-5xl">
                HillsideVista
              </h2>

              <p className="mt-6 text-white/70 leading-relaxed max-w-sm">
                Luxury villas and unforgettable experiences
                surrounded by breathtaking nature,
                world-class comfort and timeless elegance.
              </p>

              <div className="flex gap-4 mt-8">

                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all duration-300"
                >
                  IG
                </a>

                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all duration-300"
                >
                  IN
                </a>

                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all duration-300"
                >
                  YT
                </a>

              </div>
            </div>

            {/* QUICK LINKS */}
            <div>
              <h3 className="text-xl font-semibold mb-6">
                Quick Links
              </h3>

              <div className="space-y-4">

                <Link
                  to="/"
                  className="block text-white/70 hover:text-white transition"
                >
                  Home
                </Link>

                <Link
                  to="/about"
                  className="block text-white/70 hover:text-white transition"
                >
                  About
                </Link>

                <Link
                  to="/villas"
                  className="block text-white/70 hover:text-white transition"
                >
                  Villas
                </Link>

                <Link
                  to="/blog"
                  className="block text-white/70 hover:text-white transition"
                >
                  Blog
                </Link>

                <Link
                  to="/contact"
                  className="block text-white/70 hover:text-white transition"
                >
                  Contact
                </Link>

              </div>
            </div>

            {/* CONTACT */}
            <div>
              <h3 className="text-xl font-semibold mb-6">
                Contact Us
              </h3>

              <div className="space-y-5">

                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-3 text-white/70 hover:text-white transition"
                >
                  <MapPin
                    size={18}
                    className="mt-1 flex-shrink-0"
                  />
                  <span>
                    Bangalore, Karnataka, India
                  </span>
                </a>

                <a
                  href="mailto:info@hillsidevista.com"
                  className="flex items-center gap-3 text-white/70 hover:text-white transition"
                >
                  <Mail size={18} />
                  <span>info@hillsidevista.com</span>
                </a>

                <a
                  href="tel:+919876543210"
                  className="flex items-center gap-3 text-white/70 hover:text-white transition"
                >
                  <Phone size={18} />
                  <span>+91 9876543210</span>
                </a>

              </div>
            </div>

            {/* NEWSLETTER */}
            <div>
              <h3 className="text-xl font-semibold mb-6">
                Stay Updated
              </h3>

              <p className="text-white/70 mb-5">
                Subscribe for exclusive offers,
                villa updates and luxury travel news.
              </p>

              <div className="flex flex-col gap-3">

                <input
                  type="email"
                  placeholder="Your Email Address"
                  className="
                    px-4
                    py-3
                    rounded-full
                    bg-white/10
                    border
                    border-white/10
                    text-white
                    placeholder:text-white/50
                    outline-none
                    focus:border-white/30
                  "
                />

                <button
                  className="
                    bg-white
                    text-[#083b35]
                    py-3
                    rounded-full
                    font-medium
                    hover:bg-white/90
                    transition-all
                    duration-300
                  "
                >
                  Subscribe
                </button>

              </div>
            </div>

          </div>

        </div>

        {/* BOTTOM BAR */}
        <div className="border-t border-white/10">

          <div className="px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4">

            <p className="text-white/60 text-center md:text-left">
              © 2026 HillsideVista. All Rights Reserved.
            </p>

            <button
              onClick={() =>
                window.scrollTo({
                  top: 0,
                  behavior: "smooth",
                })
              }
              className="flex items-center gap-2 text-white/60 hover:text-white transition"
            >
              Back To Top
              <ArrowUp size={16} />
            </button>

          </div>

        </div>

      </div>

    </footer>
  );
}