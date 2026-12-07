import { useEffect, useRef, useState } from 'react';
import { SITE_CONFIG } from '../../config/siteConfig';
import { SafeImage } from '../ui/SafeImage';

export function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollOffset, setScrollOffset] = useState(0);

  const row1Base = SITE_CONFIG.marqueeThumbnails.slice(0, 11);
  const row2Base = SITE_CONFIG.marqueeThumbnails.slice(11, 21);

  const row1Items = [...row1Base, ...row1Base, ...row1Base];
  const row2Items = [...row2Base, ...row2Base, ...row2Base];

  useEffect(() => {
    let rafId = 0;

    const updateOffset = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const sectionTop = rect.top + window.scrollY;
      const nextOffset = (window.scrollY - sectionTop + window.innerHeight) * 0.3;
      setScrollOffset(nextOffset);
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        updateOffset();
        rafId = 0;
      });
    };

    updateOffset();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const row1Shift = scrollOffset - 200;
  const row2Shift = -(scrollOffset - 200);

  return (
    <section
      ref={sectionRef}
      aria-label="UGC Ad Showcase Gallery"
      className="w-full bg-[#0C0C0C] pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden"
    >
      <div className="flex flex-col gap-3">
        {/* Row 1: 11 tiles tripled, moves RIGHT on scroll */}
        <div
          style={{
            transform: `translate3d(${row1Shift - 1800}px, 0, 0)`,
            willChange: 'transform',
          }}
          className="flex flex-nowrap gap-3"
        >
          {row1Items.map((tile, idx) => (
            <div
              key={`r1-${tile.id}-${idx}`}
              className="w-[420px] h-[270px] shrink-0 rounded-2xl overflow-hidden bg-[#141518] relative group"
            >
              <SafeImage
                src={tile.imageUrl}
                alt={tile.alt}
                loading="lazy"
                fallbackLabel={tile.campaign}
                style={{ objectPosition: tile.objectPosition || 'center center' }}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          ))}
        </div>

        {/* Row 2: 10 tiles tripled, moves LEFT on scroll */}
        <div
          style={{
            transform: `translate3d(${row2Shift - 900}px, 0, 0)`,
            willChange: 'transform',
          }}
          className="flex flex-nowrap gap-3"
        >
          {row2Items.map((tile, idx) => (
            <div
              key={`r2-${tile.id}-${idx}`}
              className="w-[420px] h-[270px] shrink-0 rounded-2xl overflow-hidden bg-[#141518] relative group"
            >
              <SafeImage
                src={tile.imageUrl}
                alt={tile.alt}
                loading="lazy"
                fallbackLabel={tile.campaign}
                style={{ objectPosition: tile.objectPosition || 'center center' }}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
