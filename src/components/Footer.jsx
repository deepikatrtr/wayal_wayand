import { Link } from "react-router-dom";
import { useState } from "react";
import { Mail, Phone } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail(false);
  };

  return (
    <footer className="bg-[#0b1916] text-white border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 md:px-8 space-y-12">
        
        {/* 1. TOP SPLIT ROW: Tagline + Get In Touch Email Form */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 pb-12 border-b border-white/10">
          
          {/* Left Tagline */}
          <div className="max-w-xl text-left">
            <h2 
              className="text-white text-2xl md:text-4xl font-light leading-tight font-serif"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Find Your Way To Nature – <br className="hidden md:inline" /> One Day At A Time.
            </h2>
          </div>

          {/* Right Email Form Widget */}
          <div className="w-full lg:w-auto space-y-2 text-left">
            <span className="block text-white/70 text-xs font-semibold uppercase tracking-wider">
              Get In Touch!
            </span>
            
            <form 
              onSubmit={handleSubscribe}
              className="border border-white/20 rounded-full p-1.5 flex items-center justify-between gap-2 max-w-sm w-full bg-white/5 focus-within:border-white/40 transition"
            >
              <input 
                type="email" 
                required
                placeholder="Enter your email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-transparent border-none text-white text-xs px-4 focus:outline-none flex-1 w-full"
              />
              <button 
                type="submit"
                className="bg-[#183c2a] hover:bg-[#225039] text-white text-xs font-semibold px-6 py-2.5 rounded-full transition duration-300 flex-shrink-0 cursor-pointer"
              >
                {subscribed ? "Subscribed" : "Subscribe"}
              </button>
            </form>
          </div>

        </div>

        {/* 2. FOUR COLUMNS SECTION */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 text-left pt-4">
          
          {/* Column 1: Contact Info */}
          <div className="space-y-4">
            <h3 className="text-gray-400 text-xs font-bold tracking-widest uppercase">
              Contact Information
            </h3>
            
            <div className="space-y-3 pt-2 text-xs">
              <a 
                href="mailto:wayalwayanad@gmail.com" 
                className="flex items-center gap-3 text-white/70 hover:text-white transition duration-300"
              >
                <div className="w-6 h-6 rounded bg-[#183c2a]/20 text-[#22c55e] flex items-center justify-center flex-shrink-0">
                  <Mail size={12} />
                </div>
                <span>wayalwayanad@gmail.com</span>
              </a>

              <a 
                href="tel:+919876543210" 
                className="flex items-center gap-3 text-white/70 hover:text-white transition duration-300"
              >
                <div className="w-6 h-6 rounded bg-[#183c2a]/20 text-[#22c55e] flex items-center justify-center flex-shrink-0">
                  <Phone size={12} />
                </div>
                <span>+91 98765 43210</span>
              </a>
            </div>
          </div>

          {/* Column 2: Company */}
          <div className="space-y-4">
            <h3 className="text-gray-400 text-xs font-bold tracking-widest uppercase">
              Company
            </h3>
            
            <ul className="space-y-3 pt-2 text-xs">
              <li>
                <Link to="/" className="text-white/70 hover:text-white transition duration-300">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-white/70 hover:text-white transition duration-300">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/villas" className="text-white/70 hover:text-white transition duration-300">
                  Stays
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="text-white/70 hover:text-white transition duration-300">
                  Gallery
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Help */}
          <div className="space-y-4">
            <h3 className="text-gray-400 text-xs font-bold tracking-widest uppercase">
              Help
            </h3>
            
            <ul className="space-y-3 pt-2 text-xs font-sans">
              <li>
                <Link to="/faq" className="text-white/70 hover:text-white transition duration-300">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-white/70 hover:text-white transition duration-300">
                  Help Center
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-white/70 hover:text-white transition duration-300">
                  Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Follow Us */}
          <div className="space-y-4">
            <h3 className="text-gray-400 text-xs font-bold tracking-widest uppercase">
              Follow Us
            </h3>
            
            <div className="flex items-center gap-3 pt-2">
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 text-white flex items-center justify-center transition duration-300 shadow-sm"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M9 8H7v3h2v9h3v-9h3.6l.4-3h-4V6.5c0-.8.2-1 1-1h3V2h-4c-3.3 0-5 1.7-5 5V8z"/>
                </svg>
              </a>

              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 text-white flex items-center justify-center transition duration-300 shadow-sm"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>

              <a 
                href="https://youtube.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 text-white flex items-center justify-center transition duration-300 shadow-sm"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M23.5 6.2c-.3-1.1-1.2-2-2.3-2.3C19.2 3.5 12 3.5 12 3.5s-7.2 0-9.2.4c-1.1.3-2 1.2-2.3 2.3C0 8.2 0 12 0 12s0 3.8.4 5.8c.3 1.1 1.2 2 2.3 2.3 2 .4 9.2.4 9.2.4s7.2 0 9.2-.4c1.1-.3 2-1.2 2.3-2.3.4-2 .4-5.8.4-5.8s0-3.8-.4-5.8zm-14 9.3V8.5l6.4 3.5-6.4 3.5z"/>
                </svg>
              </a>
            </div>
          </div>

        </div>

        {/* 3. BOTTOM FOOTER BAR */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/55">
          
          <div>
            © 2026 Wayal Wayanad. All Rights Reserved.
          </div>

          <div className="flex items-center gap-6">
            <Link to="/contact" className="hover:text-white transition">Privacy</Link>
            <Link to="/contact" className="hover:text-white transition">Terms & condition</Link>
          </div>

        </div>

      </div>
    </footer>
  );
}