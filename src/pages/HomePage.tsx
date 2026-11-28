import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Preloader } from '../components/Preloader';
import { SmoothScroll } from '../components/SmoothScroll';
import { HeroSection } from '../sections/HeroSection';
import { AboutSection } from '../sections/AboutSection';
import { ProjectsSection } from '../sections/ProjectsSection';
import { FeaturesSection } from '../sections/FeaturesSection';
import { ServicesSection } from '../sections/ServicesSection';
import { ProcessSection } from '../sections/ProcessSection';
import { PartnersSection } from '../sections/PartnersSection';
import { CtaSection } from '../sections/CtaSection';
import { Footer } from '../components/Footer';

export function HomePage() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const timer = window.setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 150);
      return () => window.clearTimeout(timer);
    }
  }, [hash]);

  return (
    <div style={{ width: '100%', backgroundColor: '#ffffff', position: 'relative' }}>
      <SmoothScroll intensity={20} />
      <Preloader />
      <main>
        <HeroSection isStartupHero />
        <AboutSection />
        <ProjectsSection />
        <FeaturesSection />
        <ServicesSection />
        <ProcessSection />
        <PartnersSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}
