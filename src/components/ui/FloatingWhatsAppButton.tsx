import { SITE_CONFIG } from '../../config/siteConfig';

export function FloatingWhatsAppButton() {
  return (
    <a
      href={SITE_CONFIG.contact.whatsappPrefilledUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Adsparkstudio on WhatsApp"
      className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 group flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_rgba(37,211,102,0.38)] transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C0C0C]"
    >
      {/* Subtle Pulse Ring */}
      <span
        aria-hidden="true"
        className="whatsapp-pulse-ring absolute inset-0 rounded-full bg-[#25D366] -z-10 pointer-events-none"
      />

      {/* Crisp WhatsApp Mark */}
      <svg
        viewBox="0 0 32 32"
        className="w-7 h-7 fill-current"
        aria-hidden="true"
      >
        <path d="M16.004 3.2c-7.058 0-12.8 5.742-12.8 12.8 0 2.256.589 4.458 1.707 6.398L3.2 28.8l6.588-1.682a12.746 12.746 0 0 0 6.216 1.602h.005c7.057 0 12.8-5.742 12.8-12.8 0-3.419-1.331-6.633-3.75-9.051A12.716 12.716 0 0 0 16.004 3.2Zm7.47 18.215c-.315.887-1.835 1.695-2.55 1.802-.651.097-1.475.138-2.381-.15-.549-.174-1.253-.407-2.155-.796-3.792-1.637-6.269-5.453-6.458-5.706-.19-.253-1.544-2.056-1.544-3.922 0-1.866.976-2.783 1.323-3.162.347-.379.757-.474 1.009-.474.253 0 .505.002.726.013.233.012.545-.088.853.652.316.759 1.073 2.625 1.168 2.815.095.19.158.411.031.664-.126.253-.189.41-.379.631-.189.222-.398.495-.568.664-.189.189-.387.394-.166.774.221.379.983 1.622 2.111 2.628 1.45 1.293 2.673 1.694 3.052 1.883.379.19.6.158.821-.095.221-.252.947-1.106 1.2-1.485.252-.379.505-.316.852-.19.348.127 2.21 1.043 2.589 1.232.379.19.632.285.726.443.095.158.095.916-.22 1.802Z" />
      </svg>
    </a>
  );
}
