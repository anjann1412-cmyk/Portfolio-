import type { ReactNode } from 'react';
import { SITE_CONFIG } from '../../config/siteConfig';

interface ContactButtonProps {
  label?: string;
  href?: string;
  className?: string;
  children?: ReactNode;
}

export function ContactButton({
  label = SITE_CONFIG.contact.ctaLabel,
  href = SITE_CONFIG.contact.whatsappPrefilledUrl,
  className = '',
  children,
}: ContactButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        background:
          'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
        boxShadow:
          '0px 4px 4px rgba(181,1,167,0.25), 4px 4px 12px #7721B1 inset',
        outline: '2px solid #FFFFFF',
        outlineOffset: '-3px',
      }}
      className={`inline-flex items-center justify-center rounded-full text-white font-medium uppercase tracking-widest whitespace-nowrap shrink-0 px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-[#FFB400] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C0C0C] ${className}`}
    >
      {children ?? label}
    </a>
  );
}
