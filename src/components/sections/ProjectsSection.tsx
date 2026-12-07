import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertTriangle,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  Film,
  Palette,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { SITE_CONFIG, type WorkItem } from '../../config/siteConfig';
import { FadeIn } from '../ui/FadeIn';
import { SafeImage } from '../ui/SafeImage';

/**
 * Computes responsive CSS Grid col-span / row-span classes for an editorial Bento grid
 * (4 columns on desktop, 2 columns on mobile) with mixed tall (9:16), featured (2x2),
 * and 1x1 tiles — packing cleanly with zero awkward holes across all filter counts.
 */
function getBentoTileClasses(index: number, total: number): string {
  // Small filtered sets (1 to 4 items)
  if (total === 1) {
    return 'col-span-2 row-span-2 lg:col-span-2 lg:row-span-2';
  }
  if (total === 2) {
    return 'col-span-1 row-span-2 lg:col-span-2 lg:row-span-2';
  }
  if (total === 3) {
    if (index === 0) return 'col-span-2 row-span-2 lg:col-span-2 lg:row-span-2';
    return 'col-span-1 row-span-2 lg:col-span-1 lg:row-span-2';
  }
  if (total === 4) {
    const fourMap = [
      'col-span-1 row-span-2 lg:col-span-1 lg:row-span-2', // Col 1 tall (9:16)
      'col-span-1 row-span-1 lg:col-span-2 lg:row-span-2', // Col 2-3 large (2x2)
      'col-span-1 row-span-1 lg:col-span-1 lg:row-span-1', // Col 4 top (1x1)
      'col-span-2 row-span-2 lg:col-span-1 lg:row-span-1', // Col 4 bottom (1x1)
    ];
    return fourMap[index];
  }

  // Exact 9-item composition (4-item block + 5-item tail = 16 cells)
  if (total === 9 && index >= 4) {
    const tail = index - 4;
    const fiveTail = [
      'col-span-1 row-span-2 lg:col-span-1 lg:row-span-2', // Tall 9:16
      'col-span-1 row-span-1 lg:col-span-1 lg:row-span-2', // Tall 9:16
      'col-span-1 row-span-1 lg:col-span-1 lg:row-span-2', // Tall 9:16
      'col-span-1 row-span-2 lg:col-span-1 lg:row-span-1', // 1x1
      'col-span-1 row-span-2 lg:col-span-1 lg:row-span-1', // 1x1
    ];
    return fiveTail[tail];
  }

  // Exact 5-item tail for counts like 15 or 25 (e.g., 20 + 5 = full rectangle)
  if (total % 10 === 5 && index >= total - 5) {
    const tail = index - (total - 5);
    const fiveTail = [
      'col-span-1 row-span-2 lg:col-span-1 lg:row-span-2', // Tall 9:16
      'col-span-1 row-span-1 lg:col-span-1 lg:row-span-2', // Tall 9:16
      'col-span-1 row-span-1 lg:col-span-1 lg:row-span-2', // Tall 9:16
      'col-span-1 row-span-2 lg:col-span-1 lg:row-span-1', // 1x1
      'col-span-1 row-span-2 lg:col-span-1 lg:row-span-1', // 1x1
    ];
    return fiveTail[tail];
  }

  // Signature 10-item repeating Bento cycle (16 cells = 4x4 grid, 0 gaps)
  const pos = index % 10;
  const tenCycle = [
    'col-span-1 row-span-2 lg:col-span-1 lg:row-span-2', // 0: Col 1 tall (9:16)
    'col-span-1 row-span-1 lg:col-span-2 lg:row-span-2', // 1: Col 2-3 large featured (2x2)
    'col-span-1 row-span-1 lg:col-span-1 lg:row-span-1', // 2: Col 4 top (1x1)
    'col-span-1 row-span-1 lg:col-span-1 lg:row-span-1', // 3: Col 4 bottom (1x1)
    'col-span-1 row-span-1 lg:col-span-1 lg:row-span-1', // 4: Row 3 Col 1 (1x1 tile)
    'col-span-2 row-span-2 lg:col-span-1 lg:row-span-1', // 5: Row 3 Col 2 (1x1 tile; 2x2 mobile)
    'col-span-1 row-span-2 lg:col-span-1 lg:row-span-2', // 6: Row 3-4 Col 3 tall (9:16)
    'col-span-1 row-span-1 lg:col-span-1 lg:row-span-2', // 7: Row 3-4 Col 4 tall (9:16)
    'col-span-1 row-span-1 lg:col-span-1 lg:row-span-1', // 8: Row 4 Col 1 (1x1 tile)
    'col-span-2 row-span-2 lg:col-span-1 lg:row-span-1', // 9: Row 4 Col 2 (1x1 tile)
  ];
  return tenCycle[pos];
}

