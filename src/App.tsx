import { SITE_CONFIG } from './config/siteConfig';
import { Navbar } from './components/sections/Navbar';
import { HeroSection } from './components/sections/HeroSection';
import { MarqueeSection } from './components/sections/MarqueeSection';
import { BrandStatementBanner } from './components/sections/BrandStatementBanner';
import { AboutSection } from './components/sections/AboutSection';
import { ServicesSection } from './components/sections/ServicesSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { ContactSection } from './components/sections/ContactSection';
import { Footer } from './components/sections/Footer';
import { FloatingWhatsAppButton } from './components/ui/FloatingWhatsAppButton';

// Re-export central config so all site content is easy to locate and customize
export { SITE_CONFIG };

export default function App() {
  return (
    <div
      style={{ overflowX: 'clip' }}
      className="min-h-screen w-full bg-[#0C0C0C] text-[#D7E2EA] selection:bg-[#FFB400] selection:text-[#0C0C0C]"
    >
      <Navbar />
      <main>
        <HeroSection />
        <MarqueeSection />
        <BrandStatementBanner />
        <AboutSection />
        <ServicesSection />
        <ProjectsSection />
        <BrandStatementBanner />
        <ContactSection />
      </main>
      <Footer />
      <FloatingWhatsAppButton />
    </div>
  );
}
