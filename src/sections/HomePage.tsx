"use client";

import Hero from './HeroSection';
import About from './AboutSection';
import TrustedBy from './TrustBy';
import Services from './ServicesSection';
import Panoroma from './PanoromaSection';
import Philosophy from './PhilosophySection';
import ProjectsSection from './ProjectsSection';
import TestimonialsSection from './TestimonialSection';

const HomePage = () => {
  return (
    <>
      <main id="main-content" className="bg-[#f7f4ee] overflow-x-hidden antialiased">
        
      
        

        {/* ── PRIORITY SECTIONS ── */}
        <Hero />
        <About />
        <TrustedBy />

        {/* ── BELOW-THE-FOLD SECTIONS ── */}
        <Services />
        <Philosophy />
        <Panoroma
          src="/Panorama.jpeg"
          title="Walk Through the Home Theatre"
          description="A full 360° look at the space every finish, every angle."
        />
        <ProjectsSection />
        <TestimonialsSection />
      </main>
    </>
  );
};

export default HomePage;