/* ============================================================================
 * BENTO VIDEO CARD (Autoplays muted on hover on desktop, or in-view on mobile)
 * ============================================================================ */
interface BentoVideoCardProps {
  item: WorkItem;
  index: number;
  spanClass: string;
  onSelect: (item: WorkItem) => void;
}

function BentoVideoCard({ item, index, spanClass, onSelect }: BentoVideoCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlayingPreview, setIsPlayingPreview] = useState(false);
  const [hasError, setHasError] = useState(false);

  // Mobile / touch devices: autoplay muted when card scrolls into view
  useEffect(() => {
    const node = cardRef.current;
    const videoEl = videoRef.current;
    if (!node || !videoEl || hasError) return;

    const isTouchOrMobile =
      window.matchMedia('(hover: none)').matches || window.innerWidth < 768;
    if (!isTouchOrMobile) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry || !videoRef.current) return;
        if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
          videoRef.current.muted = true;
          videoRef.current
            .play()
            .then(() => setIsPlayingPreview(true))
            .catch(() => {});
        } else {
          videoRef.current.pause();
          setIsPlayingPreview(false);
        }
      },
      { threshold: [0.25, 0.6] }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [hasError]);

  const handleMouseEnter = () => {
    const videoEl = videoRef.current;
    if (!videoEl || hasError) return;
    videoEl.muted = true;
    videoEl
      .play()
      .then(() => setIsPlayingPreview(true))
      .catch(() => {});
  };

  const handleMouseLeave = () => {
    const videoEl = videoRef.current;
    if (!videoEl) return;
    videoEl.pause();
    setIsPlayingPreview(false);
  };

  return (
    <article
      ref={cardRef}
      role="button"
      tabIndex={0}
      aria-label={`Watch ${item.title} with sound`}
      onClick={() => onSelect(item)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(item);
        }
      }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`${spanClass} group relative w-full h-full rounded-[24px] sm:rounded-[30px] overflow-hidden border border-[#D7E2EA]/20 bg-[#121316] cursor-pointer transition-all duration-300 hover:scale-[1.018] hover:border-[#FFB400]/80 hover:shadow-[0_0_32px_rgba(255,180,0,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB400]`}
    >
      {hasError ? (
        <div className="w-full h-full flex flex-col items-center justify-center gap-2 px-4 text-center bg-[#141518]">
          <AlertTriangle className="w-7 h-7 text-[#FFB400]" />
          <p className="text-xs font-medium uppercase tracking-wider text-white">
            Video Unavailable
          </p>
          <p className="text-[11px] font-light text-[#D7E2EA]/65 line-clamp-2">
            Unable to load {item.title}.
          </p>
        </div>
      ) : (
        <video
          ref={videoRef}
          src={item.src}
          playsInline
          muted
          loop
          preload="metadata"
          onLoadedMetadata={(e) => {
            try {
              const el = e.currentTarget;
              if (Number.isFinite(el.duration) && el.duration > 0.3) {
                el.currentTime = 0.25;
              }
            } catch {
              // Ignore seek restriction
            }
          }}
          onError={() => setHasError(true)}
          className="w-full h-full object-cover bg-black transition-transform duration-500 group-hover:scale-[1.04]"
        />
      )}

      {/* Contrast Scrim */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/25 pointer-events-none" />

      {/* Top Editorial Number & Category (Clean Unboxed Typography) */}
      <div className="absolute top-3.5 left-4 right-4 sm:top-4 sm:left-5 sm:right-5 flex items-center justify-between text-[11px] sm:text-xs font-medium uppercase tracking-widest text-white/90 pointer-events-none">
        <span className="tabular-nums text-[#FFB400]">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className="truncate max-w-[75%] text-right">{item.category}</span>
      </div>

      {/* Center Play Indicator */}
      {!hasError && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <span
            className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-black/55 backdrop-blur-md border border-white/70 flex items-center justify-center text-white transition-all duration-200 ${
              isPlayingPreview
                ? 'opacity-40 scale-90 group-hover:opacity-95 group-hover:scale-105 group-hover:border-[#FFB400] group-hover:text-[#FFB400]'
                : 'opacity-95 scale-100 group-hover:scale-110 group-hover:border-[#FFB400] group-hover:text-[#FFB400]'
            }`}
          >
            <Play className="w-5 h-5 sm:w-6 sm:h-6 fill-current translate-x-0.5" />
          </span>
        </div>
      )}

      {/* Bottom Title & Sound Hint */}
      <div className="absolute bottom-0 inset-x-0 p-3.5 sm:p-5 flex flex-col gap-0.5 pointer-events-none">
        <span className="text-[10px] sm:text-[11px] font-medium uppercase tracking-widest text-[#FFB400]">
          {isPlayingPreview ? 'Playing · Click for Sound' : 'UGC Ad · Click for Sound'}
        </span>
        <h4 className="text-sm sm:text-lg font-bold uppercase tracking-tight text-white leading-tight line-clamp-1">
          {item.title}
        </h4>
      </div>
    </article>
  );
}

/* ============================================================================
 * BENTO GRAPHIC DESIGN IMAGE CARD
 * ============================================================================ */
interface BentoImageCardProps {
  item: WorkItem;
  index: number;
  spanClass: string;
  onSelect: (item: WorkItem) => void;
}

function BentoImageCard({ item, index, spanClass, onSelect }: BentoImageCardProps) {
  return (
    <article
      role="button"
      tabIndex={0}
      aria-label={`View ${item.title} in lightbox`}
      onClick={() => onSelect(item)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(item);
        }
      }}
      className={`${spanClass} group relative w-full h-full rounded-[24px] sm:rounded-[30px] overflow-hidden border border-[#D7E2EA]/20 bg-[#121316] cursor-pointer transition-all duration-300 hover:scale-[1.018] hover:border-[#FFB400]/80 hover:shadow-[0_0_32px_rgba(255,180,0,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB400]`}
    >
      <SafeImage
        src={item.src}
        alt={`${item.title} -- ${item.category} graphic design`}
        loading="lazy"
        fallbackLabel={item.title}
        className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.05]"
      />

      {/* Hover Scrim & Metadata Reveal */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent opacity-75 sm:opacity-60 group-hover:opacity-95 transition-opacity duration-300 pointer-events-none" />

      {/* Top Expand Icon on Hover */}
      <div className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
        <span className="w-9 h-9 rounded-full bg-black/65 backdrop-blur-md border border-[#FFB400]/70 flex items-center justify-center text-[#FFB400]">
          <Expand className="w-4 h-4" />
        </span>
      </div>

      {/* Bottom Caption */}
      <div className="absolute bottom-0 inset-x-0 p-3.5 sm:p-5 flex flex-col gap-0.5 pointer-events-none">
        <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px] font-medium uppercase tracking-widest text-[#D7E2EA]/80">
          <span className="tabular-nums text-[#FFB400]">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span aria-hidden="true">·</span>
          <span className="truncate">{item.category}</span>
        </div>
        <h4 className="text-sm sm:text-base font-bold uppercase tracking-tight text-white leading-tight line-clamp-1">
          {item.title}
        </h4>
      </div>
    </article>
  );
}

/* ============================================================================
 * SOUND-ON VIDEO MODAL
 * ============================================================================ */
interface VideoModalProps {
  video: WorkItem | null;
  onClose: () => void;
}

function VideoModal({ video, onClose }: VideoModalProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [hasError, setHasError] = useState(false);
  const [needsInteraction, setNeedsInteraction] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!video) return;

    setIsPlaying(true);
    setIsMuted(false);
    setProgress(0);
    setHasError(false);
    setNeedsInteraction(false);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [video, onClose]);

  useEffect(() => {
    const el = videoRef.current;
    if (!video || !el || hasError) return;

    el.muted = isMuted;
    if (isPlaying) {
      el.play()
        .then(() => setNeedsInteraction(false))
        .catch(() => {
          setIsPlaying(false);
          setNeedsInteraction(true);
        });
    } else {
      el.pause();
    }
  }, [video, isPlaying, isMuted, hasError]);

  const handlePlayWithSound = () => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = false;
    setIsMuted(false);
    setNeedsInteraction(false);
    setIsPlaying(true);
    el.play().catch(() => {});
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = videoRef.current;
    if (!el || !el.duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    el.currentTime = ratio * el.duration;
    setProgress(ratio * 100);
  };

  return (
    <AnimatePresence>
      {video && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`${video.title} Video Player`}
          className="fixed inset-0 z-50 bg-black/88 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl rounded-[32px] border border-[#D7E2EA]/35 bg-[#111214] p-5 sm:p-7 shadow-2xl grid grid-cols-1 sm:grid-cols-12 gap-6 items-center"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close video modal"
              className="absolute top-4 right-4 w-10 h-10 rounded-full border border-white/15 bg-black/60 text-[#D7E2EA] hover:border-[#FFB400] hover:text-[#FFB400] flex items-center justify-center transition-colors cursor-pointer z-20"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="sm:col-span-6 flex justify-center">
              <div
                onClick={() => {
                  if (hasError) return;
                  if (needsInteraction) {
                    handlePlayWithSound();
                  } else {
                    setIsPlaying((prev) => !prev);
                  }
                }}
                className="relative aspect-[9/16] w-full max-w-[270px] rounded-[26px] overflow-hidden border border-white/20 bg-black cursor-pointer"
              >
                {hasError ? (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-3 px-6 text-center bg-[#141518]">
                    <AlertTriangle className="w-9 h-9 text-[#FFB400]" />
                    <p className="text-sm font-medium uppercase tracking-wider text-white">
                      Video Failed to Load
                    </p>
                    <p className="text-xs font-light text-[#D7E2EA]/70 leading-relaxed">
                      We could not play {video.title}. Please verify the video file or try again.
                    </p>
                  </div>
                ) : (
                  <>
                    <video
                      ref={videoRef}
                      src={video.src}
                      autoPlay
                      playsInline
                      loop
                      muted={isMuted}
                      preload="metadata"
                      onError={() => setHasError(true)}
                      onTimeUpdate={(e) => {
                        const el = e.currentTarget;
                        if (el.duration > 0) {
                          setProgress((el.currentTime / el.duration) * 100);
                        }
                      }}
                      className="w-full h-full object-cover bg-black"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25 pointer-events-none" />

                    <button
                      type="button"
                      aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsMuted((prev) => !prev);
                      }}
                      className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/60 border border-white/25 flex items-center justify-center text-white hover:border-[#FFB400] transition-colors cursor-pointer z-10"
                    >
                      {isMuted ? (
                        <VolumeX className="w-4 h-4" />
                      ) : (
                        <Volume2 className="w-4 h-4 text-[#FFB400]" />
                      )}
                    </button>

                    <button
                      type="button"
                      aria-label={isPlaying ? 'Pause video' : 'Play video with sound'}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (needsInteraction) {
                          handlePlayWithSound();
                        } else {
                          setIsPlaying((prev) => !prev);
                        }
                      }}
                      className={`absolute inset-0 m-auto w-14 h-14 rounded-full bg-black/60 border border-white/60 flex items-center justify-center text-white transition-opacity duration-200 cursor-pointer ${
                        isPlaying ? 'opacity-0 hover:opacity-100' : 'opacity-100'
                      }`}
                    >
                      {isPlaying ? (
                        <Pause className="w-6 h-6 fill-current" />
                      ) : (
                        <Play className="w-6 h-6 fill-current translate-x-0.5" />
                      )}
                    </button>

                    <div
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSeek(e);
                      }}
                      className="absolute bottom-3 left-3 right-3 py-1.5 cursor-pointer z-10"
                    >
                      <div className="h-1.5 rounded-full bg-white/25 overflow-hidden">
                        <div
                          className="h-full bg-[#FFB400] transition-[width] duration-100 ease-linear"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>

            <div className="sm:col-span-6 flex flex-col gap-4 pr-2">
              <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-[#D7E2EA]/70">
                <span className="text-[#FFB400]">{video.category}</span>
                <span aria-hidden="true">·</span>
                <span>UGC Video Ad</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white leading-none">
                {video.title}
              </h3>

              <p className="text-xs uppercase tracking-widest text-[#D7E2EA]/55">
                {hasError
                  ? 'Playback error'
                  : isMuted
                    ? 'Audio muted · tap speaker icon for sound'
                    : 'Playing with sound'}
              </p>

              <div className="pt-2">
                <a
                  href={`${SITE_CONFIG.contact.whatsappUrl}?text=${encodeURIComponent(
                    `Hi Adsparkstudio, I watched ${video.title} (${video.category}) and want to create a similar UGC ad.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#FFB400] text-[#0C0C0C] font-semibold uppercase tracking-wider text-xs sm:text-sm px-6 py-3 hover:brightness-105 transition-all whitespace-nowrap"
                >
                  Create Similar Ad
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ============================================================================
 * GRAPHIC DESIGN IMAGE LIGHTBOX MODAL
 * ============================================================================ */
interface ImageLightboxModalProps {
  items: WorkItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

function ImageLightboxModal({
  items,
  activeIndex,
  onClose,
  onNavigate,
}: ImageLightboxModalProps) {
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const current = isOpen ? items[activeIndex] : null;

  const handlePrev = useCallback(() => {
    if (activeIndex === null || items.length === 0) return;
    onNavigate((activeIndex - 1 + items.length) % items.length);
  }, [activeIndex, items.length, onNavigate]);

  const handleNext = useCallback(() => {
    if (activeIndex === null || items.length === 0) return;
    onNavigate((activeIndex + 1) % items.length);
  }, [activeIndex, items.length, onNavigate]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose, handlePrev, handleNext]);

  return (
    <AnimatePresence>
      {current && activeIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`${current.title} Lightbox`}
          className="fixed inset-0 z-50 bg-black/92 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-8"
        >
          {/* Top Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl flex items-center justify-between gap-4 mb-4"
          >
            <div className="flex flex-col">
              <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-[#D7E2EA]/70">
                <span className="text-[#FFB400]">{current.category}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  {String(activeIndex + 1).padStart(2, '0')} /{' '}
                  {String(items.length).padStart(2, '0')}
                </span>
              </div>
              <h3 className="text-lg sm:text-2xl font-bold uppercase tracking-tight text-white">
                {current.title}
              </h3>
            </div>

            <div className="flex items-center gap-3">
              <a
                href={`${SITE_CONFIG.contact.whatsappUrl}?text=${encodeURIComponent(
                  `Hi Adsparkstudio, I loved the "${current.title}" graphic design and want something like this for my brand.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#FFB400] text-[#0C0C0C] font-semibold uppercase tracking-wider text-xs px-5 py-2.5 hover:brightness-105 transition-all whitespace-nowrap"
              >
                Request Similar Design
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close lightbox"
                className="w-10 h-10 rounded-full border border-white/20 bg-black/60 text-[#D7E2EA] hover:border-[#FFB400] hover:text-[#FFB400] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Image Stage with Prev / Next */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl flex-1 max-h-[78vh] flex items-center justify-center"
          >
            {items.length > 1 && (
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous graphic design"
                className="absolute left-0 sm:left-2 z-20 w-11 h-11 rounded-full bg-black/70 border border-white/20 text-white hover:border-[#FFB400] hover:text-[#FFB400] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            )}

            <motion.div
              key={current.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.22 }}
              className="max-h-[76vh] max-w-[85vw] sm:max-w-[78vw] rounded-2xl overflow-hidden shadow-2xl border border-white/15 bg-[#121316]"
            >
              <SafeImage
                src={current.src}
                alt={current.title}
                loading="eager"
                fallbackLabel={current.title}
                className="max-h-[76vh] w-auto max-w-full object-contain block"
              />
            </motion.div>

            {items.length > 1 && (
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next graphic design"
                className="absolute right-0 sm:right-2 z-20 w-11 h-11 rounded-full bg-black/70 border border-white/20 text-white hover:border-[#FFB400] hover:text-[#FFB400] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ============================================================================
 * FILTER TAB BAR (Auto-generated All + unique categories)
 * ============================================================================ */
interface CategoryFilterBarProps {
  items: WorkItem[];
  activeCategory: string;
  onSelect: (category: string) => void;
  ariaLabel: string;
}

function CategoryFilterBar({
  items,
  activeCategory,
  onSelect,
  ariaLabel,
}: CategoryFilterBarProps) {
  const categories = useMemo(() => {
    const unique = Array.from(new Set(items.map((item) => item.category).filter(Boolean)));
    return ['All', ...unique];
  }, [items]);

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="flex flex-wrap items-center gap-2 sm:gap-2.5"
    >
      {categories.map((category) => {
        const isSelected = activeCategory === category;
        const count =
          category === 'All'
            ? items.length
            : items.filter((i) => i.category === category).length;

        return (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={isSelected}
            onClick={() => onSelect(category)}
            className={`px-4 py-2 sm:px-5 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium uppercase tracking-wider transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB400] ${
              isSelected
                ? 'bg-[#FFB400] text-[#0C0C0C] shadow-[0_0_20px_rgba(255,180,0,0.3)]'
                : 'bg-white/[0.06] text-[#D7E2EA] border border-white/15 hover:border-[#FFB400]/60 hover:text-white'
            }`}
          >
            {category}{' '}
            <span className="tabular-nums opacity-75">({count})</span>
          </button>
        );
      })}
    </div>
  );
}

/* ============================================================================
 * MAIN WORK SECTION (1. UGC Ads Bento + 2. Graphic Design Bento)
 * ============================================================================ */
export function ProjectsSection() {
  const [ugcCategory, setUgcCategory] = useState<string>('All');
  const [designCategory, setDesignCategory] = useState<string>('All');
  const [selectedVideo, setSelectedVideo] = useState<WorkItem | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const allVideos = useMemo(
    () => SITE_CONFIG.workItems.filter((item) => item.type === 'video'),
    []
  );
  const allDesigns = useMemo(
    () => SITE_CONFIG.workItems.filter((item) => item.type === 'image'),
    []
  );

  const filteredVideos = useMemo(
    () =>
      ugcCategory === 'All'
        ? allVideos
        : allVideos.filter((item) => item.category === ugcCategory),
    [allVideos, ugcCategory]
  );

  const filteredDesigns = useMemo(
    () =>
      designCategory === 'All'
        ? allDesigns
        : allDesigns.filter((item) => item.category === designCategory),
    [allDesigns, designCategory]
  );

  return (
    <section
      id="work"
      className="relative z-10 w-full bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 px-4 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-20 sm:pb-28"
    >
      <div className="max-w-7xl mx-auto">
        <FadeIn y={30}>
          <h2
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
            className="hero-heading font-black uppercase text-center leading-none tracking-tight mb-16 sm:mb-24"
          >
            {SITE_CONFIG.work.heading}
          </h2>
        </FadeIn>

        {/* ================================================================
            SUB-SECTION 1: UGC ADS (ALL VIDEOS IN BENTO GRID)
           ================================================================ */}
        <div id="ugc-ads" className="scroll-mt-24">
          <FadeIn y={24}>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-10 pb-6 border-b border-white/10">
              <div className="flex flex-col gap-1.5">
                <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-[#FFB400]">
                  <Film className="w-4 h-4" />
                  01 · Motion & Video Production
                </span>
                <h3
                  style={{ fontSize: 'clamp(2rem, 5vw, 3.75rem)' }}
                  className="font-black uppercase tracking-tight text-white leading-none"
                >
                  {SITE_CONFIG.work.ugcHeading}
                </h3>
              </div>

              <CategoryFilterBar
                items={allVideos}
                activeCategory={ugcCategory}
                onSelect={setUgcCategory}
                ariaLabel="Filter UGC Ads by category"
              />
            </div>
          </FadeIn>

          <div className="grid grid-cols-2 lg:grid-cols-4 grid-flow-dense gap-3.5 sm:gap-5 auto-rows-[175px] sm:auto-rows-[220px] lg:auto-rows-[265px]">
            {filteredVideos.map((video, idx) => (
              <BentoVideoCard
                key={video.id}
                item={video}
                index={idx}
                spanClass={getBentoTileClasses(idx, filteredVideos.length)}
                onSelect={setSelectedVideo}
              />
            ))}
          </div>
        </div>

        {/* ================================================================
            SUB-SECTION 2: GRAPHIC DESIGN (ALL IMAGES IN BENTO GRID)
           ================================================================ */}
        <div id="graphic-design" className="scroll-mt-24 mt-24 sm:mt-32 md:mt-36">
          <FadeIn y={24}>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-10 pb-6 border-b border-white/10">
              <div className="flex flex-col gap-1.5">
                <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-[#FFB400]">
                  <Palette className="w-4 h-4" />
                  02 · Static Ads & Visual Campaigns
                </span>
                <h3
                  style={{ fontSize: 'clamp(2rem, 5vw, 3.75rem)' }}
                  className="font-black uppercase tracking-tight text-white leading-none"
                >
                  {SITE_CONFIG.work.graphicHeading}
                </h3>
              </div>

              <CategoryFilterBar
                items={allDesigns}
                activeCategory={designCategory}
                onSelect={(next) => {
                  setDesignCategory(next);
                  setLightboxIndex(null);
                }}
                ariaLabel="Filter Graphic Design by category"
              />
            </div>
          </FadeIn>

          <div className="grid grid-cols-2 lg:grid-cols-4 grid-flow-dense gap-3.5 sm:gap-5 auto-rows-[175px] sm:auto-rows-[220px] lg:auto-rows-[265px]">
            {filteredDesigns.map((design, idx) => (
              <BentoImageCard
                key={design.id}
                item={design}
                index={idx}
                spanClass={getBentoTileClasses(idx, filteredDesigns.length)}
                onSelect={() => setLightboxIndex(idx)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Sound-On Video Modal */}
      <VideoModal
        video={selectedVideo}
        onClose={() => setSelectedVideo(null)}
      />

      {/* Graphic Design Fullscreen Lightbox */}
      <ImageLightboxModal
        items={filteredDesigns}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </section>
  );
}
