import { motion } from 'motion/react';
import { Megaphone, Play, Sparkles, Zap } from 'lucide-react';
import { SITE_CONFIG } from '../../config/siteConfig';
import { AnimatedText } from '../ui/AnimatedText';
import { ContactButton } from '../ui/ContactButton';
import { FadeIn } from '../ui/FadeIn';

const CORNER_ICONS = [
  {
    id: 'sparkles',
    Icon: Sparkles,
    position: 'top-8 left-4 sm:top-14 sm:left-10 md:top-20 md:left-14',
    x: -80,
    delay: 0.1,
    floatY: [-10, 10, -10],
    floatDuration: 5.5,
    gradient:
      'radial-gradient(circle at 30% 30%, rgba(255,180,0,0.34), rgba(182,0,168,0.16) 55%, rgba(12,12,12,0.1) 100%)',
    iconColor: 'text-[#FFB400]',
  },
  {
    id: 'play',
    Icon: Play,
    position: 'top-8 right-4 sm:top-14 sm:right-10 md:top-20 md:right-14',
    x: 80,
    delay: 0.15,
    floatY: [10, -10, 10],
    floatDuration: 6.2,
    gradient:
      'radial-gradient(circle at 30% 30%, rgba(187,204,215,0.28), rgba(118,33,176,0.2) 55%, rgba(12,12,12,0.1) 100%)',
    iconColor: 'text-[#D7E2EA]',
  },
  {
    id: 'zap',
    Icon: Zap,
    position: 'bottom-8 left-4 sm:bottom-14 sm:left-10 md:bottom-20 md:left-14',
    x: -80,
    delay: 0.2,
    floatY: [-12, 8, -12],
    floatDuration: 5.8,
    gradient:
      'radial-gradient(circle at 30% 30%, rgba(255,180,0,0.32), rgba(190,76,0,0.18) 55%, rgba(12,12,12,0.1) 100%)',
    iconColor: 'text-[#FFB400]',
  },
  {
    id: 'megaphone',
    Icon: Megaphone,
    position: 'bottom-8 right-4 sm:bottom-14 sm:right-10 md:bottom-20 md:right-14',
    x: 80,
    delay: 0.3,
    floatY: [8, -12, 8],
    floatDuration: 6.6,
    gradient:
      'radial-gradient(circle at 30% 30%, rgba(182,0,168,0.28), rgba(187,204,215,0.16) 55%, rgba(12,12,12,0.1) 100%)',
    iconColor: 'text-[#D7E2EA]',
  },
] as const;

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative min-h-screen w-full bg-[#0C0C0C] flex flex-col items-center justify-center px-5 sm:px-8 md:px-10 py-20 overflow-hidden"
    >
      {/* Four Decorative Glowing Corner Icons */}
      {CORNER_ICONS.map(({ id, Icon, position, x, delay, floatY, floatDuration, gradient, iconColor }) => (
        <div
          key={id}
          aria-hidden="true"
          className={`pointer-events-none absolute ${position} z-0 opacity-75 sm:opacity-90`}
        >
          <FadeIn x={x} y={0} delay={delay} duration={0.8}>
            <motion.div
              animate={{ y: [...floatY] }}
              transition={{
                duration: floatDuration,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{
                background: gradient,
                boxShadow: '0 0 60px rgba(255, 180, 0, 0.14)',
              }}
              className="w-[100px] h-[100px] md:w-[180px] md:h-[180px] rounded-full border border-white/15 backdrop-blur-sm flex items-center justify-center"
            >
              <Icon className={`w-10 h-10 md:w-16 md:h-16 stroke-[1.5] ${iconColor}`} />
            </motion.div>
          </FadeIn>
        </div>
      ))}

      {/* Main Centered Content */}
      <div className="relative z-10 w-full max-w-4xl mx-auto flex flex-col items-center">
        {/* Heading + Animated Scroll Paragraph */}
        <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <FadeIn y={30}>
            <h2
              style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
              className="hero-heading font-black uppercase text-center leading-none tracking-tight"
            >
              {SITE_CONFIG.about.heading}
            </h2>
          </FadeIn>

          <AnimatedText
            text={SITE_CONFIG.about.paragraph}
            style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
            className="text-[#D7E2EA] font-medium text-center max-w-[560px] leading-relaxed"
          />
        </div>

        {/* Editable Stats Row (Clean Editorial Numerals, Zero Pills) */}
        <FadeIn delay={0.15} y={20} className="mt-10 sm:mt-12">
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 sm:gap-x-12 text-center">
            {SITE_CONFIG.about.stats.map((stat, idx) => (
              <div key={stat.label} className="flex items-center gap-8 sm:gap-12">
                <div className="flex flex-col items-center">
                  <span className="text-2xl sm:text-3xl md:text-4xl font-black text-[#FFB400] tabular-nums leading-none">
                    {stat.value}
                  </span>
                  <span className="mt-1.5 text-xs sm:text-sm font-normal uppercase tracking-widest text-[#D7E2EA]/75">
                    {stat.label}
                  </span>
                </div>
                {idx < SITE_CONFIG.about.stats.length - 1 && (
                  <span aria-hidden="true" className="hidden sm:block h-8 w-px bg-white/15" />
                )}
              </div>
            ))}
          </div>
        </FadeIn>

        {/* ContactButton Below */}
        <div className="mt-16 sm:mt-20 md:mt-24">
          <FadeIn delay={0.2} y={24}>
            <ContactButton />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
