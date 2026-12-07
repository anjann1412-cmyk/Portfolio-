import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, type PanInfo } from 'motion/react';
import {
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { WorkItem } from '../../config/siteConfig';

interface VideoSliderProps {
  videos: WorkItem[];
}

export function VideoSlider({ videos }: VideoSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [videoErrors, setVideoErrors] = useState<Record<string, boolean>>({});
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  const total = videos.length;

  const goToIndex = useCallback(
    (next: number) => {
      if (total === 0) return;
      const normalized = ((next % total) + total) % total;
      setActiveIndex(normalized);
      setIsPlaying(true);
      setIsMuted(true);
      setProgress(0);
    },
    [total]
  );

  const handleNext = useCallback(() => goToIndex(activeIndex + 1), [activeIndex, goToIndex]);
  const handlePrev = useCallback(() => goToIndex(activeIndex - 1), [activeIndex, goToIndex]);

  // Only one video plays at a time: active slide autoplays muted, inactive slides pause on first frame
  useEffect(() => {
    videoRefs.current.forEach((videoEl, idx) => {
      if (!videoEl) return;
      if (idx === activeIndex) {
        videoEl.muted = isMuted;
        if (isPlaying) {
          videoEl.play().catch(() => {
            videoEl.muted = true;
            setIsMuted(true);
            videoEl.play().catch(() => {});
          });
        } else {
          videoEl.pause();
        }
      } else {
        videoEl.pause();
        videoEl.muted = true;
        if (videoEl.readyState >= 1) {
          try {
            videoEl.currentTime = 0.25;
          } catch {
            // Ignore seek before metadata
          }
        }
      }
    });
  }, [activeIndex, isPlaying, isMuted]);

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -45 || info.velocity.x < -300) {
      handleNext();
    } else if (info.offset.x > 45 || info.velocity.x > 300) {
      handlePrev();
    }
  };

  const handleCardTap = (idx: number) => {
    if (idx !== activeIndex) {
      goToIndex(idx);
      return;
    }
    if (videoErrors[videos[idx]?.id]) return;

    if (isPlaying && isMuted) {
      setIsMuted(false);
    } else {
      setIsPlaying((prev) => !prev);
    }
  };

  const getRelativeOffset = (idx: number) => {
    let diff = idx - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  if (total === 0) {
    return null;
  }

  return (
    <div className="relative w-full flex flex-col items-center select-none">
      {/* Main Carousel Stage */}
      <div className="relative w-full max-w-[920px] h-[390px] sm:h-[440px] md:h-[470px] flex items-center justify-center">
        {/* Desktop Left Arrow */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous UGC video"
          className="hidden md:flex items-center justify-center w-12 h-12 rounded-full border border-[#D7E2EA]/30 bg-[#0C0C0C]/80 text-[#D7E2EA] hover:border-[#FFB400] hover:text-[#FFB400] transition-colors duration-200 absolute left-2 lg:left-6 z-30 cursor-pointer backdrop-blur-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB400]"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        {/* Swipe / Drag Track */}
        <motion.div
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.18}
          onDragEnd={handleDragEnd}
          className="relative w-full h-full flex items-center justify-center touch-pan-y cursor-grab active:cursor-grabbing"
        >
          {videos.map((video, idx) => {
            const offset = getRelativeOffset(idx);
            const isActive = offset === 0;
            const isAdjacent = Math.abs(offset) === 1;
            const isVisible = Math.abs(offset) <= 2;
            const hasFailed = Boolean(videoErrors[video.id]);

            const xTranslate = offset * 175;
            const scale = isActive ? 1 : isAdjacent ? 0.84 : 0.7;
            const opacity = isActive ? 1 : isAdjacent ? 0.55 : 0;
            const zIndex = isActive ? 20 : isAdjacent ? 10 : 0;

            return (
              <motion.div
                key={video.id}
                animate={{
                  x: xTranslate,
                  scale,
                  opacity,
                }}
                transition={{
                  type: 'spring',
                  stiffness: 290,
                  damping: 30,
                }}
                style={{ zIndex }}
                onClick={() => handleCardTap(idx)}
                className={`absolute aspect-[9/16] h-[365px] sm:h-[415px] md:h-[445px] rounded-[30px] overflow-hidden border bg-[#121316] shadow-[0_24px_60px_rgba(0,0,0,0.7)] transition-colors duration-200 ${
                  isActive
                    ? 'border-[#D7E2EA]/70 cursor-pointer'
                    : 'border-white/15 cursor-pointer hover:border-white/35'
                } ${!isVisible ? 'pointer-events-none' : ''}`}
              >
                {/* Phone Top Notch Detail */}
                <div
                  aria-hidden="true"
                  className="absolute top-2.5 left-1/2 -translate-x-1/2 w-16 h-1 rounded-full bg-white/30 z-30 pointer-events-none"
                />

                {/* Real Playable HTML5 Video or Error Fallback */}
                {hasFailed ? (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-2.5 px-5 text-center bg-[#141518]">
                    <AlertTriangle className="w-8 h-8 text-[#FFB400]" />
                    <p className="text-xs sm:text-sm font-medium uppercase tracking-wider text-white">
                      Video Failed to Load
                    </p>
                    <p className="text-xs font-light text-[#D7E2EA]/65 leading-relaxed">
                      Unable to play {video.title}. Check the file path or network connection.
                    </p>
                  </div>
                ) : (
                  <video
                    ref={(el) => {
                      videoRefs.current[idx] = el;
                    }}
                    src={video.src}
                    playsInline
                    muted={isActive ? isMuted : true}
                    loop
                    preload="metadata"
                    onLoadedMetadata={(e) => {
                      if (idx !== activeIndex) {
                        try {
                          e.currentTarget.currentTime = 0.25;
                        } catch {
                          // Ignore seek error
                        }
                      }
                    }}
                    onError={() =>
                      setVideoErrors((prev) => ({ ...prev, [video.id]: true }))
                    }
                    onTimeUpdate={(e) => {
                      if (!isActive) return;
                      const el = e.currentTarget;
                      if (el.duration > 0) {
                        setProgress((el.currentTime / el.duration) * 100);
                      }
                    }}
                    className="w-full h-full object-cover bg-black"
                  />
                )}

                {/* Contrast Scrim */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/35 pointer-events-none" />

                {/* Top Controls on Active Card */}
                {isActive && !hasFailed && (
                  <div className="absolute top-5 left-3.5 right-3.5 flex items-center justify-between z-20">
                    <span className="text-[11px] font-medium tracking-wider uppercase text-white/90 drop-shadow">
                      {video.category}
                    </span>

                    <button
                      type="button"
                      aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsMuted((prev) => !prev);
                      }}
                      className="w-9 h-9 rounded-full bg-black/55 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:border-[#FFB400] transition-colors cursor-pointer"
                    >
                      {isMuted ? (
                        <VolumeX className="w-4 h-4" />
                      ) : (
                        <Volume2 className="w-4 h-4 text-[#FFB400]" />
                      )}
                    </button>
                  </div>
                )}

                {/* Center Play / Pause Button */}
                {!hasFailed && (
                  <button
                    type="button"
                    aria-label={
                      isActive
                        ? isPlaying
                          ? `Pause ${video.title}`
                          : `Play ${video.title}`
                        : `Select ${video.title}`
                    }
                    onClick={(e) => {
                      e.stopPropagation();
                      if (!isActive) {
                        goToIndex(idx);
                        return;
                      }
                      setIsPlaying((prev) => !prev);
                    }}
                    className={`absolute inset-0 m-auto w-14 h-14 rounded-full flex items-center justify-center backdrop-blur-md border transition-all duration-200 z-20 cursor-pointer ${
                      isActive && isPlaying
                        ? 'bg-black/30 border-white/30 text-white/85 opacity-0 hover:opacity-100 hover:scale-105'
                        : 'bg-black/60 border-white/70 text-white opacity-100 scale-105 hover:border-[#FFB400] hover:text-[#FFB400]'
                    }`}
                  >
                    {isActive && isPlaying ? (
                      <Pause className="w-6 h-6 fill-current" />
                    ) : (
                      <Play className="w-6 h-6 fill-current translate-x-0.5" />
                    )}
                  </button>
                )}

                {/* Bottom Reel Meta & Progress Bar */}
                <div className="absolute bottom-0 inset-x-0 p-4 z-20 text-left">
                  <p className="text-[11px] font-medium uppercase tracking-wider text-[#FFB400] mb-0.5">
                    {video.category}
                  </p>
                  <p className="text-sm font-semibold text-white leading-snug line-clamp-1">
                    {video.title}
                  </p>

                  {isActive && !hasFailed && (
                    <div className="mt-2.5 flex items-center gap-2">
                      <div className="flex-1 h-1 rounded-full bg-white/25 overflow-hidden">
                        <div
                          className="h-full bg-[#FFB400] rounded-full transition-[width] duration-100 ease-linear"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                      <span className="text-[10px] font-medium uppercase tracking-wider text-white/75 tabular-nums whitespace-nowrap">
                        {isPlaying ? (isMuted ? 'Tap Sound' : 'Audio On') : 'Paused'}
                      </span>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Desktop Right Arrow */}
        <button
          type="button"
          onClick={handleNext}
          aria-label="Next UGC video"
          className="hidden md:flex items-center justify-center w-12 h-12 rounded-full border border-[#D7E2EA]/30 bg-[#0C0C0C]/80 text-[#D7E2EA] hover:border-[#FFB400] hover:text-[#FFB400] transition-colors duration-200 absolute right-2 lg:right-6 z-30 cursor-pointer backdrop-blur-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB400]"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* Dot Indicators */}
      <div
        className="mt-4 flex items-center justify-center gap-2.5"
        role="tablist"
        aria-label="UGC video slides"
      >
        {videos.map((video, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={video.id}
              type="button"
              role="tab"
              aria-selected={active}
              aria-label={`Show ${video.title}`}
              onClick={() => goToIndex(idx)}
              className={`h-2.5 rounded-full transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB400] ${
                active
                  ? 'w-8 bg-[#FFB400]'
                  : 'w-2.5 bg-[#D7E2EA]/35 hover:bg-[#D7E2EA]/65'
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}
