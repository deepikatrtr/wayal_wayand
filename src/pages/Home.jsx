import Hero from "../components/Hero";
import AboutPreview from "../components/AboutPreview";
import Features from "../components/Features";
import Amenities from "../components/Amenities";
import VillaShowcase from "../components/VillaShowcase";
import Testimonials from "../components/Testimonials";
import Articles from "../components/Articles";
import FAQ from "../components/FAQ";
import Footer from "../components/Footer";
import StatsSection from "../components/StatsSection";

export default function Home() {
  return (
    <main className="bg-[#083b35]">

      {/* HERO */}
      <Hero />

      {/* WHITE CONTENT WRAPPER */}

      <div className="bg-[#f7f4ef]">

        <StatsSection />
        
        <AboutPreview />

        <Features />

        <Amenities />

        <VillaShowcase />

        <Testimonials />

        <Articles />

        <FAQ />

      </div>

      <Footer />

    </main>
  );
}