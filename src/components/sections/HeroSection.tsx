import { motion } from 'motion/react';
import { Film, Palette } from 'lucide-react';
import { SITE_CONFIG } from '../../config/siteConfig';
import { ContactButton } from '../ui/ContactButton';
import { FadeIn } from '../ui/FadeIn';
import { VideoSlider } from '../ui/VideoSlider';

export function HeroSection() {
  const heroVideos = SITE_CONFIG.workItems
    .filter((item) => item.type === 'video')
    .slice(0, 5);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-4rem)] sm:min-h-[calc(100vh-5rem)] w-full flex flex-col justify-between bg-[#0C0C0C] px-4 sm:px-8 md:px-10 pt-3 sm:pt-5 pb-8 sm:pb-10"
    >
      {/* Massive Brand Display Heading + Highlighted Brand Line + Dual Work Buttons */}
      <div className="w-full flex flex-col items-center">
        <div className="w-full overflow-hidden">
          <FadeIn delay={0.15} y={40}>
            <h1 className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-center text-[11vw] sm:text-[12vw] md:text-[13vw] lg:text-[14vw] select-none">
              {SITE_CONFIG.brand.name}
            </h1>
          </FadeIn>
        </div>

        {/* Highlighted Brand Tagline */}
        <FadeIn delay={0.25} y={20} className="mt-3 sm:mt-4">
          <p
            style={{
              fontSize: 'clamp(1.1rem, 2.8vw, 2.4rem)',
              textShadow:
                '0 0 24px rgba(255, 180, 0, 0.45), 0 0 56px rgba(255, 180, 0, 0.2)',
            }}
            className="text-[#FFB400] font-bold tracking-tight text-center leading-tight text-balance px-2"
          >
            {SITE_CONFIG.brand.statement}
          </p>
        </FadeIn>

        {/* Two Big Navigation Buttons: UGC Ads & Graphic Design */}
        <FadeIn delay={0.35} y={20} className="mt-5 sm:mt-6">
          <div className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-5">
            <motion.button
              type="button"
              onClick={() => scrollToSection('ugc-ads')}
              whileHover={{
                scale: 1.08,
                boxShadow:
                  '0 0 28px rgba(255, 180, 0, 0.58), 0 0 60px rgba(255, 180, 0, 0.25)',
              }}
              whileTap={{
                scale: 1.08,
                boxShadow:
                  '0 0 28px rgba(255, 180, 0, 0.58), 0 0 60px rgba(255, 180, 0, 0.25)',
              }}
              transition={{ type: 'spring', stiffness: 360, damping: 22 }}
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#FFB400] text-[#0C0C0C] font-bold uppercase tracking-wider px-7 py-3.5 sm:px-10 sm:py-4 text-sm sm:text-base whitespace-nowrap shrink-0 cursor-pointer border-2 border-[#FFB400] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <Film className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
              UGC Ads
            </motion.button>

            <motion.button
              type="button"
              onClick={() => scrollToSection('graphic-design')}
              whileHover={{
                scale: 1.08,
                boxShadow:
                  '0 0 28px rgba(255, 180, 0, 0.55), 0 0 60px rgba(255, 180, 0, 0.22)',
              }}
              whileTap={{
                scale: 1.08,
                boxShadow:
                  '0 0 28px rgba(255, 180, 0, 0.55), 0 0 60px rgba(255, 180, 0, 0.22)',
              }}
              transition={{ type: 'spring', stiffness: 360, damping: 22 }}
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#141518] text-white hover:text-[#FFB400] font-bold uppercase tracking-wider px-7 py-3.5 sm:px-10 sm:py-4 text-sm sm:text-base whitespace-nowrap shrink-0 cursor-pointer border-2 border-[#FFB400]/80 hover:border-[#FFB400] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB400]"
            >
              <Palette className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
              Graphic Design
            </motion.button>
          </div>
        </FadeIn>
      </div>

      {/* Center Swipeable 9:16 UGC Ad Video Slider (First 5 Videos) */}
      <div className="w-full my-6 sm:my-7 flex-1 flex items-center justify-center">
        <FadeIn delay={0.6} y={30} className="w-full">
          <VideoSlider videos={heroVideos} />
        </FadeIn>
      </div>

      {/* Bottom Bar: Tagline Bottom-Left & ContactButton Bottom-Right */}
      <div className="w-full max-w-[1440px] mx-auto flex items-end justify-between gap-4 pt-2">
        <FadeIn delay={0.35} y={20}>
          <p
            style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}
            className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[160px] sm:max-w-[220px] md:max-w-[260px]"
          >
            {SITE_CONFIG.brand.tagline}
          </p>
        </FadeIn>

        <FadeIn delay={0.5} y={20}>
          <ContactButton />
        </FadeIn>
      </div>
    </section>
  );
}
