"use client";

// Previous video hero kept in ./HeroSection; swap the import back to restore it.
import Hero from './HeroImageSection';
import About from './AboutSection';
import TrustedBy from './TrustBy';
import Services from './ServicesSection';
import WhyChoose from './WhyChooseSection';
import Process from './ProcessSection';
import Panoroma from './PanoromaSection';
import Philosophy from './PhilosophySection';
import ProjectsSection from './ProjectsSection';
import DesignInspiration from './DesignInspirationSection';
import TestimonialsSection from './TestimonialSection';
import Faq from './FaqSection';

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
        <WhyChoose />
        <Process />
        <Philosophy />
        <Panoroma
          src="/Panorama.jpeg"
          title="Walk Through the Home Theatre"
          description="A full 360° look at the space every finish, every angle."
        />
        <ProjectsSection />
        <DesignInspiration />
        <TestimonialsSection />
        <Faq />
      </main>
    </>
  );
};

export default HomePage;