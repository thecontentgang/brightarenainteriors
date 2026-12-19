"use client";

// Previous video hero kept in ./HeroSection; swap the import back to restore it.
import Hero from './HeroImageSection';
import About from './AboutSection';
import TrustedBy from './TrustBy';
import Services from './ServicesSection';
import WhyChoose from './WhyChooseSection';
import Process from './ProcessSection';
// Panorama section hidden for now; restore the import and <Panoroma /> block to bring it back.
// import Panoroma from './PanoromaSection';
// Philosophy section hidden for now; restore the import and <Philosophy /> to bring it back.
// import Philosophy from './PhilosophySection';
import ProjectsSection from './ProjectsSection';
import DesignInspiration from './DesignInspirationSection';
import TestimonialsSection from './TestimonialSection';
import LocalExpertise from './LocalExpertiseSection';
import Faq from './FaqSection';

const HomePage = () => {
  return (
    <>
      <main id="main-content" className="bg-[#FAF9F6] overflow-x-clip antialiased">
        
      
        

        {/* ── PRIORITY SECTIONS ── */}
        {/* Hero pins inside this wrapper while About rises over it; both release together */}
        <div className="relative">
          <Hero />
          <About />
        </div>
        <TrustedBy />

        {/* ── BELOW-THE-FOLD SECTIONS ── */}
        <Services />
        <WhyChoose />
        <Process />
        {/* <Philosophy /> */}
        {/* <Panoroma
          src="/Panorama.jpeg"
          title="Walk Through the Home Theatre"
          description="A full 360° look at the space every finish, every angle."
        /> */}
        <ProjectsSection />
        <DesignInspiration />
        <TestimonialsSection />
        <LocalExpertise />
        <Faq />
      </main>
    </>
  );
};

export default HomePage;