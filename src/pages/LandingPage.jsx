import Navbar from "../components/landing/Navbar";
import Hero from "../components/landing/Hero";
import Features from "../components/landing/Features";
import About from "../components/landing/About";
import Feedback from "../components/landing/Feedback";
import Contact from "../components/landing/Contact";
import Footer from "../components/landing/Footer";

import background from "../assets/Hero-images/background.jpg";

export default function LandingPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-white font-sans">
      {/* Navbar and Hero Background */}
      <div className="relative">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${background})`,
          }}
        />

        {/* Dark Blue Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#082050]/40 via-[#082050]/55 to-[#0953CB]/40" />

        {/* Dark Bottom Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#082050]/40 via-[#082050]/65 to-[#0953CB]/40" />

        {/* Navbar and Hero Content */}
        <div className="relative z-10">
          <Navbar />
          <Hero />
        </div>
      </div>

      <Features />

      <About />
      <Feedback />

      <Contact />

      <Footer />
    </main>
  );
}
