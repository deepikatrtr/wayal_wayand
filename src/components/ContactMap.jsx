import { motion } from "framer-motion";
import { Phone, Mail, MapPin } from "lucide-react";

export default function ContactMap() {
  return (
    <section className="bg-[#fdfbf8] py-0 overflow-hidden">
      <div className="relative w-full h-[420px] md:h-[500px]">

        {/* Full-width map iframe */}
        <iframe
          title="Wayal Wayanad Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3905.1693869226143!2d76.01688731479396!3d11.684370791768068!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba64b64a1b28b89%3A0x3d66b5b3f3cde0e6!2sPanamaram%2C%20Kerala%20670721!5e0!3m2!1sen!2sin!4v1720000000000!5m2!1sen!2sin"
          className="w-full h-full grayscale contrast-[1.05] opacity-80"
          style={{ border: 0, filter: "sepia(20%) saturate(80%) brightness(95%)" }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />

        {/* Dark overlay for style */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#0f2d21]/90 pointer-events-none" />

        {/* Contact card — right side */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="absolute right-6 md:right-16 top-1/2 -translate-y-1/2 bg-[#183c2a] text-white rounded-[24px] p-8 md:p-10 w-[300px] md:w-[360px] shadow-2xl"
        >
          <h3
            className="text-white text-2xl md:text-3xl font-light mb-6 uppercase tracking-widest"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Contact Us
          </h3>

          <div className="space-y-5">
            <a
              href="tel:+919562345678"
              className="flex items-center gap-4 group"
            >
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition">
                <Phone size={16} className="text-[#a3c4a0]" />
              </div>
              <div>
                <p className="text-white/40 text-[9px] uppercase tracking-widest">Phone</p>
                <p className="text-white font-medium text-sm">+91 956 234 5678</p>
              </div>
            </a>

            <a
              href="mailto:info@wayalwayanad.com"
              className="flex items-center gap-4 group"
            >
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition">
                <Mail size={16} className="text-[#a3c4a0]" />
              </div>
              <div>
                <p className="text-white/40 text-[9px] uppercase tracking-widest">Email</p>
                <p className="text-white font-medium text-sm">info@wayalwayanad.com</p>
              </div>
            </a>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                <MapPin size={16} className="text-[#a3c4a0]" />
              </div>
              <div>
                <p className="text-white/40 text-[9px] uppercase tracking-widest">Address</p>
                <p className="text-white font-medium text-sm leading-relaxed">Panamaram, Wayanad<br />Kerala — 670 721</p>
              </div>
            </div>
          </div>

          <a
            href="/contact"
            className="mt-8 block text-center border border-white/30 hover:bg-white/10 text-white text-[10px] font-bold uppercase tracking-widest py-3 rounded-lg transition duration-300"
          >
            Get Directions →
          </a>
        </motion.div>

      </div>
    </section>
  );
}
