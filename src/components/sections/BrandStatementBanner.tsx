import { SITE_CONFIG } from '../../config/siteConfig';
import { FadeIn } from '../ui/FadeIn';

export function BrandStatementBanner() {
  return (
    <section
      aria-label="Brand statement"
      className="relative w-full bg-[#0C0C0C] px-5 sm:px-8 md:px-10 py-14 sm:py-20 md:py-24 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto border-y border-white/10 py-10 sm:py-14 md:py-16 text-center relative">
        {/* Subtle ambient accent radiance behind the statement */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-1/4 top-1/2 -translate-y-1/2 h-24 rounded-full bg-[#FFB400]/15 blur-3xl"
        />

        <FadeIn y={28} duration={0.75}>
          <p
            style={{
              fontSize: 'clamp(1.75rem, 5.4vw, 4.75rem)',
              textShadow:
                '0 0 32px rgba(255, 180, 0, 0.38), 0 0 68px rgba(255, 180, 0, 0.16)',
            }}
            className="relative z-10 font-black uppercase tracking-tight leading-[1.05] text-[#FFB400] text-balance"
          >
            {SITE_CONFIG.brand.statement}
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
