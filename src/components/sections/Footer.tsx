import { SITE_CONFIG } from '../../config/siteConfig';

export function Footer() {
  const handleScroll = (href: string) => {
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="w-full bg-[#0C0C0C] border-t border-white/10 px-5 sm:px-8 md:px-10 py-10 sm:py-12">
      <div className="max-w-[1440px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleScroll('#home');
          }}
          className="text-lg sm:text-xl font-black uppercase tracking-tight text-white whitespace-nowrap shrink-0"
        >
          Ad<span className="text-[#FFB400]">spark</span>studio
        </a>

        {/* Quick Links */}
        <nav aria-label="Footer navigation" className="flex items-center gap-7 sm:gap-9">
          {SITE_CONFIG.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleScroll(link.href);
              }}
              className="uppercase text-xs sm:text-sm font-medium tracking-wider text-[#D7E2EA] hover:opacity-70 transition-opacity duration-200 whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Copyright */}
        <p className="text-xs sm:text-sm font-light text-[#D7E2EA]/60 whitespace-nowrap">
          {SITE_CONFIG.brand.copyright}
        </p>
      </div>
    </footer>
  );
}
