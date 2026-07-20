import Hero from "../components/Hero";

import VillaShowcase from "../components/VillaShowcase";
import ContactMap from "../components/ContactMap";
import InstagramGrid from "../components/InstagramGrid";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main className="bg-[#083b35]">

      {/* HERO — original left-aligned design */}
      <Hero />

      {/* WHITE CONTENT WRAPPER */}
      <div className="bg-[#f7f4ef]">

        {/* About — "A Legendary Welcome, Every Time" */}


        {/* Cabins — "Blend Yourself With Nature" */}
        <VillaShowcase />

        {/* Testimonials — unchanged */}
        <Testimonials />

        {/* Map + Contact card */}
        <ContactMap />

        {/* Instagram grid */}
        <InstagramGrid />

      </div>

      <Footer />

    </main>
  );
}