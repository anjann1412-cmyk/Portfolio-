import { SITE_CONFIG } from '../../config/siteConfig';
import { FadeIn } from '../ui/FadeIn';

export function ServicesSection() {
  return (
    <section
      id="services"
      className="relative w-full bg-[#FFFFFF] text-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-28 sm:pb-36 md:pb-44"
    >
      <div className="max-w-5xl mx-auto">
        <FadeIn y={30}>
          <h2
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
            className="text-[#0C0C0C] font-black uppercase text-center leading-none tracking-tight mb-16 sm:mb-20 md:mb-28"
          >
            {SITE_CONFIG.services.heading}
          </h2>
        </FadeIn>

        <div className="flex flex-col">
          {SITE_CONFIG.services.items.map((service, index) => (
            <FadeIn key={service.number} delay={index * 0.1} y={28}>
              <div
                style={{
                  borderTop: '1px solid rgba(12, 12, 12, 0.15)',
                  borderBottom:
                    index === SITE_CONFIG.services.items.length - 1
                      ? '1px solid rgba(12, 12, 12, 0.15)'
                      : 'none',
                }}
                className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-10 md:gap-14 py-8 sm:py-10 md:py-12 group"
              >
                {/* Huge Left Service Number */}
                <span
                  style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
                  className="font-black leading-none text-[#0C0C0C] tabular-nums shrink-0 sm:w-[140px] md:w-[190px] transition-colors duration-200 group-hover:text-[#FFB400]"
                >
                  {service.number}
                </span>

                {/* Right Stacked Name + Description */}
                <div className="flex flex-col gap-2 sm:gap-3">
                  <h3
                    style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                    className="font-medium uppercase tracking-wide text-[#0C0C0C] leading-tight"
                  >
                    {service.name}
                  </h3>
                  <p
                    style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}
                    className="font-light leading-relaxed max-w-2xl text-[#0C0C0C]/60"
                  >
                    {service.description}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
