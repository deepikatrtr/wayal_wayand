import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, CheckCircle, ChevronDown } from "lucide-react";
import Footer from "../components/Footer";

// Assets imports
import heroImg from "../assets/view_from_veranda.jpg";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email) return;
    setShowSuccess(true);
  };

  return (
    <div className="bg-[#fdfbf8] text-[#163b34] overflow-hidden min-h-screen">

      {/* 1. HERO BANNER — full bleed, no padding, no margin, no rounding */}
      <section className="relative h-[500px] w-full flex items-end justify-center text-center overflow-hidden">
        <img
          src={heroImg}
          alt="Contact Us Banner"
          className="absolute inset-0 w-full h-full object-cover brightness-[0.5]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/30 to-black/65" />

        <div className="relative z-20 w-full pb-14 space-y-3">
          <p className="text-[#a3c4a0] text-[10px] md:text-xs uppercase tracking-[0.35em] font-bold">
            Enjoy your time in our Farm Resort with pleasure.
          </p>
          <h1
            className="text-white text-5xl md:text-7xl font-light uppercase tracking-wider"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Our Contacts
          </h1>
          <div className="text-white/55 text-xs font-sans tracking-widest uppercase pt-2">
            <Link to="/" className="hover:underline">Home</Link> • Pages • <span className="text-white">Contacts</span>
          </div>
        </div>
      </section>

      {/* 2. THREE CONTACT CARDS ROW */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-24">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Card 1: Our Location */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -6 }}
            className="bg-[#183c2a] border border-white/10 p-8 rounded-[24px] shadow-[0_8px_30px_rgba(0,0,0,0.08)] text-left flex flex-col justify-between min-h-[220px] hover:border-white/20 hover:shadow-[0_15px_35px_rgba(24,60,42,0.15)] transition-all duration-300"
          >
            <div className="space-y-4">
              <div className="w-10 h-10 rounded-xl bg-white/10 text-white flex items-center justify-center shadow-sm">
                <MapPin size={18} />
              </div>
              <h3 className="font-serif font-bold text-lg text-white">Our Location</h3>
              <p className="text-white/70 text-xs leading-relaxed">Find us nestled in the peaceful greenery of Panamaram, central Wayanad.</p>
            </div>
            <div className="pt-4 text-white/90 text-[11px] font-bold uppercase tracking-[0.15em] border-t border-white/10 mt-4">
              Wayal, Panamaram, Wayanad, Kerala
            </div>
          </motion.div>

          {/* Card 2: Our Phone */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -6 }}
            transition={{ delay: 0.05 }}
            className="bg-[#183c2a] border border-white/10 p-8 rounded-[24px] shadow-[0_8px_30px_rgba(0,0,0,0.08)] text-left flex flex-col justify-between min-h-[220px] hover:border-white/20 hover:shadow-[0_15px_35px_rgba(24,60,42,0.15)] transition-all duration-300"
          >
            <div className="space-y-4">
              <div className="w-10 h-10 rounded-xl bg-white/10 text-white flex items-center justify-center shadow-sm">
                <Phone size={18} />
              </div>
              <h3 className="font-serif font-bold text-lg text-white">Our Phone</h3>
              <p className="text-white/70 text-xs leading-relaxed">Call or WhatsApp us for instant reservation help, rates, and updates.</p>
            </div>
            <div className="pt-4 text-white/90 text-[11px] font-bold uppercase tracking-[0.15em] border-t border-white/10 mt-4">
              +91 98765 43210 / +91 98765 43211
            </div>
          </motion.div>

          {/* Card 3: Our Mail */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -6 }}
            transition={{ delay: 0.1 }}
            className="bg-[#183c2a] border border-white/10 p-8 rounded-[24px] shadow-[0_8px_30px_rgba(0,0,0,0.08)] text-left flex flex-col justify-between min-h-[220px] hover:border-white/20 hover:shadow-[0_15px_35px_rgba(24,60,42,0.15)] transition-all duration-300"
          >
            <div className="space-y-4">
              <div className="w-10 h-10 rounded-xl bg-white/10 text-white flex items-center justify-center shadow-sm">
                <Mail size={18} />
              </div>
              <h3 className="font-serif font-bold text-lg text-white">Our Mail</h3>
              <p className="text-white/70 text-xs leading-relaxed">Send us an email and our team will get back to you within 24 hours.</p>
            </div>
            <div className="pt-4 text-white/90 text-[11px] font-bold uppercase tracking-[0.15em] border-t border-white/10 mt-4">
              wayalwayanad@gmail.com
            </div>
          </motion.div>

        </div>

      </section>

      {/* 3. GET IN TOUCH FORM & MAP SPLIT SECTION */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 pb-28">
        <div className="grid lg:grid-cols-2 gap-12 items-stretch">
          
          {/* Left: Contact Form Card */}
          <motion.div 
            initial={{ opacity: 0, x: -45 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-[#183c2a] border border-white/10 rounded-3xl p-6 md:p-8 shadow-[0_10px_35px_rgba(0,0,0,0.08)] text-left space-y-6 flex flex-col justify-between"
          >
            <div className="space-y-2">
              <h3 
                className="text-white text-2xl font-bold font-serif"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Get In Touch
              </h3>
              <p className="text-white/70 text-xs">Fill out the form below and we will get back to you shortly.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 pt-4">
              
              <div className="grid md:grid-cols-2 gap-4">
                
                {/* Your Name */}
                <div className="space-y-1.5">
                  <label className="block text-white/90 text-xs font-bold uppercase tracking-wide">Your Name *</label>
                  <input 
                    type="text"
                    required
                    placeholder="Enter Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-white/10 border border-white/15 text-white placeholder:text-white/35 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-white/40 transition"
                  />
                </div>

                {/* Email Address */}
                <div className="space-y-1.5">
                  <label className="block text-white/90 text-xs font-bold uppercase tracking-wide">Email Address *</label>
                  <input 
                    type="email"
                    required
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white/10 border border-white/15 text-white placeholder:text-white/35 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-white/40 transition"
                  />
                </div>

              </div>

              {/* Message */}
              <div className="space-y-1.5">
                <label className="block text-white/90 text-xs font-bold uppercase tracking-wide">Your Message</label>
                <textarea 
                  rows={5}
                  placeholder="Enter your message details here..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-white/10 border border-white/15 text-white placeholder:text-white/35 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-white/40 transition"
                />
              </div>

              {/* Submit Button styled in white bg */}
              <button 
                type="submit"
                className="bg-white hover:bg-[#a3c4a0] text-[#163b34] py-3.5 px-8 rounded-xl font-bold uppercase tracking-widest text-xs transition duration-300 shadow-md flex items-center justify-center gap-2 cursor-pointer mt-4"
              >
                Send Message
              </button>

            </form>
          </motion.div>

          {/* Right: Custom Stylized Map Card */}
          <motion.div 
            initial={{ opacity: 0, x: 45 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden border border-gray-200 bg-[#e8efe9] h-[350px] lg:h-auto min-h-[350px]"
          >
            {/* Abstract Road patterns */}
            <div className="absolute inset-0 opacity-[0.28] pointer-events-none">
              <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                <line x1="0" y1="80" x2="100%" y2="80" stroke="#163b34" strokeWidth="6" />
                <line x1="35%" y1="0" x2="35%" y2="100%" stroke="#163b34" strokeWidth="6" />
                <line x1="80%" y1="0" x2="80%" y2="100%" stroke="#163b34" strokeWidth="4" />
                <line x1="0" y1="250" x2="100%" y2="150" stroke="#163b34" strokeWidth="3" />
              </svg>
            </div>

            {/* Greenery / forest patches block */}
            <div className="absolute top-8 left-12 w-40 h-24 rounded-full bg-[#183c2a]/10 blur-md pointer-events-none" />
            <div className="absolute bottom-12 right-16 w-56 h-28 rounded-full bg-[#183c2a]/15 blur-lg pointer-events-none" />

            {/* Bouncing Pin Icon */}
            <div className="absolute top-1/2 left-[35%] transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1.5 z-10">
              <motion.div 
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                className="w-11 h-11 rounded-full bg-[#183c2a] text-white flex items-center justify-center shadow-lg border border-white/20"
              >
                <MapPin size={20} />
              </motion.div>
              <span className="bg-white/95 backdrop-blur-sm text-gray-800 text-[10px] font-bold uppercase tracking-wider py-1 px-3 rounded-md shadow-sm border border-gray-100">
                Wayal Wayanad Farm Resort
              </span>
            </div>

            {/* Map road tags */}
            <div className="absolute top-[48%] left-[12%] text-gray-400 text-[9px] font-bold tracking-widest uppercase transform -rotate-90 pointer-events-none">
              Panamaram Road
            </div>
            <div className="absolute bottom-[35%] right-[12%] text-gray-400 text-[9px] font-bold tracking-widest uppercase pointer-events-none">
              To Kuruva Island (16 km)
            </div>
          </motion.div>

        </div>
      </section>

      {/* Success Submission confirmation overlay */}
      <AnimatePresence>
        {showSuccess && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-[32px] p-8 max-w-sm w-full text-center space-y-6 shadow-2xl border border-gray-150"
            >
              <div className="w-16 h-16 rounded-full bg-[#183c2a]/10 text-[#183c2a] flex items-center justify-center mx-auto">
                <CheckCircle size={32} className="stroke-[2.5]" />
              </div>

              <div className="space-y-2">
                <h4 className="font-serif text-[#163b34] text-2xl font-bold">Message Sent!</h4>
                <p className="text-gray-500 text-sm leading-relaxed">
                  Thank you, <span className="font-bold text-[#163b34]">{name}</span>! We have received your message. Our team will review your inquiry and respond to <span className="font-bold text-[#163b34]">{email}</span> within 24 hours.
                </p>
              </div>

              <button 
                onClick={() => {
                  setShowSuccess(false);
                  setName("");
                  setEmail("");
                  setMessage("");
                }}
                className="w-full bg-[#183c2a] text-white py-3 rounded-full font-bold uppercase tracking-wider text-xs shadow-md hover:scale-[1.02] transition"
              >
                Close Window
              </button>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <Footer />

    </div>
  );
